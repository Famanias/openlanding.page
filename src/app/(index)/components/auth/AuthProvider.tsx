"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { CheckCircle, X } from "@phosphor-icons/react";
import { hasHint, markSessionChecked, needsSessionCheck, SIGNED_IN_HINT } from "../../../../lib/auth/hint-cookies";
import {
  parseDownloadAction,
  resolveDownloadTarget,
} from "../../../../lib/auth/redirect";
import type {
  AuthUser,
  DownloadAction,
  SessionResponse,
} from "../../../../lib/auth/types";
import type { TemplateSlug } from "../../data/templates";
import { trackDownload } from "../../lib/download";
import { AuthModal } from "./AuthModal";

export interface AuthContextValue {
  status: "loading" | "authenticated" | "unauthenticated";
  user: AuthUser | null;
  providers: { google: boolean; github: boolean };
  openAuthModal: (options?: {
    action?: DownloadAction;
    reason?: "download" | "expired" | "manual";
  }) => void;
  closeAuthModal: () => void;
  requireAuth: (action: DownloadAction) => Promise<boolean>;
  handleSessionExpired: (action?: DownloadAction) => void;
  logout: () => Promise<void>;
  refreshSession: () => Promise<AuthUser | null>;
}

const DEFAULT_AUTH_CONTEXT: AuthContextValue = {
  status: "unauthenticated",
  user: null,
  providers: { google: true, github: true },
  openAuthModal: () => {},
  closeAuthModal: () => {},
  requireAuth: async () => false,
  handleSessionExpired: () => {},
  logout: async () => {},
  refreshSession: async () => null,
};

const AuthContext = createContext<AuthContextValue>(DEFAULT_AUTH_CONTEXT);

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}

interface ToastState {
  filename: string;
  href: string;
  userName: string;
}

export function triggerFileDownload(href: string, filename: string): void {
  if (typeof document === "undefined") return;
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.download = filename;
  document.body.appendChild(anchor);
  try {
    anchor.click();
  } finally {
    anchor.remove();
  }
}

export function consumeDownloadResumeParam(): DownloadAction | null {
  if (typeof window === "undefined") return null;
  const url = new URL(window.location.href);
  const rawDl = url.searchParams.get("olp_dl");
  if (!rawDl) return null;

  url.searchParams.delete("olp_dl");
  const cleanUrl = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(window.history.state, "", cleanUrl);

  return parseDownloadAction(rawDl);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<
    "loading" | "authenticated" | "unauthenticated"
  >("loading");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [providers, setProviders] = useState<{
    google: boolean;
    github: boolean;
  }>({ google: true, github: true });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState<DownloadAction | null>(null);
  const [modalReason, setModalReason] = useState<
    "download" | "expired" | "manual"
  >("manual");
  const [toast, setToast] = useState<ToastState | null>(null);
  const [toastPaused, setToastPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  const inFlightSessionRef = useRef<Promise<AuthUser | null> | null>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const resumedRef = useRef(false);
  const userShownRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const refreshSession = useCallback(async (): Promise<AuthUser | null> => {
    if (inFlightSessionRef.current) {
      return inFlightSessionRef.current;
    }
    const promise = (async () => {
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        if (!res.ok) {
          setStatus("unauthenticated");
          setUser(null);
          return null;
        }
        const data = (await res.json()) as SessionResponse;
        markSessionChecked();
        setProviders(data.providers);
        if (data.authenticated && data.user) {
          setStatus("authenticated");
          setUser(data.user);
          return data.user;
        }
        setStatus("unauthenticated");
        setUser(null);
        return null;
      } catch {
        setStatus("unauthenticated");
        setUser(null);
        return null;
      } finally {
        inFlightSessionRef.current = null;
      }
    })();
    inFlightSessionRef.current = promise;
    return promise;
  }, []);

  useEffect(() => {
    userShownRef.current = user !== null;
  }, [user]);

  useEffect(() => {
    if (hasHint(SIGNED_IN_HINT) || needsSessionCheck()) void refreshSession();
    else setStatus("unauthenticated");

    const handleFocus = () => {
      // Another tab signed in or out, or the last session call failed.
      if (hasHint(SIGNED_IN_HINT) !== userShownRef.current) void refreshSession();
    };
    window.addEventListener("focus", handleFocus);

    if (typeof BroadcastChannel !== "undefined") {
      try {
        const channel = new BroadcastChannel("olp-auth");
        channel.onmessage = () => {
          void refreshSession();
        };
        channelRef.current = channel;
      } catch {
        // Ignore unsupported BroadcastChannel environments
      }
    }

    return () => {
      window.removeEventListener("focus", handleFocus);
      channelRef.current?.close();
      channelRef.current = null;
    };
  }, [refreshSession]);

  useEffect(() => {
    if (status !== "authenticated" || !user || resumedRef.current) {
      return;
    }
    resumedRef.current = true;
    const action = consumeDownloadResumeParam();
    if (!action) return;

    const target = resolveDownloadTarget(
      action,
      process.env.NEXT_PUBLIC_COMMUNITY_API_URL,
    );
    if (!target) return;

    triggerFileDownload(target.href, target.filename);
    if (action.kind === "html") {
      trackDownload(action.id as TemplateSlug);
    }
    setToast({
      filename: target.filename,
      href: target.href,
      userName: user.name,
    });
  }, [status, user]);

  useEffect(() => {
    if (!toast || toastPaused) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [toast, toastPaused]);

  const openAuthModal = useCallback(
    (options?: {
      action?: DownloadAction;
      reason?: "download" | "expired" | "manual";
    }) => {
      setModalAction(options?.action ?? null);
      setModalReason(options?.reason ?? "manual");
      setModalOpen(true);
    },
    [],
  );

  const closeAuthModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  const requireAuth = useCallback(
    async (action: DownloadAction): Promise<boolean> => {
      if (status === "authenticated" && user) {
        return true;
      }
      if (status === "loading") {
        const resolvedUser = await refreshSession();
        if (resolvedUser) {
          return true;
        }
      }
      openAuthModal({ action, reason: "download" });
      return false;
    },
    [status, user, refreshSession, openAuthModal],
  );

  const handleSessionExpired = useCallback(
    (action?: DownloadAction) => {
      setStatus("unauthenticated");
      setUser(null);
      openAuthModal({ action, reason: "expired" });
    },
    [openAuthModal],
  );

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setStatus("unauthenticated");
      setUser(null);
      setToast(null);
      channelRef.current?.postMessage({ type: "logout" });
    }
  }, []);

  const currentNext =
    typeof window !== "undefined"
      ? `${window.location.pathname}${window.location.search}${window.location.hash}`
      : "/";

  return (
    <AuthContext.Provider
      value={{
        status,
        user,
        providers,
        openAuthModal,
        closeAuthModal,
        requireAuth,
        handleSessionExpired,
        logout,
        refreshSession,
      }}
    >
      {children}
      {mounted &&
        createPortal(
          <>
            <AuthModal
              open={modalOpen}
              action={modalAction}
              reason={modalReason}
              next={currentNext}
              providers={providers}
              onClose={closeAuthModal}
            />
            {toast && (
              <div
                className="auth-download-toast"
                role="status"
                aria-live="polite"
                onMouseEnter={() => setToastPaused(true)}
                onMouseLeave={() => setToastPaused(false)}
                onFocus={() => setToastPaused(true)}
                onBlur={() => setToastPaused(false)}
              >
                <CheckCircle
                  size={18}
                  weight="fill"
                  className="auth-toast-icon"
                  aria-hidden="true"
                />
                <div className="auth-toast-body">
                  <div className="auth-toast-title">
                    Downloading {toast.filename}
                  </div>
                  <div className="auth-toast-sub">
                    Signed in as {toast.userName} · Didn&apos;t start?{" "}
                    <a
                      href={toast.href}
                      download={toast.filename}
                      className="auth-toast-link"
                    >
                      Download again
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="auth-toast-close"
                  aria-label="Dismiss download notification"
                  onClick={() => setToast(null)}
                >
                  <X size={14} weight="bold" aria-hidden="true" />
                </button>
              </div>
            )}
          </>,
          document.body,
        )}
    </AuthContext.Provider>
  );
}
