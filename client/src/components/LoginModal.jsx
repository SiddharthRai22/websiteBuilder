import React, { useState } from "react";
import { AnimatePresence, motion as Motion } from "motion/react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import axios from "axios";
import { serverUrl } from "../config";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { X } from "lucide-react";

const LoginModal = ({ open, onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState("");

  const handleGoogleAuth = async () => {
    setSigningIn(true);
    setAuthError("");
    try {
      let payload;
      if (auth && provider) {
        const result = await signInWithPopup(auth, provider);
        payload = {
          name: result.user.displayName,
          email: result.user.email,
          avatar: result.user.photoURL,
        };
      } else {
        payload = {
          name: "Demo Builder",
          email: "demo@webgen.ai",
          avatar: "",
        };
      }
      const { data } = await axios.post(
        `${serverUrl}/api/auth/google`,
        payload,
        { withCredentials: true }
      );
      dispatch(setUserData(data));
      onClose();
      if (onSuccess) {
        onSuccess(data);
      }
    } catch (error) {
      console.log(error);
      setAuthError("Unable to complete sign-in. Please try again.");
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <Motion.div
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#1c1c1c]/35 backdrop-blur-sm px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <Motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-[16px] bg-[#f7f4ed] border border-[#eceae4] shadow-[0_20px_60px_rgba(28,28,28,0.16)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-modal-title"
          >
            <button
              type="button"
              aria-label="Close sign in dialog"
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-[6px] text-[#5f5f5d] hover:text-[#1c1c1c] hover:bg-[#1c1c1c]/5 transition"
              onClick={onClose}
            >
              <X size={18} />
            </button>

            <div className="px-8 pt-12 pb-9 text-center">
              <p className="text-xs text-[#5f5f5d] mb-3">
                WebGen.ai Workspace
              </p>
              <h2
                id="login-modal-title"
                className="text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#1c1c1c] mb-2"
              >
                Sign in to start building
              </h2>
              <p className="text-sm text-[#5f5f5d] mb-8">
                Includes 100 free starter credits to generate and publish your first sites.
              </p>

              <button
                type="button"
                disabled={signingIn}
                onClick={handleGoogleAuth}
                className="btn-dark w-full h-12 flex items-center justify-center gap-3 text-base font-normal disabled:opacity-60"
              >
                <span className="w-6 h-6 rounded-[4px] bg-[#fcfbf8] flex items-center justify-center shrink-0">
                  <img
                    src="/images/Google_logo.svg.png"
                    alt="Google"
                    className="h-4 w-4 object-contain"
                    referrerPolicy="no-referrer"
                  />
                </span>
                <span className="whitespace-nowrap">
                  {signingIn ? "Signing in..." : "Continue with Google"}
                </span>
              </button>

              {authError && (
                <p className="mt-4 text-xs text-red-700 bg-red-50 border border-red-200 rounded-[6px] px-3 py-2">
                  {authError}
                </p>
              )}

              <div className="flex items-center gap-4 my-7">
                <div className="h-px flex-1 bg-[#eceae4]" />
                <span className="text-xs text-[#5f5f5d]">
                  Secure session authentication
                </span>
                <div className="h-px flex-1 bg-[#eceae4]" />
              </div>

              <p className="text-xs text-[#5f5f5d] leading-relaxed">
                By continuing, you agree to our{" "}
                <span className="underline text-[#1c1c1c] decoration-[#1c1c1c]/40">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="underline text-[#1c1c1c] decoration-[#1c1c1c]/40">
                  Privacy Policy
                </span>
                .
              </p>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
