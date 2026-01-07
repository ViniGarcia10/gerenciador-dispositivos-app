// src/Manager.tsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";
// --- IMPORTS DO MAPA ---
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import "./styles.css";
import { db } from "../../firebaseConfig";

// --- CORREÇÃO DE ÍCONE DO LEAFLET (Bug conhecido do React) ---
// Isso faz o pino do mapa aparecer corretamente
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// --- DEFINIÇÃO DO TIPO ---
interface Device {
  id: string;
  name: string;
  description: string; // Mudei de location para description (texto)
  status: string;
  latitude: number; // Novo campo
  longitude: number; // Novo campo
}

// Posição inicial do mapa (Ex: Brasil ou sua cidade em RO)
const CENTER_DEFAULT = { lat: -11.597, lng: -61.794 }; // Aproximadamente Rolim de Moura/RO

const devicesCollection = collection(db, "devices");

// --- COMPONENTE INTERNO: Lida com o Clique no Mapa ---
function LocationSelector({
  position,
  setPosition,
}: {
  position: { lat: number; lng: number };
  setPosition: (pos: { lat: number; lng: number }) => void;
}) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng); // Atualiza o estado quando clica no mapa
    },
  });

  return position ? <Marker position={position} /> : null;
}

function Manager() {
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [devices, setDevices] = useState<Device[]>([]);

  // Estado do formulário agora tem lat/lng separados
  const [form, setForm] = useState({
    name: "",
    description: "",
    status: "Ativo",
    latitude: CENTER_DEFAULT.lat,
    longitude: CENTER_DEFAULT.lng,
  });

  // OUVINTE EM TEMPO REAL
  useEffect(() => {
    const unsubscribe = onSnapshot(devicesCollection, (snapshot) => {
      const listaAtualizada = snapshot.docs.map(
        (doc) =>
          ({
            ...doc.data(),
            id: doc.id,
            // Garante que se o dado vier vazio do banco, usa o padrão
            latitude: doc.data().latitude || CENTER_DEFAULT.lat,
            longitude: doc.data().longitude || CENTER_DEFAULT.lng,
          } as Device)
      );
      setDevices(listaAtualizada);
    });
    return () => unsubscribe();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing) {
        const deviceDoc = doc(db, "devices", isEditing);
        await updateDoc(deviceDoc, form);
        setIsEditing(null);
      } else {
        await addDoc(devicesCollection, form);
      }
      // Resetar form
      setForm({
        name: "",
        description: "",
        status: "Ativo",
        latitude: CENTER_DEFAULT.lat,
        longitude: CENTER_DEFAULT.lng,
      });
    } catch (error) {
      console.error("Erro ao salvar:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Excluir dispositivo?")) {
      await deleteDoc(doc(db, "devices", id));
    }
  };

  const handleEditClick = (device: Device) => {
    setIsEditing(device.id);
    setForm({
      name: device.name,
      description: device.description,
      status: device.status,
      latitude: device.latitude,
      longitude: device.longitude,
    });
  };

  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header">
        <div className="header-left">
          <Link to="/" className="btn-back">
            ⬅ Início
          </Link>
          <h2>Painel IoT Geográfico 🌍</h2>
        </div>
        <div className="user-profile">
          <span>Admin</span>
          <div className="avatar">VN</div>
        </div>
      </header>

      <div className="dashboard-content">
        {/* LADO ESQUERDO: FORMULÁRIO */}
        <aside className="sidebar-form">
          <div className="form-card">
            <h3>{isEditing ? "✏️ Editar" : "➕ Novo Dispositivo"}</h3>
            <form onSubmit={handleSave}>
              <div className="input-group">
                <label>Nome</label>
                <input
                  type="text"
                  placeholder="Ex: Sensor 01"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="input-group">
                <label>Descrição do Local</label>
                <input
                  type="text"
                  placeholder="Ex: Perto da represa"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  required
                />
              </div>

              {/* --- MAPA NO FORMULÁRIO --- */}
              <div className="input-group">
                <label>Selecione no Mapa 👇</label>

                <div className="map-wrapper">
                  <MapContainer
                    center={[form.latitude, form.longitude]}
                    zoom={13}
                    style={{ height: "100%", width: "100%" }}
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution="© OpenStreetMap"
                    />
                    <LocationSelector
                      position={{ lat: form.latitude, lng: form.longitude }}
                      setPosition={(pos) =>
                        setForm({
                          ...form,
                          latitude: pos.lat,
                          longitude: pos.lng,
                        })
                      }
                    />
                  </MapContainer>
                </div>

                <div className="lat-lng-display">
                  Lat: {form.latitude.toFixed(4)}, Lng:{" "}
                  {form.longitude.toFixed(4)}
                </div>

                {/* --- NOVO BOTÃO AQUI --- */}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${form.latitude},${form.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-map-external"
                  title="Abrir no Google Maps"
                >
                  🌍 Acessar Localização (Google Maps)
                </a>
                {/* ----------------------- */}
              </div>

              <div className="input-group">
                <label>Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="Ativo">🟢 Ativo</option>
                  <option value="Manutenção">🟡 Manutenção</option>
                  <option value="Inativo">🔴 Inativo</option>
                </select>
              </div>

              <button
                type="submit"
                className={`btn-submit ${isEditing ? "btn-warn" : ""}`}
              >
                {isEditing ? "SALVAR ALTERAÇÕES" : "CADASTRAR"}
              </button>

              {isEditing && (
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => {
                    setIsEditing(null);
                    setForm({
                      name: "",
                      description: "",
                      status: "Ativo",
                      latitude: CENTER_DEFAULT.lat,
                      longitude: CENTER_DEFAULT.lng,
                    });
                  }}
                >
                  CANCELAR
                </button>
              )}
            </form>
          </div>
        </aside>

        {/* LADO DIREITO: LISTA */}
        <main className="main-list">
          <div className="list-header">
            <h3>Dispositivos ({devices.length})</h3>
          </div>
          <div className="grid-container">
            {devices.map((device) => (
              <div key={device.id} className="device-card">
                {/* 1. Título Centralizado no Topo */}
                <h4>{device.name}</h4>

                {/* 2. Imagem no Centro (Placeholder) */}
                <div className="card-image-container">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3659/3659898.png"
                    alt="Device Icon"
                    className="device-img"
                  />
                </div>

                {/* 3. Corpo (Descrição, Link e Status abaixo) */}
                <div className="card-body">
                  <p className="location-text">{device.description}</p>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${device.latitude},${device.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-google-maps"
                  >
                    🗺️ Ver Mapa
                  </a>

                  <span
                    className={`status-badge status-${device.status
                      .toLowerCase()
                      .normalize("NFD")
                      .replace(/[\u0300-\u036f]/g, "")}`}
                  >
                    {device.status}
                  </span>
                </div>

                {/* 4. Ações no Rodapé */}
                <div className="card-actions">
                  <button
                    onClick={() => handleEditClick(device)}
                    className="btn-icon"
                    title="Editar"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(device.id)}
                    className="btn-icon delete"
                    title="Excluir"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Manager;
