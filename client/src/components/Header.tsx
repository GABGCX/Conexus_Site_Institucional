import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310419663029038932/bYbzHdo4NgPHG2qoz8H6Lc/conexus-tech-logo-official-m4ubmQC6w4CBy6YPBcwg8W.webp";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { user, logout, isAuthenticated } = useAuth();

  const isActive = (path: string) => location === path;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "Sobre" },
    { href: "/services", label: "Serviços" },
    { href: "/portfolio", label: "Portfólio" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contato" },
  ];

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img src={LOGO_URL} alt="Conexus Tech" className="h-12 md:h-14 w-auto" />
          </a>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a
                className={`text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-[oklch(0.35_0.15_260)] border-b-2 border-[oklch(0.35_0.15_260)]"
                    : "text-foreground hover:text-[oklch(0.35_0.15_260)]"
                }`}
              >
                {link.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated && user ? (
            <>
              <Link href="/admin">
                <Button variant="outline" size="sm">
                  Admin
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => logout()}
              >
                Sair
              </Button>
            </>
          ) : (
            <a href={getLoginUrl()}>
              <Button size="sm" className="btn-primary-conexus">
                Entrar
              </Button>
            </a>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className={`text-sm font-medium transition-colors block py-2 ${
                    isActive(link.href)
                      ? "text-[oklch(0.35_0.15_260)]"
                      : "text-foreground hover:text-[oklch(0.35_0.15_260)]"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </Link>
            ))}
            <div className="border-t border-border pt-4 flex flex-col gap-2">
              {isAuthenticated && user ? (
                <>
                  <Link href="/admin">
                    <Button variant="outline" size="sm" className="w-full">
                      Admin
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="w-full"
                  >
                    Sair
                  </Button>
                </>
              ) : (
                <a href={getLoginUrl()} className="w-full">
                  <Button size="sm" className="btn-primary-conexus w-full">
                    Entrar
                  </Button>
                </a>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
