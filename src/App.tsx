// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Manager from "./pages/Manager";
import Timers from "./pages/Timers";
import "./App.css";

import "./firebaseConfig";

function App() {
  return (
    <Router>
      <Routes>
        {/* Caminho "/" é a página inicial */}
        <Route path="/" element={<Home />} />

        {/* Caminho "/sistema" é o seu gerenciador */}
        <Route path="/sistema" element={<Manager />} />

        {/* Caminho "/timers" é o seu timer */}
        <Route path="/timers" element={<Timers />} />
      </Routes>
    </Router>
  );
}

export default App;
