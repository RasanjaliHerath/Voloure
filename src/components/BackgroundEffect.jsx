import { useEffect } from "react";

export default function CursorAura() {
  useEffect(() => {
    const aura = document.createElement("div");
    aura.style.position = "fixed";
    aura.style.top = "0";
    aura.style.left = "0";
    aura.style.width = "300px";
    aura.style.height = "300px";
    aura.style.borderRadius = "50%";
    aura.style.pointerEvents = "none";
    aura.style.background =
      "radial-gradient(circle, rgba(212,165,165,0.45), rgba(245,230,232,0.1) 60%)";
    aura.style.mixBlendMode = "soft-light";
    aura.style.filter = "blur(80px)";
    aura.style.zIndex = "0";
    aura.style.transition = "transform 0.15s ease-out";
    document.body.appendChild(aura);

    let mouseX = 0, mouseY = 0;
    let currentX = 0, currentY = 0;

    const follow = () => {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;
      aura.style.transform = `translate(${currentX - 150}px, ${currentY - 150}px)`;
      requestAnimationFrame(follow);
    };
    follow();

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      aura.remove();
    };
  }, []);

  return null;
}
