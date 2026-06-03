export const translations = {
  es: {
    nav: {
      features: "Features",
      screenshots: "Screenshots",
      releases: "Releases",
    },
    hero: {
      available: "disponible ahora",
      headline: "Papu Client",
      sub: "El cliente de Minecraft más completo — mods, versiones optimizadas, cosméticos y chat con amigos, todo en un solo lugar.",
      download: "Descargar para Windows",
      downloading: "Un momento...",
      downloaded: "¡Descarga iniciada!",
      viewReleases: "Ver releases",
      windows: "Windows 10/11 · 64-bit",
      free: "Gratis",
    },
    stats: {
      versions: "Versiones de Minecraft",
      mods: "Mods en catálogo",
      pvp: "Descargas totales",
      platform: "Plataforma",
    },
    features: {
      label: "Funcionalidades",
      heading: "Todo lo que necesitas,\nen un solo cliente.",
      items: [
        { title: "FPS Optimizados", desc: "Motor de renderizado ajustado para maximizar frames en PvP sin sacrificar estabilidad." },
        { title: "Catálogo de Mods", desc: "Explora más de 100.000 mods, shaders y texture packs. Instala, activa y desactiva todo desde un catálogo integrado." },
        { title: "Versiones Personalizadas", desc: "Packs PAPU predefinidos por versión (1.21, 1.20, 1.19…) e instancias custom propias." },
        { title: "Capas y Cosméticos", desc: "Colección de capas exclusivas. Equípalas directamente desde tu perfil en el cliente." },
        { title: "Chat y Amigos", desc: "Chatea, invita y únete a partidas de amigos sin salir del launcher." },
        { title: "Perfil del Jugador", desc: "Gestiona skins, ve tu UID, cuenta Microsoft y tus estadísticas de tiempo jugado." },
        { title: "Diseñado para PvP", desc: "Configuraciones y mods pre-ajustados para el jugador competitivo." },
        { title: "Mod Propio", desc: "Mod exclusivo de Papu Client con funcionalidades únicas integradas." },
        { title: "Fabric Incluido", desc: "Viene con Fabric preinstalado — listo para usar tus mods favoritos sin configuración extra." },
      ],
    },
    screenshots: {
      label: "Screenshots",
      heading: "Mira el cliente en acción.",
      tabs: [
        { label: "Catálogo de Mods", desc: "Busca e instala mods, shaders y resource packs. Filtra por categoría, versión o estado." },
        { label: "Versiones", desc: "Packs predefinidos por versión de Minecraft. Lanza con un clic o crea instancias custom." },
        { label: "Perfil", desc: "Gestiona skins, capas, visualiza tu render 3D, estadísticas y cuenta vinculada." },
      ],
      tagline: "Interfaz oscura y limpia. Todo a un clic.",
    },
    releases: {
      label: "Changelog",
      heading: "Historial de versiones.",
      viewAll: "Ver todos en GitHub",
      version: "Versión",
      date: "Fecha",
      downloads: "Descargas",
      link: "Link",
    },
    footer: {
      source: "Código fuente",
    },
  },

  en: {
    nav: {
      features: "Features",
      screenshots: "Screenshots",
      releases: "Releases",
    },
    hero: {
      available: "available now",
      headline: "Papu Client",
      sub: "The most complete Minecraft client — mods, optimized versions, cosmetics and friends chat, all in one place.",
      download: "Download for Windows",
      downloading: "One moment...",
      downloaded: "Download started!",
      viewReleases: "View releases",
      windows: "Windows 10/11 · 64-bit",
      free: "Free",
    },
    stats: {
      versions: "Minecraft Versions",
      mods: "Mods in catalog",
      pvp: "Total downloads",
      platform: "Platform",
    },
    features: {
      label: "Features",
      heading: "Everything you need,\nin one client.",
      items: [
        { title: "Optimized FPS", desc: "Rendering engine tuned to maximize frames in PvP without sacrificing stability." },
        { title: "Mod Catalog", desc: "Browse over 100,000 mods, shaders and texture packs. Install, enable and disable everything from one integrated catalog." },
        { title: "Custom Versions", desc: "PAPU preset packs per version (1.21, 1.20, 1.19…) plus your own custom instances." },
        { title: "Capes & Cosmetics", desc: "Exclusive cape collection. Equip them directly from your profile in the client." },
        { title: "Chat & Friends", desc: "Chat, invite and join friends' games without leaving the launcher." },
        { title: "Player Profile", desc: "Manage skins, view your UID, Microsoft account and playtime statistics." },
        { title: "Built for PvP", desc: "Pre-configured settings and mods for the competitive player." },
        { title: "Own Mod", desc: "Exclusive Papu Client mod with unique built-in features." },
        { title: "Fabric Included", desc: "Ships with Fabric pre-installed — ready to use your favorite mods with no extra setup." },
      ],
    },
    screenshots: {
      label: "Screenshots",
      heading: "See the client in action.",
      tabs: [
        { label: "Mod Catalog", desc: "Search and install mods, shaders and resource packs. Filter by category, version or status." },
        { label: "Versions", desc: "Preset packs per Minecraft version. Launch with one click or create custom instances." },
        { label: "Profile", desc: "Manage skins, capes, view your 3D render, statistics and linked account." },
      ],
      tagline: "Dark and clean UI. Everything one click away.",
    },
    releases: {
      label: "Changelog",
      heading: "Version history.",
      viewAll: "View all on GitHub",
      version: "Version",
      date: "Date",
      downloads: "Downloads",
      link: "Link",
    },
    footer: {
      source: "Source code",
    },
  },
};

export function detectLang() {
  const lang = navigator.language?.toLowerCase() || "es";
  if (lang.startsWith("es")) return "es";
  return "en";
}