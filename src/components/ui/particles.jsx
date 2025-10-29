import React, { useEffect, useRef } from 'react';

const ParticleEffect = ({
  particleCount = 50,
  colors = ['rgba(255, 215, 0, 0.6)', 'rgba(255, 215, 0, 0.3)', 'rgba(255, 215, 0, 0.1)'],
  speed = 0.5,
  size = { min: 1, max: 3 },
  className = ''
}) => {
  const canvasRef = useRef(null);
  const animationRef = useRef();
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * (size.max - size.min) + size.min,
      speedX: (Math.random() - 0.5) * speed,
      speedY: (Math.random() - 0.5) * speed,
      opacity: Math.random() * 0.5 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });

    const initParticles = () => {
      particlesRef.current = Array.from({ length: particleCount }, createParticle);
    };

    const updateParticle = (particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.x < 0) particle.x = canvas.width;
      if (particle.x > canvas.width) particle.x = 0;
      if (particle.y < 0) particle.y = canvas.height;
      if (particle.y > canvas.height) particle.y = 0;

      particle.opacity += Math.sin(Date.now() * 0.001) * 0.01;
      particle.opacity = Math.max(0.1, Math.min(0.6, particle.opacity));
    };

    const drawParticle = (particle) => {
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = particle.color.replace(/[\d.]+\)$/g, `${particle.opacity})`);
      ctx.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle) => {
        updateParticle(particle);
        drawParticle(particle);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initParticles();
    animate();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particleCount, colors, speed, size]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

const GoldDustEffect = ({ className }) => (
  <ParticleEffect
    particleCount={30}
    colors={['rgba(255, 215, 0, 0.4)', 'rgba(255, 215, 0, 0.2)', 'rgba(255, 223, 128, 0.3)']}
    speed={0.3}
    size={{ min: 0.5, max: 2 }}
    className={className}
  />
);

const LuxurySparkles = ({ className }) => (
  <ParticleEffect
    particleCount={15}
    colors={['rgba(255, 215, 0, 0.8)', 'rgba(255, 255, 255, 0.6)']}
    speed={0.1}
    size={{ min: 1, max: 4 }}
    className={className}
  />
);

export { ParticleEffect, GoldDustEffect, LuxurySparkles };
