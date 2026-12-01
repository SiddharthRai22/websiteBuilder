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
          className="fixed inset-0 z-100 flex items-center justify-center bg-[rgba(28,28,28,0.45)] backdrop-blur-sm px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-md rounded-[16px] bg-[#f7f4ed] border border-[#eceae4] shadow-[0px_4px_12px_rgba(0,0,0,0.1)] text-[#1c1c1c] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 p-2 rounded-[6px] text-[#5f5f5d] hover:text-[#1c1c1c] hover:bg-[rgba(28,28,28,0.04)] transition-colors cursor-pointer"
              onClick={onClose}
            >
              <X size={18} />
            </button>

            <div className="px-7 sm:px-8 pt-12 pb-9 text-center">
              <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full bg-[rgba(28,28,28,0.04)] border border-[#eceae4] text-[13px] text-[#5f5f5d]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1c1c1c]" />
                <span>AI-powered website builder</span>
              </div>

              <h2 className="text-[32px] sm:text-[36px] font-semibold leading-[1.1] tracking-[-0.9px] text-[#1c1c1c] mb-2.5">
                Welcome to WebGen.ai
              </h2>
              <p className="text-[16px] font-normal text-[#5f5f5d] mb-8 leading-[1.5]">
                Sign in to create, edit, and launch your websites.
              </p>

              <button
                type="button"
                onClick={handleGoogleAuth}
                className="btn-inset-dark w-full h-11 px-4 text-[15px] font-normal flex items-center justify-center gap-3 cursor-pointer"
              >
                <img
                  src="/images/Google_logo.svg.png"
                  alt="Google"
                  className="h-4 w-4 bg-white rounded-full p-0.5"
                />
                <span>Continue with Google</span>
              </button>

              <div className="flex items-center gap-4 my-7">
                <div className="h-px flex-1 bg-[#eceae4]" />
                <span className="text-[13px] text-[#5f5f5d]">Secure Login</span>
                <div className="h-px flex-1 bg-[#eceae4]" />
              </div>

              <p className="text-[13px] text-[#5f5f5d] leading-[1.5]">
                By continuing, you agree to our{" "}
                <span className="underline underline-offset-2 text-[#1c1c1c] cursor-pointer hover:opacity-75">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="underline underline-offset-2 text-[#1c1c1c] cursor-pointer hover:opacity-75">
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
