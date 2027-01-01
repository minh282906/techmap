// Logo lấy qua CDN từ ba bộ icon mở: Devicon và LobeHub (có màu), Simple Icons (đen trắng, tiền tố "si:").
// Hãng có logo màu thì dùng bản màu; "si:" chỉ dành cho logo vốn một màu.
// Mặc định dùng icon Devicon trùng mã công nghệ; bảng dưới chỉ ghi các trường hợp khác tên. "icons/..." là file trong repo.
const LOGO_NAMES = {
  "tanstack-query": "https://cdn.jsdelivr.net/gh/TanStack/query@3118b7f612f935f14092d6f42946c5ad9b6c2feb/media/emblem-light.svg",
  "muse-glimmer": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/meta-color.svg", "gpt-oss": "si13:openai", "minimax": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/minimax-color.svg", "hy": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/hunyuan-color.svg",
  "kimi": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/kimi-color.svg", "glm": "si:zdotai", "mistral": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/mistral-color.svg", "llama": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/meta-color.svg", "grok-api": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/grok.svg", "grok": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/grok.svg", "gemma": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/gemma-color.svg",
  "openrouter": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openrouter.svg", "model-studio": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/bailian-color.svg", "claude-api": "claude", "openai-api": "si13:openai", "gemini-api": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/gemini-color.svg",
  notepadpp: "icons/notepadpp.svg", nano: "icons/nano.svg", codeblocks: "icons/codeblocks.png", devcpp: "https://cdn.jsdelivr.net/gh/Embarcadero/Dev-Cpp@v6.3/Help/logo.png",
  cpp: "cplusplus", html: "html5", css: "css3", tailwind: "tailwindcss", vue: "vuejs", "react-native": "reactnative", swiftui: "swift",
  "jetpack-compose": "jetpackcompose", unreal: "unrealengine", django: "django/django-plain", "spring-boot": "spring", aspnet: "dotnetcore", dotnet: "https://cdn.jsdelivr.net/gh/dotnet/brand@91845f6ddf2123b3bb1bfd1b6a386d9ce02b43aa/logo/dotnet-logo.svg",
  "sql-server": "microsoftsqlserver", "github-actions": "githubactions", "github-pages": "github", aws: "amazonwebservices", gcp: "googlecloud",
  linux: "ubuntu", windows: "windows11", macos: "apple", ios: "apple",
  photopea: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons@a3b1928ca23eb004d33577c7473474aeb0d58bef/svg/photopea.svg", sketch: "sketch", framer: "si:framer", illustrator: "illustrator/illustrator-plain", krita: "https://cdn.jsdelivr.net/gh/KDE/krita@v6.0.5.1/krita/pics/branding/default/256-apps-krita.png", "3dsmax": "threedsmax",
  penpot: "si:penpot", gin: "icons/gin.svg", caddy: "icons/caddy.svg", traefik: "traefikproxy", "google-play": "icons/google-play.svg", "app-store": "icons/app-store.svg",
  steam: "icons/steam.svg", itch: "icons/itch.svg", "uptime-kuma": "icons/uptime-kuma.svg", "google-analytics": "icons/google-analytics.svg",
  bash: "bash", pwsh: "powershell", curl: "icons/curl.svg",
  "visual-studio": "visualstudio", "android-studio": "androidstudio", "claude-code": "claudecode", copilot: "si:githubcopilot",
  sublime: "icons/sublime.svg", lazyvim: "icons/lazyvim.svg", opencode: "si:opencode", agy: "antigravity", typst: "si:typst", "pi-roam": "https://cdn.jsdelivr.net/gh/earendil-works/pi@0bf1039d2114805fbbc88d9f5493b70205f55398/apps/roam-mac/App/AppIcon.icon/Assets/pi-logo.svg", pi: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/pi.svg", cline: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cline.svg", "cherry-studio": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/cherrystudio-color.svg", "gemini-cli": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/gemini-color.svg", "antigravity-app": "antigravity", muse: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/meta-color.svg", lmstudio: "icons/lmstudio.png", vllm: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/vllm-color.svg", deepseek: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/deepseek-color.svg", qwen: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/qwen-color.svg",
  shadcn: "si:shadcnui",
  expo: "si:expo",
  n8n: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/n8n-color.svg", make: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/make-color.svg", zapier: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/zapier-color.svg", "openclaw": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openclaw-color.svg", "hermes": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/hermesagent.svg", "grok-bot": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/grok.svg", "muse-agent": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/muse.svg", "claude-duet": "icons/claude-duet.webp", "dots": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openai.svg", "gnu-make": "", svg: "si:svg", csv: "", "ai-sdk": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/vercel.svg", langchain: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/langchain-color.svg", aistudio: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/aistudio.svg",
  onnx: "icons/onnx.png", spyder: "spyder", colab: "googlecolab", scipy: "icons/scipy.svg", thonny: "icons/thonny.png", "alibaba-cloud": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/alibabacloud-color.svg", "oracle-cloud": "oracle", "ibm-cloud": "icons/ibm-cloud.png", rocm: "icons/rocm.png", openvino: "icons/openvino.svg",
  prettier: "icons/prettier.svg",
  mui: "materialui", d3: "d3js", bevy: "bevyengine", gamemaker: "si:gamemaker", roblox: "si:robloxstudio", deno: "denojs", actix: "si:actix", kafka: "apachekafka", arch: "archlinux", kali: "kalilinux", vite: "vitejs", cypress: "cypressio", sklearn: "scikitlearn", "claude-desktop": "claude", chatgpt: "si13:openai", rails: "rails/rails-plain", graphql: "graphql/graphql-plain", jest: "jest/jest-plain", gemini: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/gemini-color.svg", devin: "icons/devin.svg", epic: "si:epicgames",
  huggingface: "huggingface", cuda: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/nvidia-color.svg", cudnn: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/nvidia-color.svg", tensorrt: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/nvidia-color.svg",
  gitbucket: "https://cdn.jsdelivr.net/gh/gitbucket/gitbucket@4.48.0/src/main/webapp/assets/common/images/gitbucket.svg",
  // Logo không có trong kho icon: lấy từ repo hoặc trang chính thức, Flash, ba nhân trình duyệt, Microsoft Store, Chrome Web Store, ROCm, IBM Cloud, WebSocket lấy từ Wikipedia, Wikimedia Commons.
  flash: "icons/flash.svg", phaser: "icons/phaser.png", jax: "icons/jax.svg", pingora: "icons/pingora.png", jq: "icons/jq.svg", rscode: "icons/rscode.png", kiri: "icons/kiri.png", orbstack: "icons/orbstack.png", llamacpp: "icons/llamacpp.svg",
  chrome: "icons/chromium.svg", safari: "icons/webkit.svg", firefox: "icons/gecko.svg",
  "microsoft-store": "icons/microsoft-store.png", "chrome-web-store": "icons/chrome-web-store.svg", "f-droid": "icons/f-droid.svg",
  pip: "pypi", venv: "", rest: "", grpc: "icons/grpc.svg", websocket: "icons/websocket.svg", conda: "icons/conda.svg", miniconda: "icons/miniconda.webp", llamaindex: "icons/llamaindex.svg",
  // Các bản màu trong icons/ lấy từ trang chính thức, gilbarbara/logos và homarr-labs/dashboard-icons.
  // Không có logo riêng: tự vẽ.
  assembly: "icons/assembly.svg", pascal: "icons/pascal.svg", blood: "icons/blood.svg", rattle: "", vps: "icons/vps.svg", ssh: "icons/ssh.svg", ripgrep: "icons/ripgrep.svg", apt: "icons/apt.svg", winget: "icons/winget.svg"
};

function logoUrl(id) {
  const name = id in LOGO_NAMES ? LOGO_NAMES[id] : id;
  if (!name) return "";
  if (/^(https:|icons\/)/.test(name)) return name;
  // Bản 16 đã bỏ icon OpenAI nên lấy từ bản 13.
  if (name.startsWith("si13:")) return `https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/${name.slice(5)}.svg`;
  if (name.startsWith("si:")) return `https://cdn.jsdelivr.net/npm/simple-icons@16.42.0/icons/${name.slice(3)}.svg`;
  return `https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/${name.includes("/") ? name : `${name}/${name}-original`}.svg`;
}
