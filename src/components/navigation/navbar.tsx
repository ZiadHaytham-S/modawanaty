import { navLinks } from "@/constants/nav-links";
import Link from "next/link";
import React from "react";
import Logo from "./logo";
import { ModeToggle } from "./mode-toggle";
import MobileNav from "./mobile-nav";

const Navbar = () => {
  return (
    <header className="sticky top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="container flex items-center justify-between py-4">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link, index) => (
            <Link 
              key={index} 
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <ModeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
