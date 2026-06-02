import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const SKILLS_ROW1 = [
  { name: 'HTML5',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS3',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'PHP',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
  { name: 'React',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Tailwind',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Vue.js',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg' },
];

const SKILLS_ROW2 = [
  { name: 'Laravel',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg' },
  { name: 'Node.js',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'MySQL',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'Redis',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'Docker',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'Git',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { name: 'Figma',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
];

const LOADING_STEPS = [
  'Initializing environment...',
  'Loading modules...',
  'Compiling assets...',
  'Rendering portfolio...',
  'Ready.',
];

function SkillRow({ items, reverse = false }: { items: typeof SKILLS_ROW1; reverse?: boolean }) {
  const doubled = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden w-full py-1">
      <div
        className={`flex gap-5 w-max ${reverse ? 'animate-scroll-right' : 'animate-scroll-left'}`}
        style={{ animationDuration: '22s' }}
      >
        {doubled.map((skill, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-1.5 group shrink-0"
          >
            <div className="w-11 h-11 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center p-2 group-hover:border-indigo-500/60 transition-colors duration-200">
              <img
                src={skill.icon}
                alt={skill.name}
                className="w-full h-full object-contain"
                loading="eager"
              />
            </div>
            <span className="text-[9px] font-mono text-neutral-600 group-hover:text-neutral-400 transition-colors uppercase tracking-wide">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface LoadingScreenProps {
  onDone: () => void;
}

export default function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let raf: number;
    const startTime = performance.now();
    const duration = 3200;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      const step = Math.min(LOADING_STEPS.length - 1, Math.floor((pct / 100) * LOADING_STEPS.length));
      setStepIdx(step);

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onDone, 600);
        }, 300);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] bg-[#09090b] flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {/* scan line */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent"
              style={{ animation: 'scan 3s linear infinite' }}
            />
          </div>

          {/* top-left corner decoration */}
          <div className="absolute top-6 left-6 flex items-center gap-2 opacity-40">
            <span className="font-mono text-[10px] text-indigo-400 tracking-widest uppercase">sys://portfolio</span>
          </div>
          <div className="absolute top-6 right-6 opacity-40">
            <span className="font-mono text-[10px] text-neutral-500 tracking-widest">{String(progress).padStart(3, '0')}%</span>
          </div>

          {/* center content */}
          <div className="flex flex-col items-center gap-6 px-6 w-full max-w-2xl">

            {/* logo + title */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
              className="text-center space-y-2"
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                <span className="font-mono text-[10px] text-indigo-400 uppercase tracking-[4px]">Fullstack Developer</span>
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              </div>
              <h1 className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight leading-none">
                Hann<span className="text-indigo-500">Key16</span>
              </h1>
              <p className="text-neutral-500 font-mono text-xs tracking-widest uppercase">Web Developer &amp; Designer</p>
            </motion.div>

            {/* skill rows */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="w-full space-y-3 mt-2"
            >
              <SkillRow items={SKILLS_ROW1} reverse={false} />
              <SkillRow items={SKILLS_ROW2} reverse={true} />
            </motion.div>

            {/* progress bar */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="w-full space-y-2"
            >
              <div className="w-full h-[3px] bg-neutral-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.05 }}
                />
              </div>
              <div className="flex justify-between items-center">
                <span className="font-mono text-[10px] text-neutral-600 tracking-wide">
                  {LOADING_STEPS[stepIdx]}
                </span>
                <span className="font-mono text-[10px] text-indigo-500 tabular-nums">
                  {progress}%
                </span>
              </div>
            </motion.div>

          </div>

          {/* bottom grid pattern */}
          <div
            className="pointer-events-none absolute bottom-0 inset-x-0 h-40 opacity-20"
            style={{
              backgroundImage: 'linear-gradient(to top, #09090b, transparent), repeating-linear-gradient(0deg, transparent, transparent 24px, #1f2937 24px, #1f2937 25px), repeating-linear-gradient(90deg, transparent, transparent 24px, #1f2937 24px, #1f2937 25px)',
            }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
