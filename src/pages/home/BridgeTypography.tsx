import { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useHintaluStore } from '../../store/useHintaluStore';
import { COPY } from '../../content/copy';

gsap.registerPlugin(ScrollTrigger);

export function BridgeTypography() {
  const containerRef = useRef<HTMLDivElement>(null);
  const setScrollProgress = useHintaluStore((state) => state.setScrollProgress);
  const setEggInteractive = useHintaluStore((state) => state.setEggInteractive);

  const beforeLetters = useMemo(() => COPY.home.bridgeBefore.split(''), []);
  const afterLetters = useMemo(() => COPY.home.bridgeAfter.split(''), []);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Small delay to ensure DOM is fully rendered before GSAP measures
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=3000",
          pin: true,
          pinSpacing: true,
          scrub: true,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
            setEggInteractive(self.progress >= 1);
            
            const spansBefore = containerRef.current?.querySelectorAll('.letter-before');
            const spansAfter = containerRef.current?.querySelectorAll('.letter-after');
            
            // Shatter phase: progress 0 -> 0.5
            spansBefore?.forEach((span, i) => {
              const htmlSpan = span as HTMLSpanElement;
              const threshold = (i / spansBefore.length) * 0.4;
              if (self.progress > threshold) {
                const localP = Math.min((self.progress - threshold) / 0.1, 1);
                htmlSpan.style.opacity = `${1 - localP}`;
                htmlSpan.style.transform = `translate3d(${(Math.random() - 0.5) * localP * 60}px, ${localP * -80}px, 0) rotate(${localP * (Math.random() > 0.5 ? 45 : -45)}deg) scale(${1 - localP * 0.3})`;
              } else {
                htmlSpan.style.opacity = '1';
                htmlSpan.style.transform = 'none';
              }
            });

            // Reveal phase: progress 0.6 -> 1.0
            spansAfter?.forEach((span, i) => {
              const htmlSpan = span as HTMLSpanElement;
              const threshold = 0.6 + (i / spansAfter.length) * 0.3;
              if (self.progress > threshold) {
                const localP = Math.min((self.progress - threshold) / 0.1, 1);
                htmlSpan.style.opacity = `${localP}`;
                htmlSpan.style.transform = `translate3d(0, ${(1 - localP) * 40}px, 0)`;
              } else {
                htmlSpan.style.opacity = '0';
                htmlSpan.style.transform = 'translate3d(0, 40px, 0)';
              }
            });
          }
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
      setScrollProgress(0);
      setEggInteractive(false);
    };
  }, [setScrollProgress, setEggInteractive]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen flex items-center justify-center"
      style={{ background: 'var(--color-hintalu-bg-dark)', zIndex: 6 }}
    >
      {/* Before text (shatter) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="flex flex-wrap justify-center max-w-4xl px-8 text-center">
          {beforeLetters.map((char, i) => (
            <span 
              key={`before-${i}`} 
              className="letter-before inline-block text-4xl md:text-6xl font-bold text-white whitespace-pre"
              style={{ fontVariantLigatures: 'none', willChange: 'transform, opacity' }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>
      {/* After text (reveal) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="flex flex-wrap justify-center max-w-5xl px-8 text-center">
          {afterLetters.map((char, i) => (
            <span 
              key={`after-${i}`} 
              className="letter-after inline-block text-3xl md:text-5xl font-bold text-[var(--color-hintalu-accent-gold)] whitespace-pre"
              style={{ fontVariantLigatures: 'none', opacity: 0, willChange: 'transform, opacity' }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
