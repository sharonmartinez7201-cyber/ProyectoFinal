// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";        // 👈 corregido
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";

// Hexagonia
import Hexagonia from "./Hexagonia/Hexagonia";
import Inicio from "./Hexagonia/inicio";
import Inspiracion from "./Hexagonia/Inspiracion";
import Metas from "./Hexagonia/Metas";
import Nosotras from "./Hexagonia/nosotras";
import Preguntas from "./Hexagonia/preguntas";
import Formulario from "./Hexagonia/formulario";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <Routes>
        {/* Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="/home" element={<Home />} />

        {/* Hexagonia */}
        <Route path="/hexagonia" element={<Hexagonia />} />
        <Route path="/hexagonia/inicio" element={<Inicio />} />
        <Route path="/hexagonia/inspiracion" element={<Inspiracion />} />
        <Route path="/hexagonia/metas" element={<Metas />} />
        <Route path="/hexagonia/nosotras" element={<Nosotras />} />
        <Route path="/hexagonia/preguntas" element={<Preguntas />} />
        <Route path="/hexagonia/formulario" element={<Formulario />} />
      </Routes>
    </div>
  );
}

export default App;



