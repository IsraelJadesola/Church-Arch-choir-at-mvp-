import { useEffect, useRef } from 'react';

export default function AppBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const symbols = ['♪', '♫', '♬', '𝄞', '♯', '♭'];
    const colors = [
      'rgba(11, 19, 43, 0.35)',
      'rgba(217, 119, 6, 0.45)',
      'rgba(245, 158, 11, 0.5)',
      'rgba(30, 41, 59, 0.3)'
    ];

    const createObject = (randomStart = false) => {
      const isVinyl = Math.random() < 0.18;
      const fromLeft = Math.random() < 0.5;
      const w = window.innerWidth;
      const h = window.innerHeight;

      return {
        type: isVinyl ? 'vinyl' : 'note',
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        x: randomStart ? Math.random() * w : fromLeft ? -40 : Math.random() * w,
        y: randomStart ? Math.random() * h : fromLeft ? Math.random() * h : h + 40,
        vx: 0.6 + Math.random() * 1.1,
        vy: -(0.5 + Math.random() * 1.0),
        size: isVinyl ? 18 + Math.random() * 14 : 24 + Math.random() * 24,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.03,
        waveOffset: Math.random() * Math.PI * 2,
        waveSpeed: 0.02 + Math.random() * 0.02,
        waveAmp: 0.4 + Math.random() * 0.8,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    };

    const objects = Array.from({ length: 26 }, () => createObject(true));

    const drawVinyl = (obj) => {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      ctx.rotate(obj.angle);

      ctx.beginPath();
      ctx.arc(0, 0, obj.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(11, 19, 43, 0.25)';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(11, 19, 43, 0.4)';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, obj.size * 0.68, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, obj.size * 0.36, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.75)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, obj.size * 0.1, 0, Math.PI * 2);
      ctx.fillStyle = '#F4F6FA';
      ctx.fill();

      ctx.restore();
    };

    const drawNote = (obj) => {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      ctx.rotate(obj.angle);
      ctx.font = `700 ${obj.size}px "Plus Jakarta Sans", "Segoe UI Symbol", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = obj.color;
      ctx.fillText(obj.symbol, 0, 0);
      ctx.restore();
    };

    const render = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < objects.length; i++) {
        const obj = objects[i];
        obj.waveOffset += obj.waveSpeed;
        obj.x += obj.vx + Math.sin(obj.waveOffset) * obj.waveAmp;
        obj.y += obj.vy;
        obj.angle += obj.vAngle;

        if (obj.type === 'vinyl') {
          drawVinyl(obj);
        } else {
          drawNote(obj);
        }

        if (obj.x > w + 60 || obj.y < -60) {
          objects[i] = createObject(false);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F4F6FA]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(11, 19, 43, 0.08) 1px, transparent 1px)',
          backgroundSize: '26px 26px'
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
}