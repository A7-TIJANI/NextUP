import { Outlet, Link, useLocation } from "react-router";
import { Menu, X, Instagram, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Analytics } from "./Analytics";
import { Logo } from "./Logo";
import { TrianglePattern } from "./TrianglePattern";

export function RootLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Blog", href: "/blog" },
    { name: "Team", href: "/team" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen flex flex-col">
      <Analytics />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        {/* Skip to main content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-[#32a3a7] focus:text-white focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to main content
        </a>

        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <Logo variant="color" size="sm" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`text-sm transition-colors uppercase tracking-wide font-bebas`}
                  style={{ fontSize: "1.1rem", letterSpacing: "0.05em", fontFamily: "'Bebas Neue', cursive" }}
                >
                  <span className={isActive(item.href) ? "text-[#32a3a7] font-medium" : "text-[#155079] hover:text-[#32a3a7]"}>
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#155079] hover:text-[#32a3a7]"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-neutral-200 bg-white"
            >
              <div className="px-4 py-4 space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block px-4 py-2 rounded-lg text-sm transition-colors uppercase tracking-wide ${
                      isActive(item.href)
                        ? "bg-[#32a3a7] text-white font-medium"
                        : "text-[#155079] hover:bg-neutral-100 hover:text-[#32a3a7]"
                    }`}
                    style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem" }}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#155079] text-white relative overflow-hidden">
        <TrianglePattern color="#ffffff" opacity={0.05} density="medium" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <Logo variant="white" size="md" className="mb-4" />
              <p className="text-sm mb-4 opacity-90">
                In a world that never stops evolving, you need a partner who is one step ahead. At Next Up, we combine the power of knowledge with marketing creativity.
              </p>
              <div className="flex gap-4 mt-6">
                <a
                  href="mailto:upnext29@gmail.com"
                  aria-label="Send us an email"
                  className="flex items-center gap-2 text-sm hover:text-[#dae794] transition-colors"
                >
                  <Mail size={18} />
                  <span>upnext29@gmail.com</span>
                </a>
              </div>
              <div className="flex gap-4 mt-4">
                <a
                  href="https://instagram.com/up_next_platform"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Instagram (opens in new tab)"
                  className="flex items-center gap-2 text-sm hover:text-[#dae794] transition-colors"
                >
                  <Instagram size={18} />
                  <span>@up_next_platform</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4
                className="font-medium text-[#dae794] mb-4 uppercase"
                style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem" }}
              >
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/about" className="hover:text-[#dae794] transition-colors opacity-90 hover:opacity-100">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="hover:text-[#dae794] transition-colors opacity-90 hover:opacity-100">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-[#dae794] transition-colors opacity-90 hover:opacity-100">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#dae794] transition-colors opacity-90 hover:opacity-100">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4
                className="font-medium text-[#dae794] mb-4 uppercase"
                style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem" }}
              >
                Services
              </h4>
              <ul role="list" className="space-y-2 text-sm opacity-90">
                <li>Digital Marketing</li>
                <li>KNX Training</li>
                <li>Marketing Solutions</li>
                <li>Consulting</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-sm text-center opacity-75">
            <p>&copy; {new Date().getFullYear()} NextUp. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
