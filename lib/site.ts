// Single source of truth for links and identity used across the site.
export const site = {
  name: "ACETEKH",
  owner: "Philip Clement",
  role: "Frontend & Design Engineer",
  url: "https://acetekhportfolio.vercel.app",
  city: "Lagos",
  email: "philipclementt@outlook.com",
  phone: "+2349167270900",
  cv: "/Philip Clement CV.pdf",
  logo: "/image/acetekh-logo.png",
  web3formsKey: "5fc5b21a-4dbb-4ac7-a6a5-454cf41478a7",
} as const;

export const socials = [
  { label: "X (Twitter)", href: "https://x.com/acetekh", icon: "simple-icons:x" },
  { label: "GitHub", href: "https://github.com/Acetekh", icon: "simple-icons:github" },
  { label: "Instagram", href: "https://www.instagram.com/armanii_beecroft/", icon: "simple-icons:instagram" },
  { label: "WhatsApp", href: "https://wa.me/2349167270900", icon: "simple-icons:whatsapp" },
] as const;
