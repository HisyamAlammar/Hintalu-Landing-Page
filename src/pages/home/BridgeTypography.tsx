import { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useHintaluStore } from '../../store/useHintaluStore';

gsap.registerPlugin(ScrollTrigger);

const TEXT_BEFORE = "Pakan mahal. Produktivitas tak menentu.";
const TEXT_AFTER = "Hintalu: Ekosistem Pakan Sirkular untuk Telur Itik Premium.";

export function BridgeTypography() {
  const containerRef = useRef<HTMLDivElement>(null);
  const setScrollProgress = useHintaluStore((state) => state.setScrollProgress);
  const setEggInteractive = useHintaluStore((state) => state.setEggInteractive);

  const beforeLetters = useMemo(() => TEXT_BEFORE.split(''), []);
  const afterLetters = useMemo(() => TEXT_AFTER.split(''), []);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=3000",
        pin: true,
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
              htmlSpan.style.transform = `translate3d(0, ${localP * -50}px, 0) rotate(${localP * 45}deg)`;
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
              htmlSpan.style.transform = `translate3d(0, ${(1 - localP) * 50}px, 0)`;
            } else {
              htmlSpan.style.opacity = '0';
              htmlSpan.style.transform = 'translate3d(0, 50px, 0)';
            }
          });
        }
      }
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
      setScrollProgress(0);
      setEggInteractive(false);
    };
  }, [setScrollProgress, setEggInteractive]);

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-[var(--color-hintalu-bg-dark)] flex items-center justify-center overflow-hidden">
      <div className="absolute flex flex-wrap justify-center max-w-4xl px-8 text-center pointer-events-none">
        {beforeLetters.map((char, i) => (
          <span 
            key={`before-${i}`} 
            className="letter-before inline-block text-4xl md:text-6xl font-bold text-white whitespace-pre"
            style={{ fontVariantLigatures: 'none' }}
          >
            {char}
          </span>
        ))}
      </div>
      <div className="absolute flex flex-wrap justify-center max-w-5xl px-8 text-center pointer-events-none">
        {afterLetters.map((char, i) => (
          <span 
            key={`after-${i}`} 
            className="letter-after inline-block text-3xl md:text-5xl font-bold text-[var(--color-hintalu-accent-gold)] whitespace-pre opacity-0 translate-y-12"
            style={{ fontVariantLigatures: 'none' }}
          >
            {char}
          </span>
        ))}
      </div>
    </section>
  );
}
