"use client";

// components/public/ThemeToggle.tsx
// ALTERAÇÃO (tema claro/escuro): botão que alterna o tema do site público.
// A primeira visita segue o tema do aparelho (script em app/layout.tsx);
// a escolha manual aqui vence e fica guardada no navegador do cliente.

import { Moon, Sun } from "lucide-react";

interface ThemeToggleProps {
  label: string;
}

export function ThemeToggle({ label }: ThemeToggleProps) {
  function handleToggle(): void {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    root.style.colorScheme = nextTheme;
    try {
      window.localStorage.setItem("linstur-theme", nextTheme);
    } catch {
      // Sem acesso ao armazenamento, o tema vale só para esta visita.
    }
  }

  // ALTERAÇÃO (QA visual): fundo sólido bg-background (sem opacidade) para
  // garantir contraste do ícone âmbar sobre os tiles claros do mapa no tema escuro.
  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="cursor-pointer rounded-full border border-surface-border-strong bg-background p-2 text-accent shadow-lg transition hover:bg-surface-hover"
    >
      {/* No claro mostra a lua (ir para o escuro); no escuro, o sol. */}
      <Moon className="theme-icon-moon h-4 w-4" />
      <Sun className="theme-icon-sun h-4 w-4" />
    </button>
  );
}
