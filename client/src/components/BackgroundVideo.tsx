import { useEffect, useRef } from 'react';

export default function BackgroundVideo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollYRef = useRef(0);

  // 1. Scroll listener using Ref to avoid triggering React re-renders
  useEffect(() => {
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. High performance Canvas animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle orbits parameters
    const maxRadius = Math.max(width, height) * 0.95;
    const particleCount = 1400;
    
    // Orbiting space dust particles
    const particles = Array.from({ length: particleCount }, () => {
      const armIndex = Math.floor(Math.random() * 4); // 4 dense spiral arms
      
      // Cluster 70% of particles into the dense accretion ring (radius 100-240)
      const isRing = Math.random() < 0.7;
      const radius = isRing
        ? Math.random() * 140 + 100
        : Math.random() * (maxRadius - 240) + 240;
      
      // Spiral formula: theta = armOffset + (radius * tightness)
      const angle = (armIndex * Math.PI) / 2 + (radius / 150) * 3.5 + (Math.random() - 0.5) * 0.15;
      
      // Keplerian velocity mockup: closer spins faster
      const speed = (0.45 + Math.random() * 0.35) / Math.pow(radius, 0.45);
      
      // Color selector: deep blue, cyan, indigo, and bright white
      const colors = ['rgba(108, 124, 255, ', 'rgba(69, 199, 255, ', 'rgba(139, 92, 246, ', 'rgba(255, 255, 255, '];
      const colorBase = colors[Math.floor(Math.random() * colors.length)];
      const opacity = Math.random() * 0.7 + 0.3;
      
      return {
        radius,
        angle,
        speed,
        size: Math.random() * 1.8 + 0.5,
        colorBase,
        opacity,
        fadeSpeed: (Math.random() * 0.005 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
      };
    });

    const render = () => {
      const scrollY = scrollYRef.current;

      // Dark space background
      ctx.fillStyle = '#05070B';
      ctx.fillRect(0, 0, width, height);

      // Center of the cosmic black hole vortex shifted towards the top-center
      const centerX = width / 2;
      const centerY = height * 0.12;

      ctx.save();

      // Scroll zoom, rotation, and fade
      const scale = 1 + (scrollY / 850) * 0.45;
      const rotate = (scrollY / 450) * 0.18;
      const opacityFade = Math.max(0, 1 - scrollY / 600);

      ctx.translate(centerX, centerY);
      ctx.rotate(rotate);
      ctx.scale(scale, scale);
      
      // Project the galaxy vortex at a 3D tilted angle (accretion disk view)
      ctx.scale(1.4, 0.65);
      
      ctx.translate(-centerX, -centerY);

      // Draw large volumetric nebula glow core
      const coreGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 320);
      coreGradient.addColorStop(0, 'rgba(108, 124, 255, 0.32)');
      coreGradient.addColorStop(0.2, 'rgba(69, 199, 255, 0.15)');
      coreGradient.addColorStop(0.5, 'rgba(139, 92, 246, 0.05)');
      coreGradient.addColorStop(1, 'rgba(5, 7, 11, 0)');

      ctx.beginPath();
      ctx.arc(centerX, centerY, 320, 0, Math.PI * 2);
      ctx.fillStyle = coreGradient;
      ctx.fill();

      // Bright accretion disk event horizon border ring
      const ringGradient = ctx.createRadialGradient(centerX, centerY, 35, centerX, centerY, 75);
      ringGradient.addColorStop(0, 'rgba(5, 7, 11, 0)');
      ringGradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.9)');
      ringGradient.addColorStop(0.6, 'rgba(69, 199, 255, 0.4)');
      ringGradient.addColorStop(1, 'rgba(108, 124, 255, 0)');

      ctx.beginPath();
      ctx.arc(centerX, centerY, 75, 0, Math.PI * 2);
      ctx.fillStyle = ringGradient;
      ctx.fill();

      // Render orbiting space dust lines (streak trails)
      particles.forEach((p) => {
        const prevAngle = p.angle;
        p.angle += p.speed;
        p.opacity += p.fadeSpeed;

        if (p.opacity > 0.95 || p.opacity < 0.15) p.fadeSpeed *= -1;

        // Position coordinates (current and previous coordinates to draw trails)
        const x = centerX + Math.cos(p.angle) * p.radius;
        const y = centerY + Math.sin(p.angle) * p.radius;
        const prevX = centerX + Math.cos(prevAngle) * p.radius;
        const prevY = centerY + Math.sin(prevAngle) * p.radius;

        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = `${p.colorBase}${Math.max(0.1, Math.min(1, p.opacity)) * opacityFade})`;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.stroke();
      });

      // Central event horizon black center circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, 32, 0, Math.PI * 2);
      ctx.fillStyle = '#05070B';
      ctx.fill();

      ctx.restore();

      // Draw subtle HUD guide lines
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.02 * opacityFade})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, Math.min(width, height) * 0.45, 0, Math.PI * 2);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#05070B]/10 mix-blend-overlay pointer-events-none select-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#05070B] to-transparent z-10" />
    </div>
  );
}
