"use client";

import { useState, useEffect } from "react";

export default function LubriServApp() {
  const [cliente, setCliente] = useState("");
  const [patente, setPatente] = useState("");
  const [servicio, setServicio] = useState("");
  const [total, setTotal] = useState("");
  const [ordenes, setOrdenes] = useState<any[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("ordenes");
    if (data) setOrdenes(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("ordenes", JSON.stringify(ordenes));
  }, [ordenes]);

  const crearOrden = () => {
    if (!cliente || !patente || !servicio || !total) return;

    const nuevaOrden = {
      id: Date.now(),
      cliente,
      patente,
      servicio,
      total,
      fecha: new Date().toLocaleDateString(),
    };

    setOrdenes([...ordenes, nuevaOrden]);

    setCliente("");
    setPatente("");
    setServicio("");
    setTotal("");
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1 style={{ color: "red" }}>LubriServ – Gestión Operativa</h1>

      <input
        placeholder="Cliente"
        value={cliente}
        onChange={(e) => setCliente(e.target.value)}
      /><br />

      <input
        placeholder="Patente"
        value={patente}
        onChange={(e) => setPatente(e.target.value)}
      /><br />

      <input
        placeholder="Servicio"
        value={servicio}
        onChange={(e) => setServicio(e.target.value)}
      /><br />

      <input
        placeholder="Total $"
        value={total}
        onChange={(e) => setTotal(e.target.value)}
      /><br /><br />

      <button onClick={crearOrden}>Crear orden</button>

      <h2>Órdenes</h2>
      {ordenes.map((o) => (
        <div key={o.id}>
          {o.fecha} – {o.patente} – {o.servicio} – ${o.total}
        </div>
      ))}
    </div>
  );
}