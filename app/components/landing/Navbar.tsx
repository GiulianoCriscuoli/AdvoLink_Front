"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { menuLinks } from "@/lib/siteLinks";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="relative z-20 py-6 md:py-8">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
            <Logo className="logo" />

            {/* desktop */}
            <ul className="menu-options hidden gap-6 lg:flex">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-opacity hover:opacity-80">{link.label}</Link>
                </li>
              ))}
            </ul>
            <div className="hidden items-center gap-4 lg:flex">
              <ThemeToggle />
              <Link href="/auth/login" target="_blank" className="btn-secondary">Entrar</Link>
              <div>
                <Link href="/auth/registrar" target="_blank" className="btn-primary">Comece grátis</Link>
              </div>
            </div>

            {/* celular */}
            <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="flex size-11 items-center justify-center rounded-lg text-(--heading) lg:hidden"
            >
              {open ? <X className="size-7" /> : <Menu className="size-7" />}
            </button>
            </div>
        </div>

        {open && (
          <div
            id="menu-mobile"
            className="absolute inset-x-4 top-full rounded-2xl bg-(--surface) p-6 shadow-xl shadow-(color:--brand-indigo-dark)/15 lg:hidden"
          >
            <ul className="menu-options flex flex-col gap-4">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={close}>{link.label}</Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/auth/login" target="_blank" onClick={close} className="btn-secondary">Entrar</Link>
              <div>
                <Link href="/auth/registrar" target="_blank" onClick={close} className="btn-primary w-full text-center">Comece grátis</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
