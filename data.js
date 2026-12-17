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
    name: "Inspiration Frontend",
    span: 2,
    links: [
      { name: "Awwwards", url: "https://www.awwwards.com", icon: "" },
      { name: "60fps", url: "https://60fps.design/", icon: "" },
      { name: "Cosmos", url: "https://www.cosmos.so/", icon: "" },
      { name: "Curated Design", url: "https://www.curated.design/", icon: "" },
      { name: "Mobbin", url: "https://mobbin.com/", icon: "" },
      { name: "Pinterest", url: "https://pinterest.com/", icon: "" },
      { name: "Refero", url: "https://refero.design", icon: "" },
      { name: "One Page Love", url: "https://onepagelove.com", icon: "" },
      { name: "Typewolf", url: "https://www.typewolf.com", icon: "" },
      { name: "Savee", url: "https://savee.it", icon: "" }
    ]
  },
  {
    name: "IA pour le code",
    span: 2,
    links: [
      { name: "Manus", url: "https://manus.im", icon: "" },
      { name: "Antigravity", url: "https://antigravity.google", icon: "" },
      { name: "Groq Build", url: "https://console.groq.com", icon: "" },
      { name: "OpenCode", url: "https://opencode.ai", icon: "" },
      { name: "Gemini CLI", url: "https://github.com/google-gemini/gemini-cli", icon: "https://www.google.com/s2/favicons?domain=gemini.google.com&sz=32" },
      { name: "Codex", url: "https://openai.com/codex", icon: "" },
      { name: "Claude Desktop", url: "https://claude.ai/download", icon: "" },
      { name: "skills.sh", url: "https://skills.sh", icon: "" },
      { name: "Stitch", url: "https://stitch.withgoogle.com", icon: "" },
      { name: "Goose", url: "https://block.github.io/goose", icon: "" },
      { name: "Replit Agent", url: "https://replit.com", icon: "" },
      { name: "AI Hero", url: "https://www.aihero.dev/", icon: "" }
    ]
  },
  {
    name: "Composants UI",
    span: 2,
    links: [
      { name: "21st.dev", url: "https://21st.dev", icon: "" },
      { name: "React Bits", url: "https://reactbits.dev", icon: "" },
      { name: "Animate.style", url: "https://animate.style", icon: "" },
      { name: "Skiper UI", url: "https://skiper-ui.com/components", icon: "" },
      { name: "OriginKit", url: "https://www.originkit.dev/sections", icon: "" },
      { name: "Movin", url: "https://movin.design/components/", icon: "" },
      { name: "Aceternity UI", url: "https://ui.aceternity.com/components", icon: "" },
      { name: "Kobra", url: "https://kobra.systems/components/", icon: "" },
      { name: "Origin UI", url: "https://originui.com", icon: "" },
      { name: "Motion", url: "https://motion.dev", icon: "" }
    ]
  },
  {
    name: "Outils Web",
    span: 2,
    links: [
      { name: "SecureList", url: "https://securelist.euloge.me/", icon: "" },
      { name: "ShaderGradient", url: "https://shadergradient.co", icon: "" },
      { name: "NewZone Tools", url: "https://tools.newzone.top/", icon: "" },
      { name: "Cobalt", url: "https://cobalt.tools/", icon: "" },
      { name: "MCP Market", url: "https://mcpmarket.com/tools", icon: "" },
      { name: "IT-Tools", url: "https://it-tools.tech", icon: "" },
      { name: "DevToys", url: "https://devtoys.app", icon: "" },
      { name: "Regex101", url: "https://regex101.com", icon: "" },
      { name: "remove.bg", url: "https://www.remove.bg", icon: "" }
    ]
  },
  {
    name: "Utilitaires Desktop",
    span: 1,
    links: [
      { name: "Raycast", url: "https://www.raycast.com", icon: "" },
      { name: "LocalSend", url: "https://localsend.org", icon: "" },
      { name: "Rectangle", url: "https://rectangleapp.com", icon: "" },
      { name: "TablePlus", url: "https://tableplus.com", icon: "" }
    ]
  },
  {
    name: "Polices",
    span: 1,
    links: [
      { name: "Google Fonts", url: "https://fonts.google.com", icon: "" },
      { name: "Best Free Fonts", url: "https://bestfreefonts.com/", icon: "" },
      { name: "Fonts In Use", url: "https://fontsinuse.com/", icon: "" },
      { name: "Fontshare", url: "https://www.fontshare.com/", icon: "" },
      { name: "Free Faces", url: "https://www.freefaces.gallery/", icon: "" },
      { name: "UNCUT", url: "https://uncut.wtf/", icon: "" }
    ]
  },
  {
    name: "Recherche",
    span: 1,
    links: [
      { name: "Gemini", url: "https://gemini.google.com", icon: "" },
      { name: "NotebookLM", url: "https://notebooklm.google.com", icon: "" },
      { name: "Perplexity", url: "https://www.perplexity.ai", icon: "" }
    ]
  },
  {
    name: "Programmes Développeur",
    span: 1,
    links: [
      { name: "NVIDIA Developer", url: "https://developer.nvidia.com", icon: "" },
      { name: "AMD Developer", url: "https://www.amd.com/en/developer.html", icon: "" },
      { name: "GitHub Student Pack", url: "https://education.github.com/pack", icon: "" },
      { name: "Gemini Étudiant", url: "https://gemini.google/students/", icon: "" }
    ]
  },
  {
    name: "Bases de données & Infra",
    span: 1,
    links: [
      { name: "Supabase", url: "https://supabase.com", icon: "" },
      { name: "PostgreSQL", url: "https://www.postgresql.org", icon: "" },
      { name: "Cloudflare", url: "https://www.cloudflare.com", icon: "" }
    ]
  },
  {
    name: "APIs LLM",
    span: 1,
    links: [
      { name: "Mistral API", url: "https://console.mistral.ai", icon: "" },
      { name: "Gemini API", url: "https://ai.google.dev", icon: "" },
      { name: "OpenRouter", url: "https://openrouter.ai", icon: "" },
      { name: "Workers AI", url: "https://developers.cloudflare.com/workers-ai/", icon: "https://www.google.com/s2/favicons?domain=cloudflare.com&sz=32" }
    ]
  },
  {
    name: "Modèles & IA",
    span: 1,
    links: [
      { name: "Hugging Face", url: "https://huggingface.co", icon: "" },
      { name: "Ollama", url: "https://ollama.com", icon: "" },
      { name: "Kaggle", url: "https://www.kaggle.com", icon: "" },
      { name: "Databricks", url: "https://www.databricks.com", icon: "" }
    ]
  },
  {
    name: "Notes & Gestion de projet",
    span: 1,
    links: [
      { name: "Notion", url: "https://www.notion.so", icon: "" },
      { name: "Linear", url: "https://linear.app", icon: "" },
      { name: "Obsidian", url: "https://obsidian.md", icon: "" },
      { name: "Jira", url: "https://www.atlassian.com/software/jira", icon: "" },
      { name: "Atlassian", url: "https://www.atlassian.com", icon: "" }
    ]
  }
];