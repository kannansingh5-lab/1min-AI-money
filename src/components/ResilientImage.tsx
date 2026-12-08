import { useState } from 'react';
import { BarChart3, Layers, Smartphone } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  variant: 'dashboard' | 'mobile' | 'blueprint';
  className?: string;
}

export function ResilientImage({ src, alt, variant, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure
      className={`m-0 rounded-[14px] overflow-hidden border border-slate-400/20 bg-[#070b1a] ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          width={1280}
          height={720}
          loading="eager"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="block w-full h-auto aspect-video object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="aspect-video w-full flex flex-col justify-between p-6 bg-gradient-to-br from-[#0b132b] via-[#111833] to-[#171236] text-slate-100"
        >
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono text-[#38bdf8]">SmartBuzz Visual Preview</span>
            <span>16:9</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center gap-3 my-auto">
            <div className="w-12 h-12 rounded-xl bg-sky-400/15 border border-sky-400/30 grid place-items-center text-[#38bdf8]">
              {variant === 'dashboard' && <BarChart3 className="w-6 h-6" />}
              {variant === 'mobile' && <Smartphone className="w-6 h-6" />}
              {variant === 'blueprint' && <Layers className="w-6 h-6" />}
            </div>
            <p className="m-0 text-sm font-semibold text-slate-200 max-w-md">{alt}</p>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-400/15 text-[11px] text-slate-400">
            <div className="rounded bg-[#070b1a]/60 px-2.5 py-1.5">24/7 Sequence</div>
            <div className="rounded bg-[#070b1a]/60 px-2.5 py-1.5">Mobile &amp; Browser</div>
            <div className="rounded bg-[#070b1a]/60 px-2.5 py-1.5">No Code Setup</div>
          </div>
        </div>
      )}
    </figure>
  );
}
