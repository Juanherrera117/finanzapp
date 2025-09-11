import React, { useEffect, useRef } from "react";

function Graficos() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Datos de ejemplo
    const labels = ["Comida", "Vivienda", "Transporte", "Ocio"];
    const values = [17000, 12000, 8000, 5000];

    // Limpiar antes de dibujar
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Configuración básica
    const barWidth = 50;
    const gap = 30;
    const startX = 40;
    const baseY = 200;

    values.forEach((value, i) => {
      const barHeight = value / 100; // Escala para que quepa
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
  }, []);

  return (
    <div className="graficos-container">
      <h2>Gráficos</h2>
      <canvas ref={canvasRef} width={400} height={250}></canvas>
    </div>
  );
}

export default Graficos;
