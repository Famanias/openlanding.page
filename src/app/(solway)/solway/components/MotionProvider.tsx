'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Plus } from 'lucide-react';

interface PointerLensContextValue {
  enterLens: (label: string) => void;
  leaveLens: () => void;
}

const PointerLensContext = createContext<PointerLensContextValue>({
  enterLens: () => {},
  leaveLens: () => {},
});

export function usePointerLens() {
  return useContext(PointerLensContext);
}

export default function MotionProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const [lensState, setLensState] = useState<{
    active: boolean;
    label: string;
  }>({ active: false, label: 'Open Dossier' });
  const [finePointer, setFinePointer] = useState(false);

  // MotionValues track pointer coordinates with zero React re-renders
  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const smoothX = useSpring(rawX, { stiffness: 320, damping: 32, mass: 0.45 });
  const smoothY = useSpring(rawY, { stiffness: 320, damping: 32, mass: 0.45 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const syncPointerCapability = () => setFinePointer(mq.matches);
    syncPointerCapability();
    mq.addEventListener('change', syncPointerCapability);

    const handlePointerMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });

    return () => {
      mq.removeEventListener('change', syncPointerCapability);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [rawX, rawY]);

  const enterLens = useCallback((label: string) => {
    setLensState({ active: true, label });
  }, []);

  const leaveLens = useCallback(() => {
    setLensState((prev) => (prev.active ? { ...prev, active: false } : prev));
  }, []);

  const contextValue = useMemo(
    () => ({ enterLens, leaveLens }),
    [enterLens, leaveLens]
  );

  const showOverlay = finePointer && !prefersReducedMotion;

  return (
    <MotionConfig reducedMotion="user">
      <PointerLensContext.Provider value={contextValue}>
        {children}

        {showOverlay && (
          <motion.div
            aria-hidden="true"
            data-testid="cursor-lens"
            data-active={lensState.active ? 'true' : 'false'}
            style={{
              x: smoothX,
              y: smoothY,
            }}
            initial={false}
            animate={{
              opacity: lensState.active ? 1 : 0,
              scale: lensState.active ? 1 : 0.72,
            }}
            transition={{
              duration: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 will-change-transform"
          >
            <div className="flex items-center gap-2 rounded-full border border-white/[0.22] bg-[#141714]/82 px-3.5 py-2 shadow-2xl backdrop-blur-xl">
              <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#F4F2EC] uppercase whitespace-nowrap">
                {lensState.label}
              </span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#F2EFE9] text-[#0D0E0D]">
                <Plus className="h-2.5 w-2.5" strokeWidth={2.25} />
              </span>
            </div>
          </motion.div>
        )}
      </PointerLensContext.Provider>
    </MotionConfig>
  );
}
