import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./styles.css";

interface TimerData {
  id: number;
  label: string;
  totalSeconds: number;
  timeLeft: number;
  isRunning: boolean;
  isFinished: boolean;
}

function Timers() {
  const [timers, setTimers] = useState<TimerData[]>([
    { id: 1, label: "LINHA DE PRODUÇÃO A", totalSeconds: 60, timeLeft: 60, isRunning: false, isFinished: false },
    { id: 2, label: "MISTURADOR CENTRAL", totalSeconds: 120, timeLeft: 120, isRunning: false, isFinished: false },
    { id: 3, label: "BOMBA DE VÁCUO 01", totalSeconds: 180, timeLeft: 180, isRunning: false, isFinished: false },
    { id: 4, label: "RESFRIAMENTO B", totalSeconds: 300, timeLeft: 300, isRunning: false, isFinished: false },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers((prevTimers) =>
        prevTimers.map((timer) => {
          if (timer.isRunning && timer.timeLeft > 0) {
            return { ...timer, timeLeft: timer.timeLeft - 1 };
          } else if (timer.isRunning && timer.timeLeft === 0) {
            return { ...timer, isRunning: false, isFinished: true };
          }
          return timer;
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const toggleTimer = (id: number) => {
    setTimers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isRunning: !t.isRunning } : t))
    );
  };

  const resetTimer = (id: number) => {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, isRunning: false, isFinished: false, timeLeft: t.totalSeconds }
          : t
      )
    );
  };

  const handleTimeChange = (id: number, val: string) => {
    const newSeconds = parseInt(val) || 0;
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, totalSeconds: newSeconds, timeLeft: newSeconds, isFinished: false }
          : t
      )
    );
  };

  return (
    <div className="control-panel-wrapper">
      {/* HEADER INDUSTRIAL */}
      <header className="control-header">
        <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
          <Link to="/" className="btn-back" style={{background: '#334155', border: '1px solid #475569'}}>
            ⬅ SAIR
          </Link>
          <h2>PAINEL DE OPERAÇÕES v2.0</h2>
        </div>
        <div className="user-profile">
          <span style={{color: '#94a3b8', fontFamily: 'Orbitron'}}>OPERADOR: </span>
          <span style={{color: '#38bdf8', fontWeight: 'bold'}}>VN</span>
        </div>
      </header>

      {/* GRID DO PAINEL */}
      <div className="panel-grid">
        {timers.map((timer) => (
          <div
            key={timer.id}
            className={`panel-card ${timer.isFinished ? "alarm-state" : ""}`}
          >
            {/* Título */}
            <h4 className="panel-title">{timer.label}</h4>

            {/* Display LCD Digital */}
            <div className="digital-screen">
              <span className="lcd-text">
                {formatTime(timer.timeLeft)}
              </span>
            </div>

            {/* Status com LED */}
            <div className="panel-status">
              <div className={`led-bulb ${
                timer.isFinished ? "led-off" : 
                timer.isRunning ? "led-on" : 
                "led-warn"
              }`}></div>
              <span>
                {timer.isFinished ? "CRÍTICO - FINALIZADO" : 
                 timer.isRunning ? "EM OPERAÇÃO" : 
                 "AGUARDANDO INÍCIO"}
              </span>
            </div>

            {/* Controles */}
            <div style={{ width: "80%", maxWidth: "400px" }}>
              <div className="input-group">
                <input
                  type="number"
                  min="1"
                  value={timer.totalSeconds}
                  onChange={(e) => handleTimeChange(timer.id, e.target.value)}
                  disabled={timer.isRunning}
                  className="input-group input panel-input" // Combinando classes
                  placeholder="00"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                {!timer.isFinished && (
                  <button
                    onClick={() => toggleTimer(timer.id)}
                    className={`btn-panel ${timer.isRunning ? "btn-pause" : "btn-start"}`}
                  >
                    {timer.isRunning ? "PAUSAR" : "INICIAR"}
                  </button>
                )}
                
                <button 
                    onClick={() => resetTimer(timer.id)} 
                    className="btn-panel btn-reset"
                >
                  RESETAR
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Timers;