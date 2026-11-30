import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import axios from "axios";
import { serverUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { X } from "lucide-react";

const LoginModal = ({ open, onClose }) => {
  const dispatch = useDispatch();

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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#111111]/85 backdrop-blur-sm px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-md rounded-3xl bg-[#1A1A1A] border-2 border-[#D1FF00] text-[#F5F5F0] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              className="absolute top-5 right-5 z-20 p-2 rounded-xl text-[#A1A1AA] hover:text-[#111111] hover:bg-[#D1FF00] transition-colors cursor-pointer"
              onClick={onClose}
            >
              <X size={16} />
            </button>

            <div className="px-7 sm:px-9 pt-12 pb-9 text-left">
              <div className="inline-flex items-center px-3 py-1 rounded-xl bg-[#111111] border border-[#333333] text-[11px] uppercase tracking-[0.05em] text-[#D1FF00] mb-6">
                AI Website Builder
              </div>

              <h2 className="font-[var(--font-display)] font-bold text-4xl leading-[0.95] tracking-[-0.02em] text-[#F5F5F0] mb-3">
                Welcome to WebGen.ai
              </h2>
              <p className="text-sm font-light text-[#A1A1AA] mb-8 leading-[1.5]">
                Sign in with Google to generate, edit, and deploy websites from
                your studio.
              </p>

              <button
                type="button"
                onClick={handleGoogleAuth}
                className="w-full py-3.5 px-6 rounded-xl bg-[#D1FF00] hover:bg-[#c2ed00] text-[#111111] text-xs font-medium uppercase tracking-[0.05em] transition-colors flex items-center justify-center gap-3 cursor-pointer"
              >
                <img
                  src="/images/Google_logo.svg.png"
                  alt="Google"
                  className="h-4 w-4"
                />
                <span>Continue with Google</span>
              </button>

              <div className="flex items-center gap-4 my-7">
                <div className="h-px flex-1 bg-[#333333]" />
                <span className="text-[11px] uppercase tracking-[0.05em] text-[#A1A1AA]">
                  Secure Login
                </span>
                <div className="h-px flex-1 bg-[#333333]" />
              </div>

              <p className="text-xs font-light text-[#A1A1AA] leading-relaxed">
                By continuing, you agree to our{" "}
                <span className="underline underline-offset-2 text-[#F5F5F0] cursor-pointer hover:text-[#D1FF00]">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="underline underline-offset-2 text-[#F5F5F0] cursor-pointer hover:text-[#D1FF00]">
                  Privacy Policy
                </span>
                .
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
