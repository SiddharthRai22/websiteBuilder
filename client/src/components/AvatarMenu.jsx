import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogOut, UserRound } from "lucide-react";
import CreditIcon from "./CreditIcon";

const AnimatedDiv = motion.div;

export default function AvatarMenu({ userData, onCredits, onLogout, variant = "mobile" }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();
  const initial = userData?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  useEffect(() => {
    if (!open) return undefined;
    const outside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const closeThen = (action) => {
    setOpen(false);
    action?.();
  };

  return (
    <div ref={rootRef} className={`account-menu-root home-mobile-profile account-menu-${variant}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={`account-avatar-trigger ${variant === "mobile" ? "home-mobile-avatar" : "desktop-account-avatar"}`}
        aria-label="Account menu"
        aria-expanded={open}
        aria-controls={menuId}
      >
        <span aria-hidden="true">{initial}</span>
      </button>
      <AnimatePresence>
        {open && (
          <AnimatedDiv
            id={menuId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="home-mobile-profile-menu"
          >
            <div className="home-mobile-profile-identity">
              <span className="home-mobile-profile-icon"><UserRound size={19} /></span>
              <div className="min-w-0">
                <p>{userData?.name || "User"}</p>
                <span>{userData?.email || ""}</span>
              </div>
            </div>
            <div className="home-mobile-profile-actions">
              <button type="button" className="home-mobile-credits" onClick={() => closeThen(onCredits)}>
                <CreditIcon size={17} />
                <span>{userData?.credits ?? 0} credits</span>
              </button>
              <button type="button" className="home-mobile-logout" onClick={() => closeThen(onLogout)}>
                <LogOut size={16} aria-hidden="true" />
                <span>Logout</span>
              </button>
            </div>
          </AnimatedDiv>
        )}
      </AnimatePresence>
    </div>
  );
}
