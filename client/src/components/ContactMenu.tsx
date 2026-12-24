import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  ChevronUp,
  CircleHelp,
  Mail,
  MessageSquare,
  Phone,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AutoReplyChat } from "./AutoReplyChat";
import { FaqModal } from "./FaqModal";

/**
 * Botón flotante único de contacto: respuestas automáticas, preguntas frecuentes,
 * WhatsApp, correo, teléfono y reunión. Todo funciona en el navegador, sin servicios externos.
 */
export function ContactMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  // true mientras el formulario de contacto está en pantalla: el botón se oculta
  // para no tapar los campos (antes cubría "Nombre completo" en tablet y celular).
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById("contacto");
    if (!form || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsFormVisible(entry.isIntersecting),
      { rootMargin: "0px 0px -15% 0px" }
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  const isHidden = isFormVisible && !isMenuOpen && !isChatOpen && !isFaqModalOpen;

  // Bloquea el scroll mientras el modal de preguntas frecuentes está abierto
  useEffect(() => {
    if (isFaqModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isFaqModalOpen]);

  // Handle ESC key press and Click Outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isChatOpen) {
          setIsChatOpen(false);
        } else if (isFaqModalOpen) {
          setIsFaqModalOpen(false);
        } else if (isMenuOpen) {
          setIsMenuOpen(false);
        }
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen, isChatOpen, isFaqModalOpen]);

  const handleToggleChat = () => {
    setIsMenuOpen(false);
    setIsChatOpen((prev) => !prev);
  };

  const handleToggleMenu = () => {
    setIsChatOpen(false);
    setIsMenuOpen((prev) => !prev);
  };

  const handleOpenFaq = () => {
    setIsMenuOpen(false);
    setIsFaqModalOpen(true);
  };

  const handleScheduleMeeting = () => {
    setIsMenuOpen(false);
    const contactElement = document.getElementById("contacto");
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleContactClickFromFaq = () => {
    setIsFaqModalOpen(false);
    const contactElement = document.getElementById("contacto");
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleContactClickFromChat = () => {
    setIsChatOpen(false);
    const contactElement = document.getElementById("contacto");
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Panel de respuestas automáticas (z-[60] para no chocar con el menú) */}
      <AutoReplyChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onNavigateToContact={handleContactClickFromChat}
      />

      {/* Un único botón flotante (abajo a la izquierda) que abre el menú con respuestas rápidas,
          preguntas frecuentes y contacto. Va a la izquierda para no chocar con el
          cartel "Powered by Netlify" (esquina inferior derecha) y es compacto (círculo en
          celular) para tapar lo mínimo del contenido. */}
      <div
        ref={menuContainerRef}
        className={`fixed z-40 flex flex-col items-start gap-2.5 bottom-[calc(1.5rem_+_env(safe-area-inset-bottom,0px))] transition-[opacity,transform] duration-200 ${
          isHidden ? "pointer-events-none translate-y-3 opacity-0" : "opacity-100"
        }`}
        aria-hidden={isHidden || undefined}
        inert={isHidden || undefined}
        style={{
          left: "calc(1.5rem + env(safe-area-inset-left, 0px))",
        }}
      >
        {/* Desplegable de contacto hacia arriba */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="contact-menu"
              role="menu"
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              style={{ transformOrigin: "bottom left" }}
              className="mb-1 w-[290px] sm:w-[320px] overflow-hidden rounded-2xl border border-black/10 bg-white p-2 text-[#10181d] shadow-[0_20px_50px_rgba(0,0,0,0.25)] ring-1 ring-black/5"
            >
              <div className="flex flex-col divide-y divide-neutral-100">
                {/* 1. RESPUESTAS AUTOMÁTICAS */}
                <button
                  type="button"
                  onClick={handleToggleChat}
                  aria-haspopup="dialog"
                  className="group flex w-full items-center gap-3.5 rounded-xl p-3 text-left transition-all duration-200 hover:bg-neutral-50 active:scale-[0.98] cursor-pointer"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10181d] text-[#a78bfa] shadow-md shadow-black/20 transition-transform duration-300 group-hover:scale-105">
                    <CircleHelp size={19} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-bold text-[#10181d] group-hover:text-[#6d28d9] transition-colors">
                      Respuestas rápidas
                    </div>
                    <p className="text-[12px] font-medium text-neutral-500 truncate">
                      Respuestas automáticas a consultas comunes
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[#6d28d9] opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </button>

                {/* 2. PREGUNTAS FRECUENTES */}
                <button
                  type="button"
                  onClick={handleOpenFaq}
                  className="group flex w-full items-center gap-3.5 rounded-xl p-3 text-left transition-all duration-200 hover:bg-neutral-50 active:scale-[0.98] cursor-pointer"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200/80 bg-neutral-50 text-[#10181d] group-hover:border-[#6d28d9]/30 group-hover:bg-[#6d28d9]/10 group-hover:text-[#6d28d9] transition-colors">
                    <CircleHelp size={19} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-bold text-[#10181d] group-hover:text-[#6d28d9] transition-colors">
                      Preguntas frecuentes
                    </div>
                    <p className="text-[12px] font-medium text-neutral-500 truncate">
                      Respuestas sobre nuestros servicios
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[#6d28d9] opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </button>

                {/* 3. WHATSAPP */}
                <a
                  href="https://wa.me/5491140705211?text=Hola%20Servicios%20Integrados,%20quisiera%20solicitar%20informaci%C3%B3n%20o%20visita%20t%C3%A9cnica."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex w-full items-center gap-3.5 rounded-xl p-3 text-left transition-all duration-200 hover:bg-neutral-50 active:scale-[0.98]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200/80 bg-neutral-50 text-[#10181d] group-hover:border-[#6d28d9]/30 group-hover:bg-[#6d28d9]/10 group-hover:text-[#6d28d9] transition-colors">
                    <MessageSquare size={19} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-bold text-[#10181d] group-hover:text-[#6d28d9] transition-colors">
                      WhatsApp
                    </div>
                    <p className="text-[12px] font-medium text-neutral-500 truncate">
                      Escríbenos por WhatsApp
                    </p>
                  </div>
                </a>

                {/* 4. GMAIL */}
                <a
                  href="mailto:antonioa@serviciosintegradosweb.com"
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex w-full items-center gap-3.5 rounded-xl p-3 text-left transition-all duration-200 hover:bg-neutral-50 active:scale-[0.98]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200/80 bg-neutral-50 text-[#10181d] group-hover:border-[#6d28d9]/30 group-hover:bg-[#6d28d9]/10 group-hover:text-[#6d28d9] transition-colors">
                    <Mail size={19} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-bold text-[#10181d] group-hover:text-[#6d28d9] transition-colors">
                      Gmail
                    </div>
                    <p className="text-[12px] font-medium text-neutral-500 truncate">
                      Envíanos un correo
                    </p>
                  </div>
                </a>

                {/* 5. LLÁMANOS */}
                <a
                  href="tel:+5491150705211"
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex w-full items-center gap-3.5 rounded-xl p-3 text-left transition-all duration-200 hover:bg-neutral-50 active:scale-[0.98]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200/80 bg-neutral-50 text-[#10181d] group-hover:border-[#6d28d9]/30 group-hover:bg-[#6d28d9]/10 group-hover:text-[#6d28d9] transition-colors">
                    <Phone size={19} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-bold text-[#10181d] group-hover:text-[#6d28d9] transition-colors">
                      Llámanos
                    </div>
                    <p className="text-[12px] font-medium text-neutral-500 truncate">
                      +54 9 11 5070-5211
                    </p>
                  </div>
                </a>

                {/* 6. AGENDAR REUNIÓN */}
                <button
                  type="button"
                  onClick={handleScheduleMeeting}
                  className="group flex w-full items-center gap-3.5 rounded-xl p-3 text-left transition-all duration-200 hover:bg-neutral-50 active:scale-[0.98] cursor-pointer"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200/80 bg-neutral-50 text-[#10181d] group-hover:border-[#6d28d9]/30 group-hover:bg-[#6d28d9]/10 group-hover:text-[#6d28d9] transition-colors">
                    <Calendar size={19} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-bold text-[#10181d] group-hover:text-[#6d28d9] transition-colors">
                      Agendar reunión
                    </div>
                    <p className="text-[12px] font-medium text-neutral-500 truncate">
                      Coordinemos una reunión
                    </p>
                  </div>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Botón flotante único. Círculo de 56 px en celular (solo ícono) y píldora con texto
            desde sm. Abre el menú de contacto y respuestas rápidas. */}
        <button
          type="button"
          onClick={handleToggleMenu}
          className={`group inline-flex h-14 w-14 items-center justify-center gap-2.5 rounded-full border bg-white font-display text-xs font-bold uppercase tracking-wider text-[#10181d] shadow-[0_10px_30px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.3)] active:translate-y-0 active:scale-[0.97] cursor-pointer sm:h-12 sm:w-auto sm:rounded-2xl sm:px-5 ${
            isMenuOpen
              ? "border-[#6d28d9]/40 ring-2 ring-[#6d28d9]/20"
              : "border-black/10 hover:border-black/20"
          }`}
          aria-haspopup="true"
          aria-expanded={isMenuOpen}
          aria-controls="contact-menu"
          data-focus-return
          aria-label={isMenuOpen ? "Cerrar menú de contacto" : "Abrir menú de contacto y respuestas rápidas"}
        >
          <motion.div
            animate={{ rotate: isMenuOpen ? 90 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-center"
          >
            {isMenuOpen ? (
              <X size={22} className="text-[#6d28d9]" strokeWidth={2.4} />
            ) : (
              <MessageSquare size={22} className="text-[#6d28d9]" strokeWidth={2.2} />
            )}
          </motion.div>
          <span className="hidden font-extrabold tracking-wide text-[#10181d] sm:inline">
            {isMenuOpen ? "CERRAR" : "CONTACTO"}
          </span>
          <ChevronUp
            size={16}
            className={`hidden text-[#6d28d9] transition-transform duration-300 sm:block ${
              isMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Modal Dialog for Preguntas Frecuentes */}
      <FaqModal
        isOpen={isFaqModalOpen}
        onClose={() => setIsFaqModalOpen(false)}
        onNavigateToContact={handleContactClickFromFaq}
      />

    </>
  );
}
