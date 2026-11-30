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
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#09090B]/85 backdrop-blur-md px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-md rounded-2xl bg-[#171717] border border-[#27272A] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle top warm accent line */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#F6894A]/50 to-transparent" />

            <button
              type="button"
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 p-2 rounded-lg text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#232323] transition-colors cursor-pointer"
              onClick={onClose}
            >
              <X size={18} />
            </button>

            <div className="relative px-7 sm:px-8 pt-12 pb-9 text-center">
              <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full bg-[#1C1C1C] border border-[#27272A] text-[11px] font-medium text-[#D4D4D4]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F6894A]" />
                <span>AI-powered website builder</span>
              </div>

              <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight tracking-[-0.04em] text-[#FAFAFA] mb-2">
                Welcome to WebGen<span className="text-[#F6894A]">.ai</span>
              </h2>
              <p className="text-sm text-[#A1A1AA] mb-8">
                Sign in to create, edit, and deploy your websites.
              </p>

              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGoogleAuth}
                className="w-full h-12 rounded-xl bg-[#FAFAFA] hover:bg-[#D4D4D4] text-[#09090B] text-sm font-medium transition-colors flex items-center justify-center gap-3 cursor-pointer"
              >
                <img
                  src="/images/Google_logo.svg.png"
                  alt="Google"
                  className="h-4 w-4"
                />
                <span>Continue with Google</span>
              </motion.button>

              <div className="flex items-center gap-4 my-7">
                <div className="h-px flex-1 bg-[#27272A]" />
                <span className="text-xs text-[#A1A1AA] tracking-wide">
                  Secure Login
                </span>
                <div className="h-px flex-1 bg-[#27272A]" />
              </div>

              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                By continuing, you agree to our{" "}
                <span className="underline underline-offset-2 text-[#D4D4D4] cursor-pointer hover:text-[#FAFAFA]">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="underline underline-offset-2 text-[#D4D4D4] cursor-pointer hover:text-[#FAFAFA]">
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
