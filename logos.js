// Logo lấy qua CDN từ hai bộ icon mở: Devicon (có màu) và Simple Icons (đen trắng, tiền tố "si:").
// Mặc định dùng icon Devicon trùng mã công nghệ; bảng dưới chỉ ghi các trường hợp khác tên. "icons/..." là file trong repo.
const LOGO_NAMES = {
  "muse-glimmer": "si:meta", "gpt-oss": "si13:openai", "minimax": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/minimax-color.svg", "hy": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/hunyuan-color.svg",
  "kimi": "si:moonshotai", "glm": "si:zdotai", "mistral": "si:mistralai", "llama": "si:meta", "grok-api": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/grok.svg", "grok": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/grok.svg", "gemma": "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/gemma-color.svg",
  "claude-api": "claude", "openai-api": "si13:openai", "gemini-api": "si:googlegemini",
  notepadpp: "si:notepadplusplus", nano: "si:nano", codeblocks: "si:codeblocks", devcpp: "https://cdn.jsdelivr.net/gh/Embarcadero/Dev-Cpp@v6.3/Help/logo.png",
  cpp: "cplusplus", html: "html5", css: "css3", tailwind: "tailwindcss", vue: "vuejs", "react-native": "reactnative", swiftui: "swift",
  "jetpack-compose": "jetpackcompose", unreal: "unrealengine", django: "django/django-plain", "spring-boot": "spring", aspnet: "dotnetcore",
  "sql-server": "microsoftsqlserver", "github-actions": "githubactions", "github-pages": "github", aws: "amazonwebservices", gcp: "googlecloud",
  linux: "ubuntu", windows: "windows11", macos: "apple", ios: "apple",
  penpot: "si:penpot", gin: "si:gin", caddy: "si:caddy", traefik: "si:traefikproxy", "google-play": "si:googleplay", "app-store": "si:appstore",
  steam: "si:steam", itch: "si:itchdotio", "uptime-kuma": "si:uptimekuma", "google-analytics": "si:googleanalytics",
  bash: "bash", pwsh: "powershell", curl: "si:curl",
  "visual-studio": "visualstudio", "android-studio": "androidstudio", "claude-code": "claudecode", copilot: "si:githubcopilot",
  sublime: "si:sublimetext", lazyvim: "si:lazyvim", opencode: "si:opencode", agy: "antigravity", "antigravity-app": "antigravity", muse: "si:meta", lmstudio: "si:lmstudio", vllm: "si:vllm", deepseek: "si:deepseek", qwen: "si:qwen",
  shadcn: "si:shadcnui",
  expo: "si:expo",
  langchain: "si:langchain", aistudio: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/aistudio.svg",
  onnx: "si:onnx", spyder: "si:spyderide", colab: "googlecolab", scipy: "si:scipy", thonny: "icons/thonny.png", "alibaba-cloud": "si:alibabacloud", "oracle-cloud": "oracle", "ibm-cloud": "icons/ibm-cloud.png", rocm: "icons/rocm.png", openvino: "icons/openvino.svg",
  prettier: "si:prettier",
  mui: "materialui", d3: "d3js", bevy: "bevyengine", gamemaker: "si:gamemaker", roblox: "si:robloxstudio", deno: "denojs", actix: "si:actix", kafka: "apachekafka", arch: "archlinux", kali: "kalilinux", vite: "vitejs", cypress: "cypressio", sklearn: "scikitlearn", "claude-desktop": "claude", chatgpt: "si13:openai", rails: "rails/rails-plain", graphql: "graphql/graphql-plain", jest: "jest/jest-plain", gemini: "si:googlegemini", devin: "si:windsurf", epic: "si:epicgames",
  huggingface: "si:huggingface", cuda: "si:nvidia", cudnn: "si:nvidia", tensorrt: "si:nvidia",
  gitbucket: "https://cdn.jsdelivr.net/gh/gitbucket/gitbucket@4.48.0/src/main/webapp/assets/common/images/gitbucket.svg",
  // Logo không có trong kho icon: lấy từ repo hoặc trang chính thức, Flash, ba nhân trình duyệt, Microsoft Store, Chrome Web Store, ROCm, IBM Cloud, WebSocket lấy từ Wikipedia, Wikimedia Commons.
  flash: "icons/flash.svg", phaser: "icons/phaser.png", jax: "icons/jax.svg", pingora: "icons/pingora.png", jq: "icons/jq.svg", rscode: "icons/rscode.png", kiri: "icons/kiri.png", orbstack: "icons/orbstack.png", llamacpp: "icons/llamacpp.svg",
  chrome: "icons/chromium.svg", safari: "icons/webkit.svg", firefox: "icons/gecko.svg",
  "microsoft-store": "icons/microsoft-store.png", "chrome-web-store": "icons/chrome-web-store.svg", "f-droid": "si:fdroid",
  pip: "pypi", venv: "", rest: "", grpc: "icons/grpc.svg", websocket: "icons/websocket.svg", conda: "icons/conda.svg", miniconda: "icons/miniconda.webp", llamaindex: "icons/llamaindex.svg",
  // Không có logo riêng: tự vẽ.
  assembly: "icons/assembly.svg", pascal: "icons/pascal.svg", vps: "icons/vps.svg", ssh: "icons/ssh.svg", ripgrep: "icons/ripgrep.svg", apt: "icons/apt.svg", winget: "icons/winget.svg"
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
