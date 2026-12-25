export interface DipPolicy {
  /** true = open Draft PR for morning sign-off; false = auto-merge verified hotfix */
  draftPrOnly: boolean;
  /** true = ship through 5% canary slice first */
  canaryGate: boolean;
  /** true = instant rollback if p99 latency or error budget shifts */
  autoRollback: boolean;
  /** true = run every patch in an air-gapped ephemeral container destroyed on exit */
  ephemeralSandbox: boolean;
}

export const DEFAULT_POLICY: DipPolicy = {
  draftPrOnly: false,
  canaryGate: true,
  autoRollback: true,
  ephemeralSandbox: true,
};

export interface PolicySummary {
  modeLabel: string;
  meanTimeToGreen: string;
  blastRadius: string;
  pagerRequired: string;
  postureCode: string;
}

export function evaluatePolicy(policy: DipPolicy): PolicySummary {
  const bits = [
    policy.draftPrOnly ? "1" : "0",
    policy.canaryGate ? "1" : "0",
    policy.autoRollback ? "1" : "0",
    policy.ephemeralSandbox ? "1" : "0",
  ].join("");

  const modeLabel = policy.draftPrOnly ? "ASSISTED PR" : "AUTONOMOUS";
  const meanTimeToGreen = policy.draftPrOnly
    ? "Await sign-off"
    : policy.canaryGate
      ? "68 sec"
      : "24 sec";

  const blastRadius = policy.canaryGate
    ? policy.autoRollback
      ? "5% · <15s revert"
      : "5% canary slice"
    : policy.autoRollback
      ? "100% · <15s revert"
      : "100% direct";

  const pagerRequired = policy.draftPrOnly ? "Only on review" : "Zero pages";

  return {
    modeLabel,
    meanTimeToGreen,
    blastRadius,
    pagerRequired,
    postureCode: `DIP-${bits}`,
  };
}
