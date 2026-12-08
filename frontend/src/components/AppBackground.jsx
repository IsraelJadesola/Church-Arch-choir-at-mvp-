import {
  Music,
  Music2,
  Music3,
  Music4,
  Headphones,
  Mic2,
  Disc3,
  Radio,
  AudioLines
} from 'lucide-react';

export default function AppBackground() {
  const risingObjects = [
    { Icon: Music, left: '12%', size: 'w-7 h-7', delay: '0s', duration: '13s', color: 'text-amber-500/45 border-amber-400/50 bg-amber-50/80' },
    { Icon: Headphones, left: '26%', size: 'w-8 h-8', delay: '-4s', duration: '16s', color: 'text-[#0B132B]/35 border-slate-300/80 bg-white/90' },
    { Icon: Music2, left: '42%', size: 'w-6 h-6', delay: '-8s', duration: '12s', color: 'text-amber-600/45 border-amber-400/50 bg-amber-50/80' },
    { Icon: Mic2, left: '58%', size: 'w-7 h-7', delay: '-2s', duration: '15s', color: 'text-[#0B132B]/35 border-slate-300/80 bg-white/90' },
    { Icon: Disc3, left: '72%', size: 'w-8 h-8', delay: '-10s', duration: '17s', color: 'text-amber-500/45 border-amber-400/50 bg-amber-50/80' },
    { Icon: AudioLines, left: '86%', size: 'w-7 h-7', delay: '-6s', duration: '14s', color: 'text-[#0B132B]/35 border-slate-300/80 bg-white/90' },
    { Icon: Music3, left: '94%', size: 'w-6 h-6', delay: '-12s', duration: '11s', color: 'text-amber-600/45 border-amber-400/50 bg-amber-50/80' }
  ];

  const diagonalObjects = [
    { Icon: Music4, delay: '0s', duration: '19s', color: 'text-amber-500/50' },
    { Icon: Radio, delay: '-7s', duration: '22s', color: 'text-[#0B132B]/30' },
    { Icon: Music, delay: '-14s', duration: '17s', color: 'text-amber-600/45' }
  ];

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F4F6FA]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(11, 19, 43, 0.1) 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
      />

      <div className="absolute top-24 left-0 right-0 space-y-3 opacity-25">
        <div className="h-[1px] w-full bg-[#0B132B]" />
        <div className="h-[1px] w-full bg-[#0B132B]" />
        <div className="h-[1px] w-full bg-[#0B132B]" />
        <div className="h-[1px] w-full bg-[#0B132B]" />
        <div className="h-[1px] w-full bg-[#0B132B]" />
      </div>

      <div className="absolute bottom-28 left-0 right-0 space-y-3 opacity-20">
        <div className="h-[1px] w-full bg-amber-600" />
        <div className="h-[1px] w-full bg-amber-600" />
        <div className="h-[1px] w-full bg-amber-600" />
        <div className="h-[1px] w-full bg-amber-600" />
        <div className="h-[1px] w-full bg-amber-600" />
      </div>

      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-2 border-amber-400/35 animate-spin-slow" />
      <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full border border-dashed border-[#0B132B]/20 animate-spin-slow" />

      <div className="absolute -bottom-28 left-48 w-96 h-96 rounded-full border-2 border-[#0B132B]/15 animate-spin-slow" />
      <div className="absolute -bottom-20 left-56 w-80 h-80 rounded-full border border-dashed border-amber-500/35 animate-spin-slow" />

      {risingObjects.map((item, idx) => {
        const Icon = item.Icon;
        return (
          <div
            key={`up-${idx}`}
            className={`absolute top-0 p-2.5 rounded-2xl border shadow-sm animate-fly-up ${item.color}`}
            style={{
              left: item.left,
              animationDelay: item.delay,
              animationDuration: item.duration
            }}
          >
            <Icon className={item.size} strokeWidth={2} />
          </div>
        );
      })}

      {diagonalObjects.map((item, idx) => {
        const Icon = item.Icon;
        return (
          <div
            key={`diag-${idx}`}
            className={`absolute top-0 left-0 animate-fly-across ${item.color}`}
            style={{
              animationDelay: item.delay,
              animationDuration: item.duration
            }}
          >
            <Icon className="w-10 h-10" strokeWidth={2.2} />
          </div>
        );
      })}
    </div>
  );
}