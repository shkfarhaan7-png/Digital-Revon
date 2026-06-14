"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const navSections = ["home", "about", "services", "process", "contact", "faqs"];

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const navLinks = [
    { name: "Home", href: "#home", path: "/" },
    { name: "About", href: "#about", path: "/" },
    { name: "Our Solutions", href: "#services", path: "/" },
    { name: "Process", href: "#process", path: "/" },
    { name: "Blog", href: "/blog", path: "/blog" },
    { name: "Get In Touch", href: "#contact", path: "/" },
    { name: "FAQs", href: "#faqs", path: "/" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Only run scroll spy on homepage
    if (!isHomePage) {
      setActiveSection(null);
      return;
    }

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 150;
      
      // At very top - activate home
      if (window.scrollY < 100) {
        setActiveSection("home");
        return;
      }
      
      // Check if at bottom of page - activate faqs
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        setActiveSection("faqs");
        return;
      }
      
      // Find which section is currently in view
      let foundSection: string | null = null;
      
      for (const id of navSections) {
        const element = document.getElementById(id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            foundSection = id;
            break;
          }
        }
      }
      
      // Only set active if section is in navbar, otherwise null
      setActiveSection(foundSection);
    };

    window.addEventListener("scroll", handleScrollSpy);
    handleScrollSpy();
    
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, [isHomePage]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) {
      setIsMobileMenuOpen(false);
      return;
    }

    // If on homepage, smooth scroll to section
    if (isHomePage) {
      e.preventDefault();
      const targetId = href.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        if (navSections.includes(targetId)) {
          setActiveSection(targetId);
        }
      }
      setIsMobileMenuOpen(false);
    }
    // If not on homepage, let the link navigate normally (will go to /#section)
    setIsMobileMenuOpen(false);
  };

  // Generate proper href for links
  const getLinkHref = (href: string) => {
    if (href.startsWith("/")) {
      return href;
    }

    if (isHomePage) {
      return href; // Use anchor link on homepage
    }
    return `/${href}`; // Navigate to homepage with anchor
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass shadow-lg py-3" : "bg-white/80 backdrop-blur-md py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/"
            className="flex items-center"
          >
            <div className="flex flex-col items-center leading-tight">
              <Image
                src="/logo.svg"
                alt="DigitalRevon Logo"
                width={160}
                height={50}
                className="h-10 w-auto object-contain"
                priority
              />
              <span className="text-sm font-semibold text-emerald-600">
                DigitalRevon
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = link.href.startsWith("/")
                ? pathname === link.href
                : isHomePage && activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={getLinkHref(link.href)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative font-medium transition-colors duration-200 py-1 ${
                    isActive
                      ? "text-emerald-600 font-semibold"
                      : "text-gray-700 hover:text-emerald-600"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-emerald-600 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+919137914527"
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span className="font-medium">+91 91379 14527</span>
            </a>
            <a
              href={getLinkHref("#contact")}
              onClick={(e) => handleNavClick(e, "#contact")}
              className="px-6 py-2.5 bg-[#059669] hover:bg-emerald-700 text-white font-semibold rounded-full shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col gap-3 pt-4">
              {navLinks.map((link) => {
                const sectionId = link.href.replace("#", "");
                const isActive = link.href.startsWith("/")
                  ? pathname === link.href
                  : isHomePage && activeSection === sectionId;
                return (
                  <a
                    key={link.name}
                    href={getLinkHref(link.href)}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`font-medium py-2 transition-colors duration-200 ${
                      isActive
                        ? "text-emerald-600 font-semibold"
                        : "text-gray-700 hover:text-emerald-600"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <a
                href={getLinkHref("#contact")}
                onClick={(e) => handleNavClick(e, "#contact")}
                className="mt-2 px-6 py-3 bg-[#059669] text-white font-semibold rounded-full text-center"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
