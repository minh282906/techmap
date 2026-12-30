// Phần "đường sắt": chữ cái, màu tuyến và tên katakana của từng ga.
// Màu lấy đúng mã màu của tuyến tàu thật ở Nhật, theo trang của từng tuyến trên Wikipedia tiếng Nhật.
// mã khâu: [chữ cái, màu, tên tuyến thật, hãng]
const LINES = {
  "thiet-ke": ["T", "#00b1dd", "東西線", "Tōzai, Sendai Subway"],
  "ngon-ngu": ["N", "#a9cc51", "長堀鶴見緑地線", "Nagahori Tsurumi-ryokuchi, Osaka Metro"],
  "terminal": ["S", "#f387b7", "白新線", "Hakushin, JR East"],
  "editor": ["E", "#dc208f", "美祢線", "Mine, JR West"],
  "ai-code": ["V", "#3366ff", "北勢線", "Hokusei, Sangi Railway"],
  "giao-dien-web": ["F", "#aa731c", "奈良線", "Nara, JR West"],
  "app": ["A", "#e25885", "土讃線", "Dosan, JR Shikoku"],
  "game": ["G", "#ffa500", "東西線", "Tōzai, Sapporo Subway"],
  "backend": ["B", "#0077cc", "箱崎線", "Hakozaki, Fukuoka Subway"],
  "database": ["D", "#c1a470", "有楽町線", "Yūrakuchō, Tokyo Metro"],
  "ai": ["L", "#5a9934", "草津線", "Kusatsu, JR West"],
  "kiem-thu": ["Q", "#63d2d3", "宇野線", "Uno, JR West"],
  "dong-goi": ["C", "#00ae8e", "西神・山手線", "Seishin-Yamate, Kobe Subway"],
  "ha-tang": ["H", "#b5b5ac", "日比谷線", "Hibiya, Tokyo Metro"],
  "he-dieu-hanh": ["O", "#878ddc", "嵯峨野線", "Sagano, JR West"],
  "cong-vao": ["W", "#ffd400", "中央・総武線", "Chūō-Sōbu, JR East"],
  "phat-hanh": ["P", "#e86c4c", "山口線", "Yamaguchi, JR West"],
  "theo-doi": ["M", "#e5171f", "御堂筋線", "Midōsuji, Osaka Metro"]
};

const KANA = {
  "claude-api": "クロード・エーピーアイ", "openai-api": "オープンエーアイ・エーピーアイ", "gemini-api": "ジェミニ・エーピーアイ",
  notepadpp: "ノートパッドプラスプラス", nano: "ナノ", devcpp: "デブシープラスプラス", codeblocks: "コードブロックス", jupyter: "ジュピター",
  numpy: "ナンパイ", pandas: "パンダス", keras: "ケラス", jax: "ジャックス", huggingface: "ハギングフェイス", cuda: "クーダ", cudnn: "クーディーエヌエヌ", tensorrt: "テンソルアールティー",
  c: "シー", ruby: "ルビー", lua: "ルア", r: "アール", julia: "ジュリア", scala: "スカラ", elixir: "エリクサー", haskell: "ハスケル", zig: "ジグ", solidity: "ソリディティ", markdown: "マークダウン", latex: "ラテフ", opentelemetry: "オープンテレメトリー", helm: "ヘルム", prettier: "プリティア", eslint: "イーエスリント", pytest: "パイテスト", onnx: "オニキス", langchain: "ラングチェーン", aistudio: "グーグル・エーアイスタジオ", expo: "エクスポ", shadcn: "シャドシーエヌ・ユーアイ", mariadb: "マリアディービー", clickhouse: "クリックハウス", neo4j: "ネオフォージェイ", yarn: "ヤーン", vscodium: "ブイエスコーディウム", vim: "ヴィム", emacs: "イーマックス", eclipse: "イクリプス", sass: "サス", bootstrap: "ブートストラップ", mui: "エムユーアイ", solidjs: "ソリッド", alpinejs: "アルパイン", htmx: "エイチティーエムエックス", jquery: "ジェイクエリー", redux: "リダックス", nuxt: "ナクスト", remix: "リミックス", threejs: "スリージェイエス", d3: "ディースリー", wordpress: "ワードプレス", webflow: "ウェブフロー", qt: "キュート", bevy: "ベヴィ", gamemaker: "ゲームメーカー", roblox: "ロブロックススタジオ", nodejs: "ノードジェイエス", deno: "ディーノ", bun: "バン", flask: "フラスク", rails: "レイルズ", symfony: "シンフォニー", actix: "アクティックス", ktor: "ケイター", graphql: "グラフキューエル", prisma: "プリズマ", hibernate: "ハイバネート", kafka: "カフカ", rabbitmq: "ラビットエムキュー", cassandra: "カサンドラ", dynamodb: "ダイナモディービー", elasticsearch: "エラスティックサーチ", gitlab: "ギットラボ", bitbucket: "ビットバケット", gitbucket: "ギットバケット", terraform: "テラフォーム", ansible: "アンシブル", netlify: "ネットリファイ", heroku: "ヘロク", appwrite: "アップライト", debian: "デビアン", redhat: "レッドハット", arch: "アーチリナックス", nixos: "ニックスオーエス", kali: "カーリーリナックス", vite: "ヴィート", webpack: "ウェブパック", rollup: "ロールアップ", gradle: "グレイドル", maven: "メイヴン", cmake: "シーメイク", jest: "ジェスト", vitest: "ヴィテスト", cypress: "サイプレス", selenium: "セレニウム", postman: "ポストマン", playwright: "プレイライト", pytorch: "パイトーチ", tensorflow: "テンソルフロー", sklearn: "サイキットラーン", opencv: "オープンシーブイ", anaconda: "アナコンダ", "claude-desktop": "クロードデスクトップ", chatgpt: "チャットジーピーティー", gemini: "ジェミニ", devin: "デヴィン", epic: "エピックゲームズ", prometheus: "プロメテウス", grafana: "グラファナ",
  vscode: "ブイエスコード", rscode: "アールエスコード", zed: "ゼッド", sublime: "サブライムテキスト", neovim: "ネオビム", lazyvim: "レイジービム", jetbrains: "ジェットブレインズ", "visual-studio": "ビジュアルスタジオ", xcode: "エックスコード", "android-studio": "アンドロイドスタジオ", "claude-code": "クロードコード", codex: "コーデックス", antigravity: "アンチグラビティ・アイディーイー", "antigravity-app": "アンチグラビティ・アプリ", agy: "アンチグラビティ・シーエルアイ", grok: "グロックビルド", muse: "ミューズコード", ollama: "オラマ", lmstudio: "エルエムスタジオ", llamacpp: "ラマシーピーピー", vllm: "ブイエルエルエム", deepseek: "ディープシーク", qwen: "クウェン", gemma: "ジェマ", cursor: "カーソル", opencode: "オープンコード", copilot: "ギットハブコパイロット", podman: "ポッドマン", kiri: "キリ", orbstack: "オーブスタック",
  bash: "バッシュ", zsh: "ズィーシェル", pwsh: "パワーシェル", curl: "カール", jq: "ジェイキュー", ssh: "エスエスエイチ", ripgrep: "リップグレップ", tmux: "ティーマックス", pip: "ピップ", uv: "ユーブイ", npm: "エヌピーエム", pnpm: "ピーエヌピーエム", apt: "エーピーティー", homebrew: "ホームブルー", winget: "ウィンゲット",
  figma: "フィグマ", penpot: "ペンポット", blender: "ブレンダー",
  python: "パイソン", javascript: "ジャバスクリプト", typescript: "タイプスクリプト", php: "ピーエイチピー",
  go: "ゴー", rust: "ラスト", java: "ジャバ", csharp: "シーシャープ", cpp: "シープラスプラス",
  swift: "スウィフト", kotlin: "コトリン", dart: "ダート",
  html: "エイチティーエムエル", css: "シーエスエス", tailwind: "テイルウィンド", react: "リアクト", vue: "ビュー",
  angular: "アンギュラー", svelte: "スベルト", nextjs: "ネクストジェイエス", astro: "アストロ",
  flutter: "フラッター", "react-native": "リアクトネイティブ", swiftui: "スウィフトユーアイ", "jetpack-compose": "ジェットパックコンポーズ",
  electron: "エレクトロン", tauri: "タウリ",
  unity: "ユニティ", unreal: "アンリアルエンジン", godot: "ゴドー", phaser: "フェイザー",
  django: "ジャンゴ", fastapi: "ファストエーピーアイ", express: "エクスプレス", nestjs: "ネストジェイエス",
  "spring-boot": "スプリングブート", aspnet: "エーエスピードットネット", laravel: "ララベル", gin: "ジン",
  postgresql: "ポストグレスキューエル", mysql: "マイエスキューエル", "sql-server": "エスキューエルサーバー", sqlite: "エスキューライト",
  mongodb: "モンゴディービー", redis: "レディス",
  git: "ギット", github: "ギットハブ", docker: "ドッカー", kubernetes: "クバネティス",
  "github-actions": "ギットハブアクションズ", jenkins: "ジェンキンス",
  "github-pages": "ギットハブページズ", vercel: "バーセル", cloudflare: "クラウドフレア", supabase: "スーパベース",
  firebase: "ファイアベース", vps: "ブイピーエス", aws: "エーダブリューエス", gcp: "グーグルクラウド", azure: "アジュール",
  linux: "リナックス", windows: "ウィンドウズ", macos: "マックオーエス", android: "アンドロイド", ios: "アイオーエス",
  nginx: "エンジンエックス", caddy: "キャディ", apache: "アパッチ", traefik: "トラフィック", haproxy: "エイチエープロキシ", envoy: "エンボイ", pingora: "ピンゴラ",
  "google-play": "グーグルプレイ", "app-store": "アップストア", steam: "スチーム", itch: "イッチアイオー",
  chrome: "クローム", safari: "サファリ", firefox: "ファイアフォックス",
  sentry: "セントリー", "uptime-kuma": "アップタイムクマ", "google-analytics": "グーグルアナリティクス"
};
