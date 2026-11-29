import { Link, useRouterState } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { useEffect, useState } from "react";
import { useProfile } from "@/hooks/useProfile";
import { Logo } from "@/components/lume/Logo";
import { Sun, Moon, Flame, Coins } from "@/components/lume/CustomIcons";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/components/lume/LanguageSwitcher";
import { ViewportLayer } from "@/components/lume/ViewportLayer";
import { UserAvatar } from "@/components/lume/UserAvatar";
import { useClientReady } from "@/hooks/useClientReady";
import { useStore } from "@/hooks/useStore";

// Mobile bottom-tab nav icons as inline SVG for zero dependency
function IconHome() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  );
}
function IconBook() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
  );
}
function IconPlay() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
    </svg>
  );
}
function IconChart() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}
function IconGlobe() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  );
}
function IconUser() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function AppHeader() {
  const ready = useClientReady();
  const { user } = useAuth();
  const streak = useStore((state) => state.streak);
  const lumes = useStore((state) => state.lumes);
  const interfaceLanguage = useStore((state) => state.interfaceLanguage);
  const { data: profile } = useProfile(user?.id);
  const currentPath = useRouterState({ select: (state) => state.location.pathname });
  const { t } = useTranslation(["common"]);

  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("lume_theme");
      if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
    } catch {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    const syncTheme = () =>
      setTheme(localStorage.getItem("lume_theme") === "dark" ? "dark" : "light");
    window.addEventListener("lume-theme-changed", syncTheme);
    return () => window.removeEventListener("lume-theme-changed", syncTheme);
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const firstName = profile?.full_name?.split(" ")[0] || "";

  const NAV_ITEMS = [
    { href: "/home", label: t("practice"), Icon: IconHome },
    { href: "/lessons", label: t("lessons"), Icon: IconBook },
    { href: "/games", label: t("play"), Icon: IconPlay },
    { href: "/culture", label: t("culture"), Icon: IconGlobe },
    { href: "/profile", label: t("profile"), Icon: IconUser },
  ];

  const isLoggedIn = Boolean(user);

  return (
    <>
      {/* ── TOP HEADER ─────────────────────────────────────────── */}
      {/* Viewport portal keeps the menu fixed even inside animated pages. */}
      <ViewportLayer>
        <header
          aria-label="Site header"
          className={`lume-app-header${currentPath === "/" ? " lume-landing-header" : ""}`}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            background: "var(--header-bg, rgba(255,255,255,0.86))",
            backdropFilter: "blur(18px) saturate(1.25)",
            borderBottom: "1px solid var(--header-border, rgba(15,23,42,0.08))",
            height: "58px",
            boxShadow: "var(--header-shadow, 0 1px 8px rgba(0,0,0,0.04))",
          }}
        >
          <div
            style={{
              maxWidth: "1120px",
              margin: "0 auto",
              padding: "0 16px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            {/* LOGO */}
            <Link
              to="/home"
              className="lume-header-brand"
              style={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <Logo size={46} />
            </Link>

            {/* DESKTOP NAV — hidden on mobile */}
            {isLoggedIn && (
              <nav className="lume-desktop-nav">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href as any}
                    className="hover-underline"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "7px",
                      padding: "7px 12px",
                      borderRadius: "10px",
                      fontSize: "13px",
                      fontWeight: 700,
                      color:
                        currentPath === item.href
                          ? "var(--brand)"
                          : "var(--header-link, var(--text-secondary))",
                      background:
                        currentPath === item.href
                          ? "color-mix(in srgb, var(--brand) 12%, transparent)"
                          : "transparent",
                      textDecoration: "none",
                      transition: "all 0.18s",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <item.Icon />
                    {item.label}
                  </Link>
                ))}
              </nav>
            )}

            {/* RIGHT CONTROLS */}
            <div
              className="lume-header-controls"
              style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}
            >
              {/* Streak Counter Pill */}
              {isLoggedIn && (
                <Link
                  to="/home"
                  className="lume-header-counter"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "5px 10px",
                    borderRadius: "99px",
                    background: streak > 0 ? "rgba(255, 107, 53, 0.12)" : "var(--surface-raised)",
                    border: `1.5px solid ${streak > 0 ? "rgba(255, 107, 53, 0.35)" : "var(--border)"}`,
                    color: streak > 0 ? "#FF6B35" : "var(--text-secondary)",
                    fontSize: "12px",
                    fontWeight: 800,
                    textDecoration: "none",
                    transition: "transform 0.15s ease",
                    flexShrink: 0,
                  }}
                  title={
                    interfaceLanguage === "pt"
                      ? `Ofensiva de ${streak} dias`
                      : interfaceLanguage === "es"
                        ? `Racha de ${streak} días`
                        : `${streak}-day streak`
                  }
                >
                  <Flame size={15} color="#FF6B35" />
                  <span>{streak}</span>
                </Link>
              )}

              {/* Lumes / Currency Counter Pill */}
              {isLoggedIn && (
                <Link
                  to="/shop"
                  className="lume-header-counter"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "5px 10px",
                    borderRadius: "99px",
                    background: "rgba(255, 194, 0, 0.12)",
                    border: "1.5px solid rgba(255, 194, 0, 0.35)",
                    color: "#D97706",
                    fontSize: "12px",
                    fontWeight: 800,
                    textDecoration: "none",
                    transition: "transform 0.15s ease",
                    flexShrink: 0,
                  }}
                  title={
                    interfaceLanguage === "pt"
                      ? `${lumes} Lumes (Loja)`
                      : interfaceLanguage === "es"
                        ? `${lumes} Lumes (Tienda)`
                        : `${lumes} Lumes (Shop)`
                  }
                >
                  <Coins size={15} color="#D97706" />
                  <span>{lumes}</span>
                </Link>
              )}

              <LanguageSwitcher />

              {/* Theme Toggle */}
              <button
                disabled={!ready}
                onClick={() => {
                  const next = theme === "light" ? "dark" : "light";
                  setTheme(next);
                  localStorage.setItem("lume_theme", next);
                  // Keep every mounted header/control in sync when the theme is
                  // changed from this one. The root also listens to this event.
                  window.dispatchEvent(new Event("lume-theme-changed"));
                }}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "var(--surface-raised)",
                  border: "1.5px solid var(--border)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-secondary)",
                  transition: "all 0.2s",
                  flexShrink: 0,
                }}
                title={t("themeToggle")}
              >
                {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
              </button>

              {/* Avatar — desktop only */}
              {user ? (
                <Link
                  to="/profile"
                  className="lume-desktop-only"
                  style={{
                    textDecoration: "none",
                    flexShrink: 0,
                    borderRadius: "50%",
                    border: "2px solid var(--border)",
                    overflow: "hidden",
                    display: "block",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  <UserAvatar size={32} name={firstName} />
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="btn-gold lume-header-signin"
                  style={{
                    padding: "7px 16px",
                    textDecoration: "none",
                    fontSize: "13px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {t("signIn")}
                </Link>
              )}
            </div>
          </div>
        </header>
      </ViewportLayer>
      <div className="lume-header-spacer" aria-hidden="true" />
      {/* Bottom mobile nav lives once, globally, in __root.tsx's <BottomNav/> —
          this component used to render its own duplicate copy here too,
          stacking two overlapping nav bars on every non-immersive page. */}
    </>
  );
}
