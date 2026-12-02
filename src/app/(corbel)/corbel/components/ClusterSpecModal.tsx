'use client';

import React, { useEffect } from 'react';
import { Check, Cpu, Droplets, Shield, X } from 'lucide-react';
import { motion } from 'motion/react';
import { ClusterDeployment } from '../lib/corbel-data';
import {
  IndustrialButton,
  PhotoWithFallback,
  SectionIndex,
} from './CorbelMarks';
import { ARCH_EASE } from './MotionPrimitives';

interface ClusterSpecModalProps {
  cluster: ClusterDeployment;
  onClose: () => void;
  onReserveCluster: (cluster: ClusterDeployment) => void;
}

export function ClusterSpecModal({
  cluster,
  onClose,
  onReserveCluster,
}: ClusterSpecModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cluster-spec-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: ARCH_EASE }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0D0F]/75 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.32, ease: ARCH_EASE }}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-md bg-[#FFFFFF] text-[#111315] border border-[#111315]/20 shadow-2xl"
      >
        {/* Top Photo Header */}
        <div className="relative aspect-[16/8] w-full bg-[#0B0D0F] overflow-hidden">
          <PhotoWithFallback
            src={cluster.image}
            alt={cluster.imageAlt}
            sizes="(max-width: 768px) 100vw, 680px"
            fallbackLabel={cluster.name}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25"
          />

          <div className="absolute top-4 left-5 right-4 flex items-center justify-between">
            <SectionIndex
              index={cluster.countryCode}
              label={`CAMPUS SPEC · ${cluster.year}`}
              tone="dark"
              mode="mount"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cluster technical specifications"
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#0B0D0F]/75 border border-white/25 text-white hover:bg-white hover:text-[#111315] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4 stroke-[1.75]" />
            </button>
          </div>

          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/75">
                {cluster.category}
              </p>
              <h2
                id="cluster-spec-title"
                className="mt-1 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-white"
              >
                {cluster.name}
              </h2>
            </div>
            <div className="text-right font-mono text-[12px] text-white/90 tabular-nums">
              <p>{cluster.city}</p>
              <p className="text-white/65">
                {cluster.powerSummary} · {cluster.pueOrTier}
              </p>
            </div>
          </div>
        </div>

        {/* Technical Spec Matrix */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#111315]/10 border border-[#111315]/10 rounded-sm overflow-hidden">
            <div className="bg-[#FFFFFF] p-4">
              <div className="flex items-center gap-2 text-[#5A616A]">
                <Droplets className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.06em]">
                  Coolant Loop Supply
                </span>
              </div>
              <p className="mt-2 font-mono text-[13px] font-medium text-[#111315] tabular-nums">
                {cluster.coolantSupply}
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-4">
              <div className="flex items-center gap-2 text-[#5A616A]">
                <Cpu className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.06em]">
                  Fabric Topology
                </span>
              </div>
              <p className="mt-2 font-mono text-[13px] font-medium text-[#111315]">
                {cluster.fabricTopology}
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]">
                Thermal Rack Density
              </p>
              <p className="mt-2 font-mono text-[13px] font-medium text-[#111315] tabular-nums">
                {cluster.rackDensity}
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A616A]">
                Grid Power Interconnect
              </p>
              <p className="mt-2 font-mono text-[13px] font-medium text-[#111315]">
                {cluster.gridPowerSource}
              </p>
            </div>
          </div>

          {/* Residency & Compliance */}
          <div className="mt-6 pt-6 border-t border-[#111315]/10">
            <div className="flex items-center gap-2 text-[#111315]">
              <Shield className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
              <h3 className="text-[13px] font-semibold tracking-[-0.01em]">
                Jurisdictional Compliance &amp; Attestation
              </h3>
            </div>
            <p className="mt-1.5 text-[13px] text-[#5A616A]">
              {cluster.residencyGuarantee}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {cluster.compliance.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#111315]/15 bg-[#F6F6F7] px-2.5 py-1 font-mono text-[11px] text-[#111315]"
                >
                  <Check className="h-3 w-3 stroke-[2]" aria-hidden="true" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Modal Footer CTA */}
          <div className="mt-8 pt-6 border-t border-[#111315]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="text-[13px] font-medium text-[#5A616A] hover:text-[#111315] transition-colors cursor-pointer text-left"
            >
              Return to deployments
            </button>

            <IndustrialButton
              label={`Reserve Racks in ${cluster.city.split(',')[0]}`}
              onClick={() => onReserveCluster(cluster)}
              variant="dark"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
