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

    const types = ['mic', 'piano', 'headphones', 'vinyl', 'doubleNote'];

    const createObject = (randomStart = false) => {
      const fromLeft = Math.random() < 0.5;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const type = types[Math.floor(Math.random() * types.length)];

      return {
        type,
        x: randomStart ? Math.random() * w : fromLeft ? -70 : Math.random() * w,
        y: randomStart ? Math.random() * h : fromLeft ? Math.random() * h : h + 70,
        vx: 0.45 + Math.random() * 0.75,
        vy: -(0.35 + Math.random() * 0.65),
        scale: 0.75 + Math.random() * 0.55,
        angle: (Math.random() - 0.5) * 0.6,
        vAngle: (Math.random() - 0.5) * 0.012,
        waveOffset: Math.random() * Math.PI * 2,
        waveSpeed: 0.015 + Math.random() * 0.015,
        waveAmp: 0.35 + Math.random() * 0.55,
        opacity: 0.32 + Math.random() * 0.22
      };
    };

    const objects = Array.from({ length: 18 }, () => createObject(true));

    const drawMic = (obj) => {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      ctx.rotate(obj.angle);
      ctx.scale(obj.scale, obj.scale);
      ctx.globalAlpha = obj.opacity;

      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.roundRect(-10, -26, 20, 28, 10);
      ctx.fill();

      ctx.strokeStyle = '#0B132B';
      ctx.lineWidth = 1.6;
      for (let y = -20; y <= -4; y += 5) {
        ctx.beginPath();
        ctx.moveTo(-7, y);
        ctx.lineTo(7, y);
        ctx.stroke();
      }

      ctx.strokeStyle = '#0B132B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -10, 15, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 5);
      ctx.lineTo(0, 22);
      ctx.stroke();

      ctx.fillStyle = '#0B132B';
      ctx.beginPath();
      ctx.roundRect(-11, 20, 22, 5, 2.5);
      ctx.fill();

      ctx.restore();
    };

    const drawPiano = (obj) => {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      ctx.rotate(obj.angle);
      ctx.scale(obj.scale, obj.scale);
      ctx.globalAlpha = obj.opacity;

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#0B132B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-28, -16, 56, 32, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(-27, -15, 54, 6);

      ctx.strokeStyle = 'rgba(11, 19, 43, 0.35)';
      ctx.lineWidth = 1;
      for (let x = -14; x <= 14; x += 14) {
        ctx.beginPath();
        ctx.moveTo(x, -9);
        ctx.lineTo(x, 15);
        ctx.stroke();
      }

      ctx.fillStyle = '#0B132B';
      const blackKeys = [-18, -4, 10];
      blackKeys.forEach((kx) => {
        ctx.beginPath();
        ctx.roundRect(kx, -9, 8, 15, [0, 0, 2, 2]);
        ctx.fill();
      });

      ctx.restore();
    };

    const drawHeadphones = (obj) => {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      ctx.rotate(obj.angle);
      ctx.scale(obj.scale, obj.scale);
      ctx.globalAlpha = obj.opacity;

      ctx.strokeStyle = '#0B132B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 2, 20, Math.PI, 0);
      ctx.stroke();

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 2, 16, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();

      ctx.fillStyle = '#0B132B';
      ctx.beginPath();
      ctx.roundRect(-25, 0, 10, 20, 5);
      ctx.roundRect(15, 0, 10, 20, 5);
      ctx.fill();

      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.roundRect(-17, 3, 4, 14, 2);
      ctx.roundRect(13, 3, 4, 14, 2);
      ctx.fill();

      ctx.restore();
    };

    const drawVinyl = (obj) => {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      ctx.rotate(obj.angle);
      ctx.scale(obj.scale, obj.scale);
      ctx.globalAlpha = obj.opacity;

      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#0B132B';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#F4F6FA';
      ctx.fill();

      ctx.restore();
    };

    const drawDoubleNote = (obj) => {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      ctx.rotate(obj.angle);
      ctx.scale(obj.scale, obj.scale);
      ctx.globalAlpha = obj.opacity;

      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#0B132B';
      ctx.lineWidth = 3;

      ctx.beginPath();
      ctx.moveTo(-8, 12);
      ctx.lineTo(-8, -16);
      ctx.lineTo(14, -22);
      ctx.lineTo(14, 6);
      ctx.stroke();

      ctx.lineWidth = 5;
      ctx.strokeStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(-8, -15);
      ctx.lineTo(14, -21);
      ctx.stroke();

      ctx.fillStyle = '#0B132B';
      ctx.beginPath();
      ctx.ellipse(-13, 13, 7, 5, -0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(9, 7, 7, 5, -0.35, 0, Math.PI * 2);
      ctx.fill();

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

        if (obj.type === 'mic') drawMic(obj);
        else if (obj.type === 'piano') drawPiano(obj);
        else if (obj.type === 'headphones') drawHeadphones(obj);
        else if (obj.type === 'vinyl') drawVinyl(obj);
        else drawDoubleNote(obj);

        if (obj.x > w + 80 || obj.y < -80) {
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
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 opacity-[0.18]"
        style={{ backgroundImage: "url('/bg-sheet-music.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#F4F6FA]/80 via-[#F4F6FA]/55 to-amber-50/75" />
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
}