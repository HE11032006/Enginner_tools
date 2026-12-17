/*
  Données du répertoire.
  - name  : nom de la catégorie
  - span  : 1 ou 2 (nombre de colonnes occupées sur desktop). Optionnel, 1 par défaut.
  - links : liste d'outils { name, url, icon }
      icon peut être :
        • "" (vide)       → le favicon est déduit automatiquement de l'URL du lien
        • une URL d'image → "https://.../logo.png"
        • un chemin local → "icons/mon-logo.png"
        • une data: URL   → image jointe depuis l'éditeur
        • une lettre      → "G"
*/
const CATEGORIES = [
  {
    name: "Code & Versioning",
    span: 2,
    links: [
      { name: "GitHub", url: "https://github.com", icon: "" },
      { name: "GitLab", url: "https://gitlab.com", icon: "" },
      { name: "VS Code", url: "https://code.visualstudio.com", icon: "" },
      { name: "Regex101", url: "https://regex101.com", icon: "" },
      { name: "MDN Web Docs", url: "https://developer.mozilla.org", icon: "" },
      { name: "Can I use", url: "https://caniuse.com", icon: "" }
    ]
  },
  {
    name: "Design",
    span: 1,
    links: [
      { name: "Figma", url: "https://www.figma.com", icon: "" },
      { name: "Coolors", url: "https://coolors.co", icon: "" },
      { name: "Excalidraw", url: "https://excalidraw.com", icon: "" },
      { name: "Lucide", url: "https://lucide.dev", icon: "" }
    ]
  },
  {
    name: "Réseaux",
    span: 1,
    links: [
      { name: "Wireshark", url: "https://www.wireshark.org", icon: "" },
      { name: "Subnet Calc", url: "https://www.subnet-calculator.com", icon: "" },
      { name: "Cloudflare", url: "https://www.cloudflare.com", icon: "" },
      { name: "DNS Checker", url: "https://dnschecker.org", icon: "" }
    ]
  },
  {
    name: "IA",
    span: 2,
    links: [
      { name: "Claude", url: "https://claude.ai", icon: "" },
      { name: "Hugging Face", url: "https://huggingface.co", icon: "" },
      { name: "Ollama", url: "https://ollama.com", icon: "" },
      { name: "Papers with Code", url: "https://paperswithcode.com", icon: "" }
    ]
  },
  {
    name: "Hébergement & Déploiement",
    span: 1,
    links: [
      { name: "Vercel", url: "https://vercel.com", icon: "" },
      { name: "Netlify", url: "https://www.netlify.com", icon: "" },
      { name: "Render", url: "https://render.com", icon: "" },
      { name: "Docker Hub", url: "https://hub.docker.com", icon: "" }
    ]
  },
  {
    name: "Utilitaires",
    span: 1,
    links: [
      { name: "JSON Formatter", url: "https://jsonformatter.org", icon: "J" },
      { name: "Base64", url: "https://www.base64decode.org", icon: "B" },
      { name: "TinyPNG", url: "https://tinypng.com", icon: "" },
      { name: "Crontab Guru", url: "https://crontab.guru", icon: "" }
    ]
  }
];