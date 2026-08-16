"use client";

import { useEffect, useState } from "react";

export default function Confetti({ trigger }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (trigger === 0) return;
    const colors = ["#3B82F6", "#8B5CF6", "#06B6D4", "#EC4899", "#10B981", "#F59E0B"];
    const newPieces = Array.from({ length: 50 }, (_, i) => ({
      id: Date.now() + i,
      left: `${Math.random() * 100}vw`,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: `${Math.random() * 8 + 4}px`,
      duration: Math.random() * 2 + 1.5,
      xMove: (Math.random() - 0.5) * 200,
      rotation: Math.random() * 720,
      borderRadius: Math.random() > 0.5 ? "50%" : "2px",
    }));
    setPieces(newPieces);
    const timer = setTimeout(() => setPieces([]), 4000);
    return () => clearTimeout(timer);
  }, [trigger]);

  return (
    <>
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti"
          style={{
            left: piece.left,
            top: "-10px",
            backgroundColor: piece.color,
            borderRadius: piece.borderRadius,
            width: piece.size,
            height: piece.size,
            animation: `confettiFall ${piece.duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
            ["--x-move"]: `${piece.xMove}px`,
            ["--rotation"]: `${piece.rotation}deg`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) translateX(var(--x-move)) rotate(var(--rotation)); opacity: 0; }
        }
      `}</style>
    </>
  );
}
