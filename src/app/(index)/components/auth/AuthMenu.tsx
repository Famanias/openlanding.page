"use client";

import { useEffect, useRef, useState } from "react";
import { CaretDown, SignOut } from "@phosphor-icons/react";
import { useAuth } from "./AuthProvider";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AuthMenu() {
  const { status, user, openAuthModal, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAvatarFailed(false);
  }, [user?.avatarUrl]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  if (status === "loading") {
    return <span className="nav-auth-skeleton" aria-hidden="true" />;
  }

  if (status !== "authenticated" || !user) {
    return (
      <button
        type="button"
        className="nav-auth-btn"
        onClick={() => openAuthModal({ reason: "manual" })}
      >
        Sign in
      </button>
    );
  }

  const providerLabel =
    user.provider === "google"
      ? "Signed in with Google"
      : "Signed in with GitHub";

  return (
    <div ref={containerRef} className="nav-auth-menu-wrap">
      <button
        type="button"
        className="nav-auth-user"
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {user.avatarUrl && !avatarFailed ? (
          <img
            src={user.avatarUrl}
            alt=""
            width={24}
            height={24}
            referrerPolicy="no-referrer"
            className="nav-auth-avatar"
            onError={() => setAvatarFailed(true)}
          />
        ) : (
          <span className="nav-auth-monogram" aria-hidden="true">
            {getInitials(user.name)}
          </span>
        )}
        <span className="nav-auth-name">{user.name}</span>
        <CaretDown
          size={12}
          weight="bold"
          aria-hidden="true"
          className={`nav-auth-caret${menuOpen ? " is-open" : ""}`}
        />
      </button>

      {menuOpen && (
        <div className="nav-auth-dropdown" role="menu">
          <div className="nav-auth-identity">
            <div className="nav-auth-identity-name">{user.name}</div>
            {user.email && (
              <div className="nav-auth-identity-email">{user.email}</div>
            )}
            <div className="nav-auth-provider-chip">{providerLabel}</div>
          </div>
          <div className="nav-auth-divider" />
          <button
            type="button"
            role="menuitem"
            disabled={signingOut}
            className="nav-auth-signout"
            onClick={async () => {
              setSigningOut(true);
              try {
                await logout();
                setMenuOpen(false);
              } finally {
                setSigningOut(false);
              }
            }}
          >
            <SignOut size={15} weight="bold" aria-hidden="true" />
            <span>{signingOut ? "Signing out…" : "Sign out"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
