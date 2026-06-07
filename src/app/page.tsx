"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import {
  Clock,
  MapPin,
  Phone,
  ChefHat,
  Flame,
  Truck,
  Star,
  Heart,
  Utensils,
  Fish,
  Soup,
  Cookie,
  ArrowDown,
  MessageCircle,
  Download,
  Sparkles,
  Zap,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const WHATSAPP_NUMBER = "593985477739";
const ADDRESS = "Guayaquil Norte, Villa Bonita Etapa 2";

// WhatsApp links with pre-filled messages for every button
const WHATSAPP_LINKS = {
  // Floating button - general greeting
  general: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "¡Hola DELISA! 🍽️ Me encantaría hacer un pedido. ¿Qué tienen disponible hoy?"
  )}`,
  // Navbar / Hero "Pedir Ahora" - enthusiastic order
  orderNow: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "¡Hola DELISA! 😋 Quiero hacer un pedido. ¿Qué platos tienen hoy disponible?"
  )}`,
  // Hero "Pedir por WhatsApp" - with urgency
  heroOrder: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "¡Hola DELISA! 🤤 Se me antojó su comida. ¿Puedo hacer un pedido ahora mismo?"
  )}`,
  // Delivery section - delivery specific
  delivery: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "¡Hola DELISA! 🛵 Me gustaría hacer un pedido a domicilio. ¿Realizan entregas en mi zona?"
  )}`,
  // CTA section - final push
  ctaOrder: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "¡Hola DELISA! 🔥 Quiero hacer un pedido YA. ¿Qué me recomiendan hoy?"
  )}`,
};

function whatsappOrderLink(item: string) {
  const msg = encodeURIComponent(
    `¡Hola DELISA! 🍽️ Me gustaría pedir: *${item}*. ¿Está disponible hoy?`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

// Menu items for Sunday
const sundayMenu = [
  {
    name: "Caldo de Salchicha",
    description:
      "El alma de la cocina ecuatoriana. Un caldo reconfortante que te abraza el alma con cada cucharada — papas tiernas, salchicha jugosa y hierbas frescas",
    image: "/images/caldo.png",
    icon: Soup,
    tag: "Plato Fuerte",
    emoji: "🍲",
  },
  {
    name: "Bolones de Queso",
    description:
      "Crujientes por fuera, derretidos por dentro. Bolones de verde rellenos de queso fundido con chicharrón o mixto, acompañados de huevo frito dorado",
    image: "/images/bolones.png",
    icon: Cookie,
    tag: "Especialidad",
    emoji: "🧀",
  },
  {
    name: "Seco de Gallina",
    description:
      "Nuestro plato bandera. Gallina desmenuzada en salsa oscura con especias secretas que solo DELISA conoce — servida con arroz y plátanos maduros",
    image: "/images/seco-gallina.png",
    icon: ChefHat,
    tag: "⭐ El Más Pedido",
    emoji: "🍗",
  },
  {
    name: "Corvinas Fritas",
    description:
      "Pescado dorado y crujiente que se deshace en tu boca, acompañado de patacones crujientes y ensalada fresca — el sabor del mar en tu mesa",
    image: "/images/corvina.png",
    icon: Fish,
    tag: "Favorito",
    emoji: "🐟",
  },
  {
    name: "Guatita",
    description:
      "Un plato que es puro amor ecuatoriano. Mondongo tierno en salsa cremosa de maní, con ese sabor casero que te hace cerrar los ojos de placer",
    image: "/images/guatita.png",
    icon: Flame,
    tag: "Tradicional",
    emoji: "🥜",
  },
];

// Menu items for Thursday-Saturday
const weekdayMenu = [
  {
    name: "Corviches",
    description:
      "El rey de los pasadores ecuatorianos. Masa de verde dorada rellena de pescado fresco — crujientes por fuera, suaves y jugosos por dentro",
    image: "/images/corviche.png",
    icon: Fish,
    tag: "⭐ Estrella",
    emoji: "🐟",
  },
  {
    name: "Empanadas de Queso",
    description:
      "Queso derretido que estira al morder, envuelto en masa dorada y crujiente — una explosión de sabor en cada bocado",
    image: "/images/empanadas.png",
    icon: Cookie,
    tag: "Clásica",
    emoji: "🧀",
  },
  {
    name: "Empanadas de Carne",
    description:
      "Carne sazonada con especias tradicionales dentro de una empanada dorada a la perfección — la tradición que tu paladar merece",
    image: "/images/empanadas.png",
    icon: Flame,
    tag: "Favorita",
    emoji: "🥩",
  },
  {
    name: "Empanadas de Pollo",
    description:
      "Pollo desmenuzado con un toque especial de especias, envuelto en masa crujiente — no podrás comer solo una",
    image: "/images/empanadas.png",
    icon: ChefHat,
    tag: "Especial",
    emoji: "🐔",
  },
];

// Testimonials
const testimonials = [
  {
    name: "María E.",
    text: "El seco de gallina de DELISA es el mejor que he probado. Sabe como el de mi abuela, no mentira. ¡Los domingos no fallo!",
    rating: 5,
  },
  {
    name: "Carlos R.",
    text: "Los corviches son una adicción. Cada jueves salgo del trabajo y paso directo por los de DELISA. Crujientes y jugosos siempre.",
    rating: 5,
  },
  {
    name: "Lucía M.",
    text: "Pido domicilio todos los domingos. Llegan caliente y fresco como si lo acabaran de hacer. El caldo de salchicha es una bendición.",
    rating: 5,
  },
];

// Intersection Observer hook
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const el = ref.current;
    if (el) {
      const children = el.querySelectorAll(".reveal");
      children.forEach((child) => observer.observe(child));
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}

// PWA Install Prompt
function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Show banner after 3 seconds
      setTimeout(() => {
        const wasDismissed = sessionStorage.getItem("delisa-install-dismissed");
        if (!wasDismissed) {
          setShowBanner(true);
        }
      }, 3000);
    };

    window.addEventListener("beforeinstallprompt", handler);

    // Register service worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Service worker registration failed silently
      });
    }

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = useCallback(async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  }, [deferredPrompt]);

  const handleDismiss = () => {
    setShowBanner(false);
    setDismissed(true);
    sessionStorage.setItem("delisa-install-dismissed", "true");
  };

  if (!showBanner || dismissed) return null;

  return (
    <div className="fixed bottom-24 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-40 animate-fade-in-up">
      <div className="glass rounded-2xl p-4 shadow-2xl shadow-gold/10 border border-gold/20">
        <button
          onClick={handleDismiss}
          className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
            <Download className="w-6 h-6 text-gold" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-foreground text-sm mb-1">
              Instala DELISA en tu celular
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              Accede rápido al menú y haz pedidos en segundos, como una app
            </p>
            <Button
              onClick={handleInstall}
              size="sm"
              className="bg-gold text-[#0a0a0f] hover:bg-gold-light font-bold text-xs"
            >
              <Download className="w-3 h-3 mr-1" />
              Instalar Ahora
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// WhatsApp Floating Button
function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINKS.general}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full bg-[#25D366] text-white shadow-2xl whatsapp-pulse transition-transform hover:scale-110 active:scale-95"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
    </a>
  );
}

// Navbar
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "glass py-3 shadow-lg shadow-black/20" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="DELISA Logo"
            width={50}
            height={50}
            className="rounded-full"
          />
          <div>
            <h1 className="text-lg font-bold gold-text tracking-wide">DELISA</h1>
            <p className="text-[10px] text-muted-foreground tracking-widest uppercase">
              Restaurante de Tradición
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3 text-gold" />
            <span>Villa Bonita E2</span>
          </div>
          <a href={WHATSAPP_LINKS.orderNow} target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              className="border-gold/30 text-gold hover:bg-gold/10 hover:text-gold-light transition-all duration-300 text-sm"
            >
              <Phone className="w-4 h-4 mr-2" />
              Pedir Ahora
            </Button>
          </a>
        </div>
      </div>
    </nav>
  );
}

// Hero Section - Enhanced with selling power
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-food.png"
          alt="Comida ecuatoriana tradicional DELISA"
          fill
          className="object-cover"
          priority
          quality={75}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/92 via-[#0a0a0f]/75 to-[#0a0a0f]" />
      </div>

      {/* Decorative particles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-delisa-green/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-delisa-terracotta/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        {/* Logo */}
        <div className="animate-fade-in-up mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gold/20 rounded-full blur-xl animate-pulse-gold" />
            <Image
              src="/images/logo.png"
              alt="DELISA Logo"
              width={130}
              height={130}
              className="relative rounded-full border-2 border-gold/30 shadow-2xl shadow-gold/20"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <Badge className="mb-6 bg-gold/10 text-gold border-gold/20 hover:bg-gold/20 transition-colors">
            <Sparkles className="w-3 h-3 mr-1" />
            SABOR CASERO Y AUTÉNTICO
          </Badge>
        </div>

        <h2
          className="animate-fade-in-up text-5xl sm:text-6xl lg:text-8xl font-bold mb-4 leading-tight"
          style={{ animationDelay: "0.4s" }}
        >
          <span className="gold-text">DELISA</span>
        </h2>

        <p
          className="animate-fade-in-up text-xl sm:text-2xl text-foreground/80 mb-3 font-light"
          style={{ animationDelay: "0.6s" }}
        >
          Restaurante de Tradición
        </p>

        <p
          className="animate-fade-in-up text-sm text-gold/70 mb-8 tracking-wide"
          style={{ animationDelay: "0.65s" }}
        >
          📍 {ADDRESS}
        </p>

        <p
          className="animate-fade-in-up text-base sm:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ animationDelay: "0.8s" }}
        >
          Platos que te hacen cerrar los ojos de placer. El sabor de casa que
          tu paladar busca, servido con amor cada domingo y esos corviches que
          te tienen regresando jueves tras jueves.{" "}
          <strong className="text-gold">¡Pide a domicilio!</strong>
        </p>

        {/* Trust indicators */}
        <div
          className="animate-fade-in-up flex flex-wrap justify-center gap-6 mb-10"
          style={{ animationDelay: "0.9s" }}
        >
          <div className="flex items-center gap-2 text-sm text-foreground/70">
            <Users className="w-4 h-4 text-gold" />
            <span>+100 clientes felices</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-foreground/70">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span>5.0 en satisfacción</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-foreground/70">
            <Truck className="w-4 h-4 text-gold" />
            <span>Domicilio rápido</span>
          </div>
        </div>

        {/* Schedule badges */}
        <div
          className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center mb-10"
          style={{ animationDelay: "1s" }}
        >
          <div className="schedule-badge rounded-full px-6 py-3 flex items-center gap-3">
            <Clock className="w-5 h-5 text-gold" />
            <div className="text-left">
              <p className="text-xs text-muted-foreground">Domingos</p>
              <p className="text-sm font-semibold text-foreground">
                Desde las 7:00 am
              </p>
            </div>
          </div>
          <div className="schedule-badge rounded-full px-6 py-3 flex items-center gap-3">
            <Clock className="w-5 h-5 text-gold" />
            <div className="text-left">
              <p className="text-xs text-muted-foreground">Jueves a Sábados</p>
              <p className="text-sm font-semibold text-foreground">
                Desde las 4:00 pm
              </p>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div
          className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center"
          style={{ animationDelay: "1.2s" }}
        >
          <a
            href="#menu-domingo"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gold text-[#0a0a0f] font-bold text-lg hover:bg-gold-light transition-all duration-300 shadow-lg shadow-gold/30 hover:shadow-gold/50 hover:scale-105"
          >
            <Utensils className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Ver Menú
          </a>
          <a
            href={WHATSAPP_LINKS.heroOrder}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-[#25D366] text-[#25D366] font-bold text-lg hover:bg-[#25D366] hover:text-white transition-all duration-300 hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            Pedir por WhatsApp
          </a>
        </div>

        {/* Urgency banner */}
        <div
          className="animate-fade-in-up mt-8"
          style={{ animationDelay: "1.4s" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-red-500/10 border border-red-500/20 px-4 py-2 text-sm">
            <Zap className="w-4 h-4 text-red-400" />
            <span className="text-red-300 font-medium">
              ¡Los platos se agotan rápido! Haz tu pedido ahora
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in mt-12" style={{ animationDelay: "1.6s" }}>
          <a
            href="#menu-domingo"
            className="inline-flex flex-col items-center text-muted-foreground hover:text-gold transition-colors"
          >
            <span className="text-xs mb-2 tracking-widest uppercase">
              Descubre nuestros platos
            </span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

// Food Card Component - Enhanced
function FoodCard({
  item,
  index,
}: {
  item: (typeof sundayMenu)[0];
  index: number;
}) {
  const Icon = item.icon;

  return (
    <Card className="food-card glass overflow-hidden group cursor-pointer">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="food-img object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/20 to-transparent" />
        {/* Tag badge */}
        <Badge className="absolute top-3 left-3 bg-gold/20 text-gold border-gold/30 text-xs font-semibold">
          {item.tag}
        </Badge>
        {/* Emoji on hover */}
        <div className="absolute top-3 right-3 text-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-125">
          {item.emoji}
        </div>
        {/* Steam effect on hover */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="animate-steam w-2 h-6 bg-white/20 rounded-full blur-sm" />
          <div
            className="animate-steam w-2 h-6 bg-white/20 rounded-full blur-sm ml-3 -mt-2"
            style={{ animationDelay: "0.5s" }}
          />
          <div
            className="animate-steam w-2 h-6 bg-white/20 rounded-full blur-sm -ml-2 -mt-1"
            style={{ animationDelay: "1s" }}
          />
        </div>
      </div>
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
            <Icon className="w-4 h-4 text-gold" />
          </div>
          <h3 className="text-lg font-bold text-foreground">{item.name}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {item.description}
        </p>
        <a
          href={whatsappOrderLink(item.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-light transition-colors group/link"
        >
          <MessageCircle className="w-4 h-4 group-hover/link:scale-110 transition-transform" />
          Quiero este plato
        </a>
      </CardContent>
    </Card>
  );
}

// Sunday Menu Section
function SundayMenuSection() {
  const sectionRef = useReveal();

  return (
    <section id="menu-domingo" className="py-20 sm:py-28 relative" ref={sectionRef}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute top-40 right-0 w-80 h-80 bg-delisa-green/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <Badge className="mb-4 bg-delisa-green/10 text-[#4ade80] border-delisa-green/20">
            <SunIcon className="w-3 h-3 mr-1" />
            DOMINGOS
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Menú <span className="gold-text">Domingo</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Cada domingo desde las <strong className="text-gold">7:00 am</strong>,
            despierta con el aroma que sale de nuestra cocina. Platos que parecen
            hechos por mamá — porque la tradición no se negocia
          </p>
          <div className="mt-4 inline-flex items-center gap-2 schedule-badge rounded-full px-4 py-2">
            <Clock className="w-4 h-4 text-gold" />
            <span className="text-sm text-foreground">
              Domingos · Desde las 7:00 am
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sundayMenu.map((item, i) => (
            <div
              key={item.name}
              className="reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <FoodCard item={item} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Weekday Menu Section
function WeekdayMenuSection() {
  const sectionRef = useReveal();

  return (
    <section id="menu-corviches" className="py-20 sm:py-28 relative" ref={sectionRef}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <Badge className="mb-4 bg-delisa-terracotta/10 text-[#fb923c] border-delisa-terracotta/20">
            <Flame className="w-3 h-3 mr-1" />
            JUEVES A SÁBADOS
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Corviches &{" "}
            <span className="gold-text">Empanadas</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            De jueves a sábado desde las <strong className="text-gold">4:00 pm</strong>,
            la hora en que el antojo ataca y DELISA tiene justo lo que necesitas.
            ¡Crujientes, dorados, irresistibles!
          </p>
          <div className="mt-4 inline-flex items-center gap-2 schedule-badge rounded-full px-4 py-2">
            <Clock className="w-4 h-4 text-gold" />
            <span className="text-sm text-foreground">
              Jueves a Sábados · Desde las 4:00 pm
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {weekdayMenu.map((item, i) => (
            <div
              key={item.name}
              className="reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <FoodCard item={item} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const sectionRef = useReveal();

  return (
    <section className="py-20 sm:py-28 relative" ref={sectionRef}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <Badge className="mb-4 bg-gold/10 text-gold border-gold/20">
            <Heart className="w-3 h-3 mr-1" />
            TESTIMONIOS
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Lo que dicen{" "}
            <span className="gold-text">nuestros clientes</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            No lo decimos nosotros — lo dicen quienes ya probaron
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="glass rounded-2xl p-6 hover:border-gold/30 transition-all duration-500"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 text-gold fill-gold"
                  />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed mb-4 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                  <span className="text-xs font-bold text-gold">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {t.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Delivery Section - Enhanced with address
function DeliverySection() {
  const sectionRef = useReveal();

  return (
    <section className="py-20 sm:py-28 relative" ref={sectionRef}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal glass rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Left: Content */}
            <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
              <Badge className="mb-6 bg-[#25D366]/10 text-[#25D366] border-[#25D366]/20 w-fit">
                <Truck className="w-3 h-3 mr-1" />
                DOMICILIO
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Tu comida{" "}
                <span className="gold-text">favorita</span>
                <br />
                en la puerta de tu casa
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                No necesitas salir. Envíanos un WhatsApp y te llevamos la comida
                caliente, fresca y con ese sabor casero que te hace sentir en
                casa. ¡Rápido y sin complicaciones!
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">WhatsApp</p>
                    <p className="font-semibold text-foreground">
                      0985477739
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Horario Domicilio</p>
                    <p className="font-semibold text-foreground">
                      Domingos 7am · Jue-Sáb 4pm
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Ubicación</p>
                    <p className="font-semibold text-foreground">
                      {ADDRESS}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={WHATSAPP_LINKS.delivery}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#25D366] text-white font-bold text-lg hover:bg-[#20bd5a] transition-all duration-300 shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 hover:scale-105 w-fit"
              >
                <MessageCircle className="w-6 h-6" />
                Pedir por WhatsApp
              </a>
            </div>

            {/* Right: Visual */}
            <div className="relative min-h-[400px] lg:min-h-[500px]">
              <Image
                src="/images/hero-food.png"
                alt="Comida DELISA a domicilio en Guayaquil Norte"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#12121a]/80 lg:bg-gradient-to-r lg:from-[#12121a]/60 lg:to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12121a]/80 to-transparent lg:bg-none" />
              {/* Floating badge on image */}
              <div className="absolute bottom-6 left-6 glass rounded-xl px-4 py-3 flex items-center gap-3">
                <Truck className="w-5 h-5 text-[#25D366]" />
                <div>
                  <p className="text-xs text-muted-foreground">Entrega en</p>
                  <p className="text-sm font-bold text-foreground">Villa Bonita y alrededores</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Schedule Section
function ScheduleSection() {
  const sectionRef = useReveal();

  return (
    <section className="py-20 sm:py-28 relative" ref={sectionRef}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <Badge className="mb-4 bg-gold/10 text-gold border-gold/20">
            <Clock className="w-3 h-3 mr-1" />
            HORARIOS
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            ¿Cuándo <span className="gold-text">Nos Visitas</span>?
          </h2>
          <p className="text-muted-foreground">
            📍 {ADDRESS}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 reveal">
          {/* Sunday card */}
          <div className="glass rounded-2xl p-8 text-center hover:border-gold/30 transition-all duration-500 group">
            <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors">
              <SunIcon className="w-8 h-8 text-gold" />
            </div>
            <h3 className="text-2xl font-bold mb-2 gold-text">Domingos</h3>
            <p className="text-3xl font-bold text-foreground mb-2">7:00 am</p>
            <p className="text-muted-foreground mb-6">en adelante</p>
            <div className="space-y-2 text-sm">
              {sundayMenu.map((item) => (
                <div key={item.name} className="flex items-center justify-center gap-2 text-foreground/80">
                  <Heart className="w-3 h-3 text-gold" />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Weekday card */}
          <div className="glass rounded-2xl p-8 text-center hover:border-gold/30 transition-all duration-500 group">
            <div className="w-16 h-16 rounded-full bg-delisa-terracotta/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-delisa-terracotta/20 transition-colors">
              <Flame className="w-8 h-8 text-[#fb923c]" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-[#fb923c]">
              Jue - Vie - Sáb
            </h3>
            <p className="text-3xl font-bold text-foreground mb-2">4:00 pm</p>
            <p className="text-muted-foreground mb-6">en adelante</p>
            <div className="space-y-2 text-sm">
              {weekdayMenu.map((item) => (
                <div key={item.name} className="flex items-center justify-center gap-2 text-foreground/80">
                  <Heart className="w-3 h-3 text-[#fb923c]" />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA Section - Enhanced with urgency
function CTASection() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="animate-shimmer rounded-3xl p-1">
          <div className="glass rounded-3xl p-12 sm:p-16 relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold/5 rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#25D366]/5 rounded-full" />

            <Image
              src="/images/logo.png"
              alt="DELISA"
              width={80}
              height={80}
              className="rounded-full mx-auto mb-6 border border-gold/20"
            />
            <h2 className="text-3xl sm:text-5xl font-bold mb-4">
              ¿Se te <span className="gold-text">antojó</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-3 max-w-xl mx-auto">
              No dejes que el hambre espere. Haz tu pedido ahora y disfruta de
              comida casera, fresca y llena de sabor.
            </p>
            <p className="text-gold font-semibold mb-8">
              📍 {ADDRESS}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={WHATSAPP_LINKS.ctaOrder}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full bg-[#25D366] text-white font-bold text-lg hover:bg-[#20bd5a] transition-all duration-300 shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 hover:scale-105"
              >
                <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                Hacer Pedido
              </a>
              <a
                href="tel:+593985477739"
                className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full border-2 border-gold/30 text-gold font-bold text-lg hover:bg-gold/10 transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-6 h-6" />
                Llamar
              </a>
            </div>
            <p className="text-xs text-muted-foreground mt-6">
              🔥 Los platos se agotan — pide temprano y asegura el tuyo
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer - Enhanced with address
function Footer() {
  return (
    <footer className="mt-auto border-t border-gold/10 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="DELISA"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div>
              <p className="font-bold gold-text">DELISA</p>
              <p className="text-xs text-muted-foreground">
                Sabor Casero y Auténtico
              </p>
              <p className="text-[10px] text-muted-foreground">
                📍 {ADDRESS}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Hecho por</span>
            <a
              href="https://jimbra.net"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:underline"
              style={{ color: "#10B981" }}
            >
              Jimbra
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Sun icon component
function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

// BeforeInstallPromptEvent type
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

// Main Page
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0f]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SundayMenuSection />
        <WeekdayMenuSection />
        <TestimonialsSection />
        <DeliverySection />
        <ScheduleSection />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppButton />
      <InstallBanner />
    </div>
  );
}
