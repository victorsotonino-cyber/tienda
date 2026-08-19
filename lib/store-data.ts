export const DISCORD_URL = "https://discord.gg/cgPByZ9h6"

export type CategoryId = "robux" | "cuentas" | "pases" | "streetlife"

export type Category = {
  id: CategoryId
  name: string
  tagline: string
  image: string
}

export type Product = {
  id: string
  name: string
  description: string
  price: number
  category: CategoryId
  image: string
  badge?: string
}

export const categories: Category[] = [
  {
    id: "robux",
    name: "Robux",
    tagline: "Recargas rápidas y seguras",
    image: "/cat-robux.png",
  },
  {
    id: "cuentas",
    name: "Cuentas",
    tagline: "Perfiles verificados y raros",
    image: "/cat-cuentas.png",
  },
  {
    id: "pases",
    name: "Pases",
    tagline: "Game passes y VIP",
    image: "/cat-pases.png",
  },
  {
    id: "streetlife",
    name: "StreetLife",
    tagline: "Items y ventajas del juego",
    image: "/cat-streetlife.png",
  },
]

export const products: Product[] = [
  // Robux
  {
    id: "robux-400",
    name: "400 Robux",
    description: "Entrega inmediata a tu cuenta.",
    price: 4.99,
    category: "robux",
    image: "/cat-robux.png",
    badge: "Popular",
  },
  {
    id: "robux-800",
    name: "800 Robux",
    description: "El favorito de la comunidad.",
    price: 8.99,
    category: "robux",
    image: "/cat-robux.png",
  },
  {
    id: "robux-1700",
    name: "1,700 Robux",
    description: "Mejor precio por unidad.",
    price: 17.99,
    category: "robux",
    image: "/cat-robux.png",
    badge: "Mejor valor",
  },
  {
    id: "robux-4500",
    name: "4,500 Robux",
    description: "Pack premium para gasto grande.",
    price: 44.99,
    category: "robux",
    image: "/cat-robux.png",
  },
  // Cuentas
  {
    id: "cuenta-starter",
    name: "Cuenta Starter",
    description: "Cuenta lista con items básicos.",
    price: 9.99,
    category: "cuentas",
    image: "/cat-cuentas.png",
  },
  {
    id: "cuenta-pro",
    name: "Cuenta Pro",
    description: "Nivel alto y skins raras incluidas.",
    price: 29.99,
    category: "cuentas",
    image: "/cat-cuentas.png",
    badge: "Rara",
  },
  {
    id: "cuenta-elite",
    name: "Cuenta Elite",
    description: "Perfil de coleccionista full acceso.",
    price: 79.99,
    category: "cuentas",
    image: "/cat-cuentas.png",
    badge: "Elite",
  },
  // Pases
  {
    id: "pase-vip",
    name: "Pase VIP",
    description: "Beneficios exclusivos dentro del juego.",
    price: 6.99,
    category: "pases",
    image: "/cat-pases.png",
    badge: "VIP",
  },
  {
    id: "pase-gamepass",
    name: "Game Pass",
    description: "Desbloquea habilidades premium.",
    price: 12.99,
    category: "pases",
    image: "/cat-pases.png",
  },
  {
    id: "pase-season",
    name: "Pase de Temporada",
    description: "Todas las recompensas de la season.",
    price: 19.99,
    category: "pases",
    image: "/cat-pases.png",
  },
  // StreetLife
  {
    id: "street-cash",
    name: "StreetLife Cash",
    description: "Dinero del juego para lo que quieras.",
    price: 7.99,
    category: "streetlife",
    image: "/cat-streetlife.png",
  },
  {
    id: "street-car",
    name: "Auto Exclusivo",
    description: "Vehículo raro edición limitada.",
    price: 24.99,
    category: "streetlife",
    image: "/cat-streetlife.png",
    badge: "Limitado",
  },
  {
    id: "street-pack",
    name: "Pack Completo",
    description: "Cash + items + auto en un solo pack.",
    price: 39.99,
    category: "streetlife",
    image: "/cat-streetlife.png",
    badge: "Combo",
  },
]

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price)
}

export type Review = {
  id: string
  name: string
  handle: string
  text: string
  product: string
}

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Kevin R.",
    handle: "@kev_rblx",
    text: "Compré 1,700 Robux y me llegaron en menos de 5 minutos. Todo real, sin estafas. Vuelvo a comprar seguro.",
    product: "1,700 Robux",
  },
  {
    id: "r2",
    name: "Sofía M.",
    handle: "@sofi.plays",
    text: "La cuenta Pro venía tal cual la describían, con las skins raras. El soporte me respondió al instante en Discord.",
    product: "Cuenta Pro",
  },
  {
    id: "r3",
    name: "Diego L.",
    handle: "@diegogg",
    text: "Llevo 3 compras y siempre entregan rápido. Los precios son los mejores que he encontrado. 10/10.",
    product: "Pase VIP",
  },
  {
    id: "r4",
    name: "Valentina C.",
    handle: "@vale.rbx",
    text: "Tenía miedo de que fuera fake pero todo salió perfecto. El pack de StreetLife vale muchísimo la pena.",
    product: "Pack Completo",
  },
  {
    id: "r5",
    name: "Mateo A.",
    handle: "@mateo_xd",
    text: "Atención de primera, me guiaron paso a paso. Entrega inmediata y sin pedir cosas raras de mi cuenta.",
    product: "800 Robux",
  },
  {
    id: "r6",
    name: "Camila T.",
    handle: "@cami.games",
    text: "El mejor server para comprar Robux. Precios justos y gente seria. Ya lo recomendé a todos mis amigos.",
    product: "4,500 Robux",
  },
]

export type Step = {
  number: string
  title: string
  text: string
}

export const steps: Step[] = [
  {
    number: "01",
    title: "Elige tu producto",
    text: "Explora las categorías y toca Comprar en el producto que quieras.",
  },
  {
    number: "02",
    title: "Entra al Discord",
    text: "Copia tu pedido y únete a nuestro servidor para hablar con el staff.",
  },
  {
    number: "03",
    title: "Paga y recibe",
    text: "Realiza el pago por tu método favorito y recibe tu entrega al instante.",
  },
]

export type Benefit = {
  title: string
  text: string
}

export const benefits: Benefit[] = [
  {
    title: "Entrega inmediata",
    text: "La mayoría de pedidos se entregan en menos de 5 minutos.",
  },
  {
    title: "100% seguro",
    text: "Miles de entregas hechas. Nunca pedimos tu contraseña.",
  },
  {
    title: "Soporte 24/7",
    text: "Staff activo todo el día para ayudarte en cada compra.",
  },
  {
    title: "Mejores precios",
    text: "Los precios más bajos del mercado, garantizado.",
  },
]

export const paymentMethods: string[] = [
  "PayPal",
  "Tarjeta",
  "Nequi",
  "Transferencia",
  "Cripto",
  "Efectivo",
]
