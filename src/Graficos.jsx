import React, { useEffect, useRef } from "react";

function Graficos({ movimientos }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Agrupar egresos por categoría
    const categorias = {};
    movimientos.forEach((mov) => {
      if (mov.tipo === "egreso") {
        categorias[mov.categoria] = (categorias[mov.categoria] || 0) + mov.monto;
      }
    });

    const labels = Object.keys(categorias);
    const values = Object.values(categorias);

    // Limpiar antes de dibujar
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (labels.length === 0) {
      ctx.fillStyle = "#666";
      ctx.font = "16px Arial";
      ctx.fillText("No hay datos para mostrar", 50, 100);
      return;
    }

    // Configuración básica
    const barWidth = 50;
    const gap = 30;
    const startX = 40;
    const baseY = 200;

    values.forEach((value, i) => {
      const barHeight = value / 10; // Escala para que quepa en el canvas
      const x = startX + i * (barWidth + gap);
      const y = baseY - barHeight;

      // Dibujar barra
      ctx.fillStyle = "#4CAF50";
      ctx.fillRect(x, y, barWidth, barHeight);

      // Etiqueta debajo
      ctx.fillStyle = "#000";
      ctx.font = "14px Arial";
      ctx.fillText(labels[i], x, baseY + 20);

      // Valor encima
      ctx.fillStyle = "#333";
      ctx.font = "12px Arial";
      ctx.fillText(`$${value}`, x, y - 5);
    });
  }, [movimientos]); // <- Se actualiza al cambiar movimientos

  return (
    <div className="graficos-container">
      <h2>Gráficos</h2>
      <canvas ref={canvasRef} width={400} height={250}></canvas>
    </div>
  );
}

export default Graficos;
