'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Play,
  Pause,
  RotateCcw,
  Check,
  ShieldCheck,
  Cpu,
  Webhook,
  Lock,
  ArrowUpRight,
  GitBranch,
} from 'lucide-react';
import {
  WORKFLOW_PRESETS,
  WorkflowPresetId,
  RunState,
  createInitialRunState,
  getPresetById,
  getNextPresetId,
  startWorkflowRun,
  advanceRunPhase,
  approveWorkflowGate,
  switchWorkflowPreset,
  getStepStatus,
} from '../lib/workflow-engine';
import {
  MagneticButton,
  BlurRevealWords,
  EASE_PRECISION,
  SPRING_TACTILE,
} from './MotionPrimitives';
import type { ModalIntent } from './ActionModals';

interface HeroCanvasProps {
  onOpenModal: (intent: ModalIntent) => void;
  onOpenWalkthrough: () => void;
}

export default function HeroCanvas({
  onOpenModal,
  onOpenWalkthrough,
}: HeroCanvasProps) {
  const prefersReducedMotion = useReducedMotion();
  const [runState, setRunState] = useState<RunState>(() =>
    createInitialRunState('invoice')
  );
  const [liveMs, setLiveMs] = useState<number>(
    createInitialRunState('invoice').elapsedMs
  );
  const [autoPlayEnabled, setAutoPlayEnabled] = useState<boolean>(true);
  const [isCanvasHovered, setIsCanvasHovered] = useState<boolean>(false);
  const timerRefs = useRef<number[]>([]);

  const preset = getPresetById(runState.presetId);
  const step1Status = getStepStatus(runState.phase, 1);
  const step2Status = getStepStatus(runState.phase, 2);
  const step3Status = getStepStatus(runState.phase, 3);
  const isRunning = runState.phase === 'step1' || runState.phase === 'step2';

  const clearTimers = () => {
    timerRefs.current.forEach((id) => window.clearTimeout(id));
    timerRefs.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const target =
      runState.phase === 'step1'
        ? preset.trigger.latencyMs
        : preset.trigger.latencyMs + preset.reasoning.latencyMs;

    const start = runState.phase === 'step1' ? 0 : preset.trigger.latencyMs;
    const duration = 520;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setLiveMs(Math.round(start + (target - start) * progress));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    isRunning,
    runState.phase,
    preset.trigger.latencyMs,
    preset.reasoning.latencyMs,
  ]);

  useEffect(() => {
    if (!autoPlayEnabled || prefersReducedMotion) return;

    if (runState.phase === 'step1') {
      const id = window.setTimeout(() => {
        setRunState((prev) => advanceRunPhase(prev));
      }, 640);
      return () => window.clearTimeout(id);
    }

    if (runState.phase === 'step2') {
      const id = window.setTimeout(() => {
        setRunState((prev) => advanceRunPhase(prev));
      }, 740);
      return () => window.clearTimeout(id);
    }

    if (isCanvasHovered) return;

    const id = window.setTimeout(() => {
      setLiveMs(0);
      setRunState((prev) => {
        const nextPresetId = getNextPresetId(prev.presetId);
        return startWorkflowRun({
          ...prev,
          presetId: nextPresetId,
        });
      });
    }, 3800);

    return () => window.clearTimeout(id);
  }, [
    autoPlayEnabled,
    prefersReducedMotion,
    isCanvasHovered,
    runState.phase,
    runState.presetId,
  ]);

  const displayMs = isRunning ? liveMs : runState.elapsedMs;

  const handleSelectPreset = (id: WorkflowPresetId) => {
    clearTimers();
    setAutoPlayEnabled(false);
    const next = switchWorkflowPreset(runState, id);
    setRunState(next);
    setLiveMs(next.elapsedMs);
  };

  const handleRunAgent = () => {
    clearTimers();
    setAutoPlayEnabled(false);
    setRunState((prev) => startWorkflowRun(prev));
    setLiveMs(0);

    const t1 = window.setTimeout(() => {
      setRunState((prev) => advanceRunPhase(prev));
    }, 620);

    const t2 = window.setTimeout(() => {
      setRunState((prev) => advanceRunPhase(prev));
    }, 1320);

    timerRefs.current = [t1, t2];
  };

  const handleApprove = () => {
    clearTimers();
    setAutoPlayEnabled(false);
    setRunState((prev) => approveWorkflowGate(prev));
  };

  const handleToggleAutoPlay = () => {
    clearTimers();
    setAutoPlayEnabled((prev) => !prev);
  };

  return (
    <section className="relative bg-white pt-12 pb-16 lg:pt-16 lg:pb-20 overflow-hidden">
      {/* Ambient Soft Iris & Pearl Apricot Orbital Drift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [-24, 28, -12, -24],
                  y: [-14, 18, -8, -14],
                  scale: [1, 1.05, 0.98, 1],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[12%] left-[22%] w-[640px] h-[520px] rounded-full opacity-80 blur-[110px] will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse 58% 60% at 50% 50%, rgba(208,220,255,0.88) 0%, rgba(224,231,255,0.44) 48%, rgba(255,255,255,0) 76%)',
          }}
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [22, -26, 14, 22],
                  y: [16, -16, 10, 16],
                  scale: [1, 0.97, 1.04, 1],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[20%] right-[16%] w-[620px] h-[500px] rounded-full opacity-80 blur-[110px] will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse 54% 56% at 50% 50%, rgba(252,228,212,0.84) 0%, rgba(253,236,226,0.38) 50%, rgba(255,255,255,0) 78%)',
          }}
        />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6">
        {/* Centered Editorial Hero Header */}
        <div className="text-center max-w-[700px] mx-auto flex flex-col items-center">
          <h1 className="text-[36px] sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.036em] leading-[1.06] text-balance">
            <span className="block text-[#11131A]">
              <BlurRevealWords
                text="AI Agents Built for"
                delayOffset={0.04}
                stagger={0.05}
              />
            </span>
            <span className="mt-1.5 inline-flex items-center justify-center gap-3 text-[#606575] flex-wrap">
              <BlurRevealWords
                text="Production"
                delayOffset={0.22}
                stagger={0.05}
              />
              <motion.span
                aria-hidden="true"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.72, rotate: -10 }
                }
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                whileHover={
                  prefersReducedMotion ? undefined : { scale: 1.07, rotate: 4 }
                }
                transition={{ ...SPRING_TACTILE, delay: 0.28 }}
                className="relative overflow-hidden inline-flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-[13px] sm:rounded-[15px] bg-gradient-to-b from-[#6C70F8] via-[#5B58F0] to-[#4840E0] ring-1 ring-[#4F46E5]/40 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.48),0_14px_28px_-6px_rgba(79,70,229,0.58)] align-middle translate-y-[-2px]"
              >
                <GitBranch
                  className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                  strokeWidth={2.2}
                />
              </motion.span>
              <BlurRevealWords
                text="Work."
                delayOffset={0.34}
                stagger={0.05}
                className="text-[#11131A]"
              />
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.3, ease: EASE_PRECISION }}
            className="mt-4 text-[15px] sm:text-[17px] text-[#606575] leading-[1.6] max-w-[46ch]"
          >
            Typed tool calls, deterministic retries, and human sign-off before
            every write.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.38, ease: EASE_PRECISION }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <MagneticButton
              type="button"
              onClick={() => onOpenModal({ mode: 'start' })}
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer bg-gradient-to-b from-[#6B6FF6] to-[#4B43E2] ring-1 ring-[#4F46E5]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_14px_28px_-8px_rgba(79,70,229,0.54)] hover:brightness-105 transition-[filter,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
            >
              <span>Start Building</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={SPRING_TACTILE}
              onClick={onOpenWalkthrough}
              className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-[#11131A] bg-white border border-[#E3E7F2] hover:bg-[#F9FAFD] hover:border-[#CFD6EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
            >
              <Play className="w-3.5 h-3.5 text-[#4F46E5] fill-[#4F46E5]" />
              <span>90s Walkthrough</span>
            </motion.button>
          </motion.div>
        </div>

        {/* Interactive Agent Execution Canvas */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.24, ease: EASE_PRECISION }}
          className="mt-10 sm:mt-12 max-w-[1120px] mx-auto min-w-0"
        >
          <div
            data-testid="agent-execution-canvas"
            data-phase={runState.phase}
            data-preset={runState.presetId}
            data-autoplay={autoPlayEnabled ? 'on' : 'paused'}
            onMouseEnter={() => setIsCanvasHovered(true)}
            onMouseLeave={() => setIsCanvasHovered(false)}
            className="relative rounded-2xl border border-[#E3E7F5] shadow-[0_24px_64px_-24px_rgba(79,70,229,0.14),0_6px_20px_-8px_rgba(17,19,26,0.04)] p-4 sm:p-6 overflow-hidden min-w-0 max-w-full"
            style={{
              background:
                'radial-gradient(circle at 14% 12%, rgba(214,225,255,0.82) 0%, rgba(240,244,255,0.55) 40%, rgba(255,255,255,0.94) 70%), radial-gradient(circle at 88% 92%, rgba(252,228,212,0.88) 0%, rgba(253,236,226,0.35) 52%, rgba(255,255,255,0) 78%), #FFFFFF',
            }}
          >
            {/* Top Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-[#E7EBF7] min-w-0">
              <div
                role="tablist"
                aria-label="Workflow presets"
                className="flex items-center gap-1 p-1 rounded-full bg-white/90 border border-[#E5E8F2] overflow-x-auto max-w-full"
              >
                {WORKFLOW_PRESETS.map((item) => {
                  const active = item.id === runState.presetId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectPreset(item.id)}
                      className={`relative px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                        active
                          ? 'text-[#11131A]'
                          : 'text-[#606575] hover:text-[#11131A]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-workflow-tab"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[#EEF0FF] border border-[#D4DAFC]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 min-w-0">
                <div className="flex items-center gap-2 text-xs font-mono text-[#606575] whitespace-nowrap">
                  <span>{preset.traceId}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#11131A] font-medium">
                    {runState.phase === 'completed'
                      ? `Done · ${displayMs}ms`
                      : runState.phase === 'awaiting_approval'
                      ? `Gated · ${displayMs}ms`
                      : `Running · ${displayMs}ms`}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleToggleAutoPlay}
                    aria-pressed={autoPlayEnabled}
                    aria-label={
                      autoPlayEnabled
                        ? 'Pause automatic workflow cycling'
                        : 'Resume automatic workflow cycling'
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-mono font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                      autoPlayEnabled && !prefersReducedMotion
                        ? 'bg-white border-[#D4DAFC] text-[#4F46E5] hover:bg-[#F5F7FF]'
                        : 'bg-white/80 border-[#E5E8F2] text-[#606575] hover:text-[#11131A]'
                    }`}
                  >
                    {autoPlayEnabled && !prefersReducedMotion ? (
                      <>
                        <Pause className="w-3 h-3" />
                        <span>Auto</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" />
                        <span>Paused</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleRunAgent}
                    disabled={isRunning}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-75 bg-gradient-to-b from-[#6B6FF6] to-[#4B43E2] ring-1 ring-[#4F46E5]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_8px_18px_-6px_rgba(79,70,229,0.5)] hover:brightness-105 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                  >
                    {runState.phase === 'completed' ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Run Agent</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>{isRunning ? 'Running...' : 'Run Agent'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* 3-Column Connected Execution Pipeline */}
            <div className="mt-5 flex flex-col lg:flex-row lg:items-stretch gap-0 min-w-0">
              {/* Step 1 */}
              <div className="lg:flex-1 min-w-0 flex">
                <StepCard
                  stepNumber="01"
                  title="Trigger"
                  icon={<Webhook className="w-4 h-4" />}
                  status={step1Status}
                  latencyLabel={
                    step1Status === 'done'
                      ? `${preset.trigger.latencyMs}ms`
                      : step1Status === 'active'
                      ? 'ingesting'
                      : 'queued'
                  }
                >
                  <motion.div
                    key={`${preset.id}-step1`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: EASE_PRECISION }}
                    className="flex flex-col flex-1 min-w-0"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-medium text-[#11131A] truncate">
                        {preset.trigger.event}
                      </span>
                      <span className="text-[11px] text-[#606575] shrink-0">
                        {preset.trigger.source}
                      </span>
                    </div>
                    <div className="mt-3 rounded-xl bg-[#F9FAFD] border border-[#EAEDF6] px-3 py-2.5 font-mono text-[11px] text-[#4C5266] overflow-x-auto whitespace-nowrap">
                      {preset.trigger.payloadPreview}
                    </div>
                    <div className="mt-auto pt-3 font-mono text-[11px] text-[#606575]">
                      HMAC verified · durable state
                    </div>
                  </motion.div>
                </StepCard>
              </div>

              <FlowConnector
                active={step1Status === 'done'}
                pulsing={
                  runState.phase === 'step1' || runState.phase === 'step2'
                }
              />

              {/* Step 2 */}
              <div className="lg:flex-1 min-w-0 flex">
                <StepCard
                  stepNumber="02"
                  title="Scoped Tool"
                  icon={<Cpu className="w-4 h-4" />}
                  status={step2Status}
                  latencyLabel={
                    step2Status === 'done'
                      ? `${preset.reasoning.latencyMs}ms`
                      : step2Status === 'active'
                      ? 'validating'
                      : 'waiting'
                  }
                >
                  <motion.div
                    key={`${preset.id}-step2`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: 0.03,
                      ease: EASE_PRECISION,
                    }}
                    className="flex flex-col flex-1 min-w-0"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="font-medium text-[#11131A] truncate">
                        {preset.reasoning.schemaName}
                      </span>
                      <span className="text-[#4F46E5] font-medium shrink-0">
                        {preset.reasoning.scope}
                      </span>
                    </div>
                    <div className="mt-3 rounded-xl bg-[#F9FAFD] border border-[#EAEDF6] px-3 py-2.5 font-mono text-[11px] text-[#11131A] overflow-x-auto whitespace-nowrap">
                      {preset.reasoning.toolCall}
                    </div>
                    <p className="mt-auto pt-3 text-xs text-[#606575]">
                      {preset.reasoning.summary}
                    </p>
                  </motion.div>
                </StepCard>
              </div>

              <FlowConnector
                active={step2Status === 'done'}
                pulsing={runState.phase === 'step2'}
              />

              {/* Step 3 */}
              <div className="lg:flex-1 min-w-0 flex">
                <StepCard
                  stepNumber="03"
                  title="Approval Gate"
                  icon={<ShieldCheck className="w-4 h-4" />}
                  status={step3Status}
                  latencyLabel={
                    step3Status === 'done'
                      ? `${preset.approval.latencyMs}ms`
                      : step3Status === 'paused'
                      ? 'sign-off'
                      : 'gated'
                  }
                >
                  <motion.div
                    key={`${preset.id}-step3`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: 0.06,
                      ease: EASE_PRECISION,
                    }}
                    className="flex flex-col flex-1 min-w-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#11131A] truncate">
                        {preset.approval.proposedAction}
                      </span>
                      <span className="font-mono text-[11px] text-[#606575] shrink-0">
                        {preset.approval.approverRole}
                      </span>
                    </div>
                    <div className="mt-3 rounded-xl bg-[#F9FAFD] border border-[#EAEDF6] px-3 py-2.5 font-mono text-[11px] text-[#4C5266] overflow-x-auto whitespace-nowrap">
                      {preset.approval.diffPreview}
                    </div>

                    <div className="mt-auto pt-3 flex items-center">
                      {runState.phase === 'awaiting_approval' ? (
                        <button
                          type="button"
                          onClick={handleApprove}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-white whitespace-nowrap cursor-pointer bg-gradient-to-b from-[#6B6FF6] to-[#4B43E2] ring-1 ring-[#4F46E5]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_8px_18px_-6px_rgba(79,70,229,0.5)] hover:brightness-105 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          <span>{preset.approval.dispatchLabel}</span>
                        </button>
                      ) : runState.phase === 'completed' ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.22, ease: EASE_PRECISION }}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-3.5 py-2 font-mono text-[11px] font-medium text-[#3730A3]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#4F46E5]" />
                          <span>{preset.approval.completedSummary}</span>
                        </motion.div>
                      ) : (
                        <span className="font-mono text-[11px] text-[#606575]">
                          Locked · {preset.approval.idempotencyKey}
                        </span>
                      )}
                    </div>
                  </motion.div>
                </StepCard>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface StepCardProps {
  stepNumber: string;
  title: string;
  icon: React.ReactNode;
  status: 'pending' | 'active' | 'done' | 'paused';
  latencyLabel: string;
  children: React.ReactNode;
}

function StepCard({
  stepNumber,
  title,
  icon,
  status,
  latencyLabel,
  children,
}: StepCardProps) {
  const isHighlighted = status === 'active' || status === 'paused';

  return (
    <div
      className={`w-full rounded-xl bg-white/95 p-4 sm:p-5 min-w-0 max-w-full flex flex-col transition-all duration-200 ${
        isHighlighted
          ? 'border border-[#A5B4FC] shadow-[0_12px_28px_-12px_rgba(79,70,229,0.2)]'
          : 'border border-[#E5E8F2]'
      } ${status === 'pending' ? 'opacity-65' : 'opacity-100'}`}
    >
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#F0F2F8]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`inline-flex items-center justify-center h-7 w-7 rounded-lg shrink-0 transition-colors ${
              status === 'active' || status === 'paused'
                ? 'bg-gradient-to-b from-[#6B6FF6] to-[#4B43E2] text-white'
                : status === 'done'
                ? 'bg-[#EEF2FF] text-[#4F46E5]'
                : 'bg-[#F4F6FB] text-[#606575]'
            }`}
          >
            {status === 'done' ? <Check className="w-3.5 h-3.5" /> : icon}
          </span>
          <span className="font-mono text-[11px] text-[#606575] shrink-0">
            {stepNumber}
          </span>
          <span className="text-xs font-semibold text-[#11131A] truncate">
            {title}
          </span>
        </div>

        <span
          className={`font-mono text-[11px] tabular-nums whitespace-nowrap shrink-0 ${
            status === 'paused' || status === 'active'
              ? 'text-[#4F46E5] font-medium'
              : 'text-[#606575]'
          }`}
        >
          {latencyLabel}
        </span>
      </div>
      <div className="flex flex-col flex-1 min-w-0">{children}</div>
    </div>
  );
}

function FlowConnector({
  active,
  pulsing,
}: {
  active: boolean;
  pulsing: boolean;
}) {
  return (
    <>
      <div
        className="hidden lg:flex items-center justify-center w-6 shrink-0"
        aria-hidden="true"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <line
            x1="0"
            y1="12"
            x2="24"
            y2="12"
            stroke={active ? '#C7D2FE' : '#E5E8F2'}
            strokeWidth="1.5"
          />
          {(active || pulsing) && (
            <motion.line
              x1="0"
              y1="12"
              x2="24"
              y2="12"
              stroke="#4F46E5"
              strokeWidth="2"
              strokeDasharray="6 18"
              initial={{ strokeDashoffset: 24 }}
              animate={{ strokeDashoffset: 0 }}
              transition={
                pulsing
                  ? { repeat: Infinity, duration: 0.7, ease: 'linear' }
                  : { duration: 0.3 }
              }
            />
          )}
          <circle
            cx="12"
            cy="12"
            r="2.5"
            fill={active ? '#4F46E5' : '#CBD2E5'}
          />
        </svg>
      </div>

      <div
        className="flex lg:hidden justify-center h-5 shrink-0"
        aria-hidden="true"
      >
        <svg width="24" height="20" viewBox="0 0 24 20" fill="none">
          <line
            x1="12"
            y1="0"
            x2="12"
            y2="20"
            stroke={active ? '#C7D2FE' : '#E5E8F2'}
            strokeWidth="1.5"
          />
          <circle
            cx="12"
            cy="10"
            r="2.5"
            fill={active ? '#4F46E5' : '#CBD2E5'}
          />
        </svg>
      </div>
    </>
  );
}
