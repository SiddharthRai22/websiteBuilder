import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Coins } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import BrandMark from "./BrandMark";
import useLogout from "../hooks/useLogout";

export default function HomeNavbar({ onOpenAuth }) {
  const { userData, userLoading } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const location = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);
  const handleLogout = useLogout(() => setProfileOpen(false));

  useEffect(() => {
    const nav = document.querySelector(".shared-home-nav");
    if (!nav) return;
    const update = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const goHome = () => {
    if (location.pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
    else navigate("/");
  };

  return (
    <header className="home-nav shared-home-nav" aria-hidden={userLoading}>
      <div className="home-nav-inner max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <button type="button" onClick={goHome} className="flex items-center gap-2 cursor-pointer text-left">
          <BrandMark size={32} />
          <span className="text-[18px] font-semibold tracking-[-0.03em] text-obsidian">WebGen.ai</span>
        </button>

        <nav className="shared-desktop-links hidden md:flex items-center gap-6" aria-label="Main navigation">
          <button type="button" onClick={goHome} aria-current={location.pathname === "/" ? "page" : undefined}>Home</button>
          {userData && <button type="button" onClick={() => navigate("/projects")} aria-current={location.pathname === "/projects" ? "page" : undefined}>Projects</button>}
          <button type="button" onClick={() => navigate("/pricing")} aria-current={location.pathname === "/pricing" ? "page" : undefined}>Pricing</button>
        </nav>

        <div className="flex items-center gap-3">
          {userData ? (
            <>
              <button type="button" onClick={() => navigate("/pricing")} className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-bone border border-[#eaebee] text-[14px] font-normal text-obsidian hover:border-[rgba(0,0,0,0.4)] transition-colors cursor-pointer">
                <Coins size={14} className="text-[#666666]" /><span>{userData.credits} credits</span>
              </button>
              <div className="relative hidden md:block">
                <button type="button" onClick={() => setProfileOpen((open) => !open)} className="flex items-center gap-2 rounded-[8px] p-0.5 hover:bg-[rgba(0,0,0,0.04)] transition-colors cursor-pointer" aria-label="Account menu" aria-expanded={profileOpen}>
                  <img src={userData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name || "User")}`} alt={userData.name || "Profile"} referrerPolicy="no-referrer" className="w-8 h-8 rounded-[8px] border border-[#eaebee] object-cover" />
                </button>
                <AnimatePresence>
                  {profileOpen && <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }} className="absolute right-0 mt-2 w-60 rounded-[8px] bg-[#faf8fd] border border-[#eaebee] shadow-control overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-[#eaebee]"><p className="text-[14px] font-semibold text-obsidian truncate">{userData.name}</p><p className="text-[12px] text-[#666666] truncate">{userData.email}</p></div>
                    <button type="button" onClick={() => { setProfileOpen(false); navigate("/projects"); }} className="w-full px-4 py-2.5 text-left text-[14px] text-obsidian hover:bg-[rgba(0,0,0,0.04)] transition-colors cursor-pointer">Projects</button>
                    <button type="button" onClick={() => { setProfileOpen(false); navigate("/generate"); }} className="w-full px-4 py-2.5 text-left text-[14px] text-obsidian hover:bg-[rgba(0,0,0,0.04)] transition-colors cursor-pointer">New Website</button>
                    <button type="button" onClick={handleLogout} className="w-full px-4 py-2.5 text-left text-[14px] text-[#666666] hover:text-obsidian hover:bg-[rgba(0,0,0,0.04)] border-t border-[#eaebee] transition-colors cursor-pointer">Log Out</button>
                  </motion.div>}
                </AnimatePresence>
              </div>
            </>
          ) : <div className="hidden md:flex items-center gap-3"><button type="button" onClick={onOpenAuth} className="btn-ghost-warm px-4 py-2 text-[14px] font-normal cursor-pointer">Log In</button><button type="button" onClick={onOpenAuth} className="btn-inset-dark px-4 py-2 text-[14px] font-normal cursor-pointer">Get Started</button></div>}
        </div>
      </div>
    </header>
  );
}
