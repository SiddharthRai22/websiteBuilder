import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import BrandMark from "./BrandMark";
import AvatarMenu from "./AvatarMenu";
import useLogout from "../hooks/useLogout";

export default function HomeNavbar({ onOpenAuth }) {
  const { userData, userLoading } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const location = useLocation();
  const handleLogout = useLogout();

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
            <AvatarMenu userData={userData} variant="desktop" onCredits={() => navigate("/pricing")} onLogout={handleLogout} />
          ) : <div className="hidden md:flex items-center gap-3"><button type="button" onClick={onOpenAuth} className="btn-ghost-warm px-4 py-2 text-[14px] font-normal cursor-pointer">Log In</button><button type="button" onClick={onOpenAuth} className="btn-inset-dark px-4 py-2 text-[14px] font-normal cursor-pointer">Get Started</button></div>}
        </div>
      </div>
    </header>
  );
}
