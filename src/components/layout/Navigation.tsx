"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Users, Info } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#home", label: "Home", icon: null },
  { href: "#about", label: "About", icon: Info },
  { href: "#community", label: "Community", icon: Users },
];

const scrollToSection = (sectionId: string) => {
  if (sectionId === "#home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  
  const element = document.querySelector(sectionId);
  if (element) {
    const headerOffset = 80; // Account for fixed header
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
};

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ["#home", "#about", "#community"];
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.querySelector(sections[i]);
        if (section && section.getBoundingClientRect().top + window.pageYOffset <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-background/90 backdrop-blur-xl border-border/50 py-2" 
          : "bg-background/60 backdrop-blur-md border-transparent py-4"
      )}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className={cn(
          "flex items-center justify-between transition-all duration-300",
          isScrolled ? "h-14 md:h-16" : "h-16 md:h-20"
        )}>
          {/* Logo */}
          <button 
            onClick={() => scrollToSection("#home")}
            className="flex items-center cursor-pointer"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "transition-all duration-300",
                isScrolled ? "h-16 w-auto" : "h-20 w-auto"
              )}
            >
              <Image
                src="/logo.png"
                alt="NextMeetup Logo"
                width={300}
                height={80}
                className={cn(
                  "object-contain transition-all duration-300",
                  isScrolled ? "h-16 w-auto" : "h-20 w-auto"
                )}
                priority
              />
            </motion.div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                variant={activeSection === item.href ? "default" : "ghost"}
                className={cn(
                  "relative px-4 py-2 transition-all duration-200",
                  activeSection === item.href &&
                    "bg-primary/10 text-primary hover:bg-primary/20"
                )}
              >
                {item.icon && <item.icon className="w-4 h-4 mr-2" />}
                {item.label}
                {activeSection === item.href && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary/10 rounded-md -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              onClick={() => scrollToSection("#community")}
              className="bg-gradient-to-r from-[#04A9EE] to-[#0027A3] hover:from-[#04A9EE]/90 hover:to-[#0027A3]/90 text-white font-semibold px-6 py-2 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Users className="w-4 h-4 mr-2" />
              Join Community
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <Button
                    key={item.href}
                    onClick={() => {
                      scrollToSection(item.href);
                      setIsOpen(false);
                    }}
                    variant={activeSection === item.href ? "default" : "ghost"}
                    className={cn(
                      "w-full justify-start text-left",
                      activeSection === item.href && "bg-primary/10 text-primary"
                    )}
                  >
                    {item.icon && <item.icon className="w-4 h-4 mr-2" />}
                    {item.label}
                  </Button>
                ))}
                <div className="pt-4 border-t border-border">
                  <Button 
                    onClick={() => {
                      scrollToSection("#community");
                      setIsOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-[#04A9EE] to-[#0027A3] hover:from-[#04A9EE]/90 hover:to-[#0027A3]/90 text-white font-semibold"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Join Community
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
