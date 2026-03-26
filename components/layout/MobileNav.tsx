"use client";

import Link from "next/link";
import { useEffect } from "react";

interface MobileNavProps {
  items: { label: string; href: string }[];
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ items, isOpen, onClose }: MobileNavProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-bg/80 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 bg-surface border-l border-border transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-8">
          {/* Close button */}
          <div className="flex justify-between items-center mb-12">
            <span className="text-accent font-light tracking-[0.3em] text-sm">
              SAC
            </span>
            <button
              onClick={onClose}
              className="text-secondary hover:text-primary transition-colors p-1"
              aria-label="メニューを閉じる"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 4L16 16M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
          </div>

          {/* Nav items */}
          <nav className="flex flex-col gap-6">
            {items.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="text-primary hover:text-accent transition-colors duration-300 text-lg font-light tracking-wider"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Bottom */}
          <div className="mt-auto">
            <div className="w-full h-px bg-border mb-6" />
            <p className="text-secondary text-xs tracking-wider">
              流通・再販・AI業務効率化支援
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
