import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Botao } from "./Botao";
import logo from "../assets/logo-lidernegra-vinho.png";

/** Âncoras das seções da Home. Funcionam de qualquer página: levam à Home e rolam até a seção. */
const navItems = [
  { id: "impacto", label: "Impacto" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "apoiadores", label: "Apoiadores" },
  { id: "contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  /** Na Home, clicar de novo na âncora já ativa não muda a URL; rola manualmente nesse caso. */
  const irPara = (id: string) => {
    setOpen(false);
    if (pathname === "/" && hash === `#${id}`) document.getElementById(id)?.scrollIntoView();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-wine-800/15 bg-cream-50/95 backdrop-blur" : "border-transparent bg-cream-50/0"
      }`}
      style={{ top: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-6 py-4 md:px-10">
        <Link to="/" className="shrink-0" aria-label="LÍDERNEGRA, página inicial" onClick={() => setOpen(false)}>
          <img src={logo} alt="LÍDERNEGRA" width={491} height={86} className="h-10 w-auto md:h-11" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              onClick={() => irPara(item.id)}
              className="whitespace-nowrap font-sans text-sm font-medium text-ink-700 transition-colors hover:text-wine-800"
            >
              {item.label}
            </Link>
          ))}
          <Botao to="/area-da-mentorada" tamanho="compacto">
            Área da Mentorada
          </Botao>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-wine-900 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-nav"
        hidden={!open}
        aria-label="Navegação principal (mobile)"
        className="border-t border-wine-800/10 bg-cream-50 px-6 pb-6 pt-2 lg:hidden"
      >
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={`/#${item.id}`}
                onClick={() => irPara(item.id)}
                className="block rounded-lg px-3 py-3 font-sans text-base font-medium text-ink-700"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Botao to="/area-da-mentorada" bloco onClick={() => setOpen(false)}>
              Área da Mentorada
            </Botao>
          </li>
        </ul>
      </nav>
    </header>
  );
}
