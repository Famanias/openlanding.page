import type { ReactNode } from "react";

type Common = { children: ReactNode; tone?: "cherry" | "cloth"; className?: string };
type Props = Common & ({ href: string; onClick?: (e: React.MouseEvent) => void } | { href?: undefined; onClick: (e: React.MouseEvent) => void });

/** A sewn label: the running stitch along its edge runs when it is touched. */
export function Button({ children, tone = "cherry", className = "", href, onClick }: Props) {
  const inside = (
    <>
      <svg aria-hidden="true"><rect x="5" y="5" rx="9" pathLength="100" /></svg>
      <span>{children}</span>
    </>
  );
  const name = `kv-button kv-button--${tone} ${className}`;
  return href === undefined ? <button type="button" className={name} onClick={onClick}>{inside}</button> : <a className={name} href={href} onClick={onClick}>{inside}</a>;
}
