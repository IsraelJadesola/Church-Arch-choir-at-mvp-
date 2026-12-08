import { Music, Music2, Headphones, Mic2, Disc3, Radio } from 'lucide-react';

export default function AppBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F8FAFC]">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
          backgroundSize: '44px 44px'
        }}
      />

      <div className="absolute -top-32 left-1/4 w-[480px] h-[480px] rounded-full bg-amber-300/25 blur-[120px] animate-blob" />
      <div className="absolute top-1/3 -right-24 w-[520px] h-[520px] rounded-full bg-indigo-300/25 blur-[130px] animate-blob-delayed" />
      <div className="absolute -bottom-32 left-1/3 w-[500px] h-[500px] rounded-full bg-sky-300/25 blur-[130px] animate-blob-slow" />

      <Music
        className="w-20 h-20 text-amber-500/15 absolute top-[14%] left-[22%] animate-note"
        style={{ animationDelay: '0s', animationDuration: '9s' }}
      />
      <Headphones
        className="w-24 h-24 text-indigo-500/10 absolute top-[22%] right-[8%] animate-note"
        style={{ animationDelay: '1.5s', animationDuration: '11s' }}
      />
      <Mic2
        className="w-16 h-16 text-amber-600/15 absolute bottom-[18%] left-[26%] animate-note"
        style={{ animationDelay: '2.5s', animationDuration: '10s' }}
      />
      <Disc3
        className="w-28 h-28 text-slate-400/15 absolute bottom-[12%] right-[12%] animate-note"
        style={{ animationDelay: '0.8s', animationDuration: '12s' }}
      />
      <Music2
        className="w-14 h-14 text-sky-500/15 absolute top-[55%] left-[18%] animate-note"
        style={{ animationDelay: '3s', animationDuration: '8.5s' }}
      />
      <Radio
        className="w-16 h-16 text-indigo-400/15 absolute top-[62%] right-[22%] animate-note"
        style={{ animationDelay: '2s', animationDuration: '10.5s' }}
      />
    </div>
  );
}