import React, { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import axios from "axios";
import { serverUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { Link2, Sparkles, X } from "lucide-react";
import "./LoginModal.css";

const LoginModal = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const body = document.body;
    const x = window.scrollX;
    const y = window.scrollY;
    const oldHtmlOverflow = html.style.overflow;
    const oldBodyStyle = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      width: body.style.width,
    };
    html.style.overflow = "hidden";
    Object.assign(body.style, {
      overflow: "hidden", position: "fixed", top: `${-y}px`, left: `${-x}px`, width: "100%",
    });
    dialogRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll("button:not([disabled]), a[href], input:not([disabled]), [tabindex='0']")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first) {
        event.preventDefault();
      } else if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      html.style.overflow = oldHtmlOverflow;
      Object.assign(body.style, oldBodyStyle);
      window.scrollTo(x, y);
    };
  }, [open, onClose]);

  const handleGoogleAuth = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const { data } = await axios.post(
        `${serverUrl}/api/auth/google`,
        {
          name: result.user.displayName,
          email: result.user.email,
          avatar: result.user.photoURL,
        },
        { withCredentials: true },
      );
      dispatch(setUserData(data));
      onClose();
    } catch (error) {
      console.log(error);
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="auth-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            className="auth-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
            tabIndex={-1}
            initial={{ scale: 0.98, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="auth-close" aria-label="Close sign in" onClick={onClose}>
              <X size={19} />
            </button>

            <div className="auth-content">
              <div className="auth-content-inner">
                <div className="auth-symbol" aria-hidden="true"><Link2 size={34} strokeWidth={1.7} /></div>
                <h2 id="auth-title" className="auth-title">Log in</h2>
                <p className="auth-subtitle">Welcome back to WebGen.ai.</p>

                <button type="button" className="auth-google" onClick={handleGoogleAuth}>
                  <img src="/images/Google_logo.svg.png" alt="" />
                  Continue with Google
                </button>

                <p className="auth-terms">
                  By continuing, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>

            <div className="auth-art" aria-hidden="true">
              <img className="auth-art-image" src="/images/signup-kayak.webp" alt="" />
              <div className="auth-art-caption">
                <span className="auth-art-sparkle"><Sparkles size={20} /></span>
                <strong>Make your next website</strong>
                <span>Turn a simple idea into a live site with WebGen Studio.</span>
                <small>WEBGEN STUDIO</small>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default LoginModal;
