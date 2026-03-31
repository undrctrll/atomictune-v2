import { useEffect, useCallback } from "react";

const CursorEffect = () => {
  const createParticle = useCallback((x: number, y: number) => {
    const particle = document.createElement("div");
    particle.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      background: radial-gradient(circle, hsl(199, 78%, 60%), hsl(210, 100%, 80%));
      box-shadow: 0 0 6px hsl(199, 78%, 48%);
      transition: all 0.6s ease-out;
    `;
    document.body.appendChild(particle);

    requestAnimationFrame(() => {
      particle.style.opacity = "0";
      particle.style.transform = `scale(0) translate(${(Math.random() - 0.5) * 30}px, ${(Math.random() - 0.5) * 30}px)`;
    });

    setTimeout(() => particle.remove(), 600);
  }, []);

  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.id = "custom-cursor";
    cursor.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      background: radial-gradient(circle, hsl(199, 78%, 60%) 0%, transparent 70%);
      border: 1.5px solid hsl(199, 78%, 55%);
      transform: translate(-50%, -50%);
      transition: width 0.2s, height 0.2s;
    `;
    document.body.appendChild(cursor);

    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
      frame++;
      if (frame % 3 === 0) createParticle(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cursor.remove();
    };
  }, [createParticle]);

  return null;
};

export default CursorEffect;
