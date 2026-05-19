import { useEffect, useState } from "react";
import { AuroraText } from "@/registry/magicui/aurora-text";

export default function NavbarScroll({
  currentPage = "home",
  onNavigate,
}: {
  currentPage?: string;
  onNavigate?: (page: "home" | "login" | "signup", sectionId?: string) => void;
} = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero-section");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy to detect active section
  useEffect(() => {
    if (currentPage !== "home") return;
    const sections = ["hero-section", "how-it-works", "dashboard", "get-started"];
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    const timeout = setTimeout(() => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }, 100);

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, [currentPage]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (currentPage !== "home") {
      if (onNavigate) {
        onNavigate("home", id);
      } else {
        window.location.hash = id === "hero-section" ? "home" : id;
      }
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.hash = id === "hero-section" ? "home" : id;
    }
  };

  const handleAuthClick = (type: "login" | "signup") => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(type);
    } else {
      window.location.hash = type;
    }
  };

  const navLinks = [
    { label: "Home", id: "hero-section" },
    { label: "How it works", id: "how-it-works" },
    { label: "Dashboard", id: "dashboard" },
  ];

  return (
    <>
      <style>{`
        /* ==================== ADVANCED NAVIGATION BAR ==================== */
        .navbar-container {
            position: fixed;
            top: 30px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 1000;
            width: calc(100% - 60px);
            max-width: 1000px;
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            font-family: 'Sora', sans-serif;
        }



        .navbar {
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.25);
            border-radius: 50px;
            padding: 12px 25px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            box-shadow: 
                0 20px 40px rgba(0, 0, 0, 0.15),
                inset 0 1px 0 rgba(255, 255, 255, 0.3);
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            position: relative;
            overflow: hidden;
            box-sizing: border-box;
        }

        .navbar::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, 
                transparent, 
                rgba(255, 255, 255, 0.2), 
                transparent);
            transition: left 0.8s ease;
        }

        .navbar:hover::before {
            left: 100%;
        }

        .navbar:hover {
            transform: translateY(-2px);
            box-shadow: 
                0 25px 50px rgba(0, 0, 0, 0.25),
                inset 0 1px 0 rgba(255, 255, 255, 0.4);
        }

        /* ==================== LOGO SECTION ==================== */
        .navbar-brand {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            color: white;
            font-weight: 800;
            font-size: 1.4rem;
            z-index: 2;
            position: relative;
            cursor: pointer;
        }

        .logo-icon {
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, #ff6b6b, #4ecdc4);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            overflow: hidden;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.25);
            flex-shrink: 0;
        }

        .logo-icon::before {
            content: '';
            position: absolute;
            width: 20px;
            height: 20px;
            background: rgba(255, 255, 255, 0.25);
            border-radius: 50%;
            animation: logo-pulse 2s ease-in-out infinite;
        }

        @keyframes logo-pulse {
            0%, 100% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.4); opacity: 1; }
        }

        .brand-text {
            font-weight: 800;
            font-size: 1.5rem;
            letter-spacing: -0.02em;
            display: flex;
            align-items: center;
        }        

        /* ==================== NAVIGATION LINKS ==================== */
        .navbar-nav {
            display: flex;
            align-items: center;
            gap: 6px;
            list-style: none;
            z-index: 2;
            position: relative;
            margin: 0;
            padding: 0;
        }

        @media (min-width: 993px) {
            .navbar-nav {
                display: flex !important;
                position: static !important;
                opacity: 1 !important;
                visibility: visible !important;
                transform: none !important;
                background: none !important;
                border: none !important;
                padding: 0 !important;
                box-shadow: none !important;
                flex-direction: row !important;
            }
        }

        .nav-item {
            position: relative;
        }

        .nav-link {
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 10px 20px;
            text-decoration: none;
            color: #ffffff;
            font-weight: 600;
            font-size: 0.95rem;
            letter-spacing: 0.01em;
            border-radius: 25px;
            transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            position: relative;
            overflow: hidden;
            white-space: nowrap;
            cursor: pointer;
            text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5), 0 1px 2px rgba(0, 0, 0, 0.8);
        }

        .nav-link::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.08));
            border-radius: 25px;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .nav-link:hover::before {
            opacity: 1;
        }

        .nav-link:hover {
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
            text-shadow: 0 4px 12px rgba(0, 0, 0, 0.7);
        }

        .nav-link.active {
            background: rgba(255, 255, 255, 0.25);
            color: white;
            font-weight: 700;
            box-shadow: 
                inset 0 1px 0 rgba(255, 255, 255, 0.4),
                0 4px 16px rgba(0, 0, 0, 0.25);
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.7);
        }        

        /* ==================== MOBILE MENU TOGGLE ==================== */        
        .mobile-toggle {
            display: none;
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 8px;
            border-radius: 50%;
            transition: all 0.3s ease;
            z-index: 1001;
            position: relative;
            flex-shrink: 0;
        }

        .mobile-toggle:hover {
            background: rgba(255, 255, 255, 0.15);
            transform: scale(1.1);
        }

        .hamburger {
            display: flex;
            flex-direction: column;
            gap: 5px;
            width: 24px;
            height: 18px;
            justify-content: center;
        }

        .hamburger span {
            width: 24px;
            height: 2px;
            background: white;
            border-radius: 2px;
            transition: all 0.3s ease;
            display: block;
            box-shadow: 0 1px 3px rgba(0,0,0,0.5);
        }

        .mobile-toggle.active .hamburger span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }

        .mobile-toggle.active .hamburger span:nth-child(2) {
            opacity: 0;
            transform: translateX(-20px);
        }

        .mobile-toggle.active .hamburger span:nth-child(3) {
            transform: rotate(-45deg) translate(5px, -5px);
        }        

        /* ==================== CTA BUTTON ==================== */
        .cta-button {
            background: linear-gradient(135deg, #ff6b6b, #ee5a52);
            color: white;
            text-decoration: none;
            padding: 10px 22px;
            border-radius: 25px;
            font-weight: 700;
            font-size: 0.95rem;
            letter-spacing: 0.01em;
            box-shadow: 0 8px 20px rgba(255, 107, 107, 0.35), 0 2px 4px rgba(0,0,0,0.2);
            transition: all 0.3s ease;
            white-space: nowrap;
            margin-left: 10px;
            display: inline-block;
            cursor: pointer;
            border: none;
            text-shadow: 0 1px 2px rgba(0,0,0,0.3);
        }

        .cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 24px rgba(255, 107, 107, 0.5), 0 4px 8px rgba(0,0,0,0.3);
        }

        /* ==================== MOBILE RESPONSIVE ==================== */
        @media (max-width: 992px) {
            .navbar-container {
                top: 20px;
                width: calc(100% - 30px);
            }

            .navbar {
                padding: 12px 20px;
                position: relative;
            }

            .mobile-toggle {
                display: flex !important;
                align-items: center;
                justify-content: center;
            }

            .navbar-nav {
                display: none;
            }

            .brand-text {
                font-size: 1.2rem;
            }
        }

        /* Mobile Menu Overlay */
        .mobile-menu-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            z-index: 1500;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }

        .mobile-menu-overlay.active {
            opacity: 1;
            visibility: visible;
        }

        /* Mobile Menu Container */
        .mobile-menu {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: linear-gradient(135deg, #16213e 0%, #0f0f23 100%);
            z-index: 1600;
            transform: translateY(-100%);
            transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            overflow-y: auto;
            box-sizing: border-box;
        }

        .mobile-menu.active {
            transform: translateY(0);
        }

        /* Mobile Menu Header */
        .mobile-menu-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 30px 30px 20px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .mobile-menu-brand {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            color: white;
            font-weight: 800;
            font-size: 1.4rem;
            cursor: pointer;
        }

        .mobile-menu-close {
            background: none;
            border: none;
            color: white;
            font-size: 2rem;
            cursor: pointer;
            padding: 8px;
            border-radius: 50%;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 48px;
            height: 48px;
        }

        .mobile-menu-close:hover {
            background: rgba(255, 255, 255, 0.1);
            transform: scale(1.1);
        }

        /* Mobile Menu Navigation */
        .mobile-menu-nav {
            padding: 40px 30px;
            list-style: none;
            margin: 0;
        }

        .mobile-menu-item {
            margin-bottom: 8px;
        }

        .mobile-menu-link {
            display: flex;
            align-items: center;
            gap: 16px;
            padding: 20px 24px;
            text-decoration: none;
            color: rgba(255, 255, 255, 0.9);
            font-weight: 600;
            font-size: 1.1rem;
            border-radius: 20px;
            transition: all 0.3s ease;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            margin-bottom: 12px;
            cursor: pointer;
            box-sizing: border-box;
        }

        .mobile-menu-link:hover,
        .mobile-menu-link.active {
            background: rgba(255, 255, 255, 0.15);
            color: white;
            transform: translateX(8px);
            border-color: rgba(255, 255, 255, 0.2);
        }

        .mobile-cta {
            margin: 30px 30px 40px;
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .mobile-cta-button {
            display: block;
            width: 100%;
            background: linear-gradient(135deg, #ff6b6b, #ee5a52);
            color: white;
            text-decoration: none;
            padding: 20px;
            border-radius: 20px;
            font-weight: 700;
            font-size: 1.1rem;
            text-align: center;
            box-shadow: 0 10px 30px rgba(255, 107, 107, 0.3);
            transition: all 0.3s ease;
            cursor: pointer;
            box-sizing: border-box;
        }

        .mobile-cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 15px 40px rgba(255, 107, 107, 0.4);
        }

        .mobile-login-button {
            display: block;
            width: 100%;
            background: rgba(255, 255, 255, 0.1);
            color: white;
            text-decoration: none;
            padding: 20px;
            border-radius: 20px;
            font-weight: 700;
            font-size: 1.1rem;
            text-align: center;
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: all 0.3s ease;
            cursor: pointer;
            box-sizing: border-box;
        }

        .mobile-login-button:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        @media (max-width: 768px) {
            .navbar-container {
                width: calc(100% - 30px);
            }
        }

        @media (max-width: 480px) {
            .navbar-container {
                width: calc(100% - 20px);
                top: 15px;
            }

            .navbar {
                padding: 10px 15px;
            }

            .navbar-brand {
                gap: 8px;
            }

            .logo-icon {
                width: 35px;
                height: 35px;
            }

            .brand-text {
                font-size: 1.1rem;
            }
        }
      `}</style>

      {/* Main Navbar Container */}
      <div className={`navbar-container ${scrolled ? 'scrolled' : ''}`}>
        <nav className="navbar">
          {/* Logo Section */}
          <div className="navbar-brand" onClick={() => scrollToSection("hero-section")}>
            <div className="logo-icon">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" style={{ position: "relative", zIndex: 1 }}>
                <path
                  d="M8 2L14 13H2L8 2Z"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  fill="none"
                />
                <line
                  x1="5" y1="9.5" x2="11" y2="9.5"
                  stroke="white" strokeWidth="1.5" strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="brand-text">
              <AuroraText>Askew</AuroraText>
            </span>
          </div>

          {/* Navigation Links */}
          <ul className="navbar-nav">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.id}>
                <span
                  className={`nav-link ${currentPage === "home" && activeSection === link.id ? "active" : ""}`}
                  onClick={() => scrollToSection(link.id)}
                >
                  {link.label}
                </span>
              </li>
            ))}
            <li className="nav-item ml-2">
              <span
                className={`nav-link ${currentPage === "login" ? "active" : ""}`}
                onClick={() => handleAuthClick("login")}
              >
                Log in
              </span>
            </li>
            <li className="nav-item">
              <span className="cta-button" onClick={() => handleAuthClick("signup")}>
                {currentPage === "signup" ? "Dashboard" : "Get Started"}
              </span>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            className={`mobile-toggle ${mobileMenuOpen ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="hamburger">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu-overlay ${mobileMenuOpen ? 'active' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Menu Container */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-header">
          <div className="mobile-menu-brand" onClick={() => scrollToSection("hero-section")}>
            <div className="logo-icon">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" style={{ position: "relative", zIndex: 1 }}>
                <path
                  d="M8 2L14 13H2L8 2Z"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  fill="none"
                />
                <line
                  x1="5" y1="9.5" x2="11" y2="9.5"
                  stroke="white" strokeWidth="1.5" strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="brand-text">
              <AuroraText>Askew</AuroraText>
            </span>
          </div>
          <button
            className="mobile-menu-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <ul className="mobile-menu-nav">
          {navLinks.map((link) => (
            <li className="mobile-menu-item" key={link.id}>
              <span
                className={`mobile-menu-link ${currentPage === "home" && activeSection === link.id ? 'active' : ''}`}
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
              </span>
            </li>
          ))}
        </ul>

        <div className="mobile-cta">
          <span className="mobile-login-button" onClick={() => handleAuthClick("login")}>
            Log in
          </span>
          <span className="mobile-cta-button" onClick={() => handleAuthClick("signup")}>
            Get Started
          </span>
        </div>
      </div>
    </>
  );
}



