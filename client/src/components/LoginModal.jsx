import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import axios from "axios";
import { serverUrl } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { Link2, Sparkles, X } from "lucide-react";
import "./LoginModal.css";

const MotionDiv = motion.div;

const LoginModal = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.user.userData);
  const dialogRef = useRef(null);
  const googleLoadingRef = useRef(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [loginReady, setLoginReady] = useState(false);

  useEffect(() => {
    if (open && loginReady && userData) onClose();
  }, [open, loginReady, userData, onClose]);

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
        if (!googleLoadingRef.current) onClose();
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
    if (googleLoadingRef.current) return;
    googleLoadingRef.current = true;
    setGoogleLoading(true);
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
      if (!data?.email) throw new Error("Google login did not return user data.");
      dispatch(setUserData(data));
      setLoginReady(true);
    } catch (error) {
      console.log(error);
      googleLoadingRef.current = false;
      setLoginReady(false);
      setGoogleLoading(false);
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <MotionDiv
          className="auth-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => { if (!googleLoadingRef.current) onClose(); }}
        >
          <MotionDiv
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
            <button type="button" className="auth-close" aria-label="Close sign in" onClick={() => { if (!googleLoadingRef.current) onClose(); }} disabled={googleLoading}>
              <X size={19} />
            </button>

            <div className="auth-content">
              <div className="auth-content-inner">
                <div className="auth-symbol" aria-hidden="true"><Link2 size={34} strokeWidth={1.7} /></div>
                <h2 id="auth-title" className="auth-title">Log in</h2>
                <p className="auth-subtitle">Welcome back to WebGen.ai.</p>

                <button type="button" className="auth-google" onClick={handleGoogleAuth} disabled={googleLoading} aria-busy={googleLoading}>
                  <span className="auth-google-icon" aria-hidden="true">
                    {googleLoading ? <span className="auth-google-spinner" /> : <img src="/images/Google_logo.svg.png" alt="" />}
                  </span>
                  <span className="auth-google-label">Continue with Google</span>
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
          </MotionDiv>
        </MotionDiv>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default LoginModal;
