// Phần "đường sắt": chữ cái, màu tuyến và tên katakana của từng ga.
// Màu mượn từ tuyến tàu thật ở Nhật, vài màu làm sáng hơn một chút để nổi trên nền tối.
// mã khâu: [chữ cái, màu, tên tuyến thật, hãng]
const LINES = {
  "thiet-ke": ["T", "#1fb1d6", "東西線", "Tōzai, Sendai Subway"],
  "ngon-ngu": ["N", "#a9cc51", "長堀鶴見緑地線", "Nagahori Tsurumi-ryokuchi, Osaka Metro"],
  "terminal": ["S", "#c86bd6", "名城線", "Meijō, Nagoya Subway"],
  "editor": ["E", "#d6148c", "大江戸線", "Ōedo, Toei"],
  "ai-code": ["V", "#4d60e6", "JRゆめ咲線", "JR Yumesaki, JR West"],
  "giao-dien-web": ["F", "#b8723f", "奈良線", "Nara, JR West"],
  "app": ["A", "#ee6ba9", "土讃線", "Dosan, JR Shikoku"],
  "game": ["G", "#ff9500", "東西線", "Tōzai, Sapporo Subway"],
  "backend": ["B", "#3d8fe0", "箱崎線", "Hakozaki, Fukuoka Subway"],
  "database": ["D", "#cdb07a", "有楽町線", "Yūrakuchō, Tokyo Metro"],
  "ai": ["L", "#6cbb5a", "都営新宿線", "Shinjuku, Toei"],
  "kiem-thu": ["Q", "#35c7b6", "可部線", "Kabe, JR West"],
  "dong-goi": ["C", "#00bb85", "西神・山手線", "Seishin-Yamate, Kobe Subway"],
  "ha-tang": ["H", "#b5b5ac", "日比谷線", "Hibiya, Tokyo Metro"],
  "he-dieu-hanh": ["O", "#9d86e0", "嵯峨野線", "Sagano, JR West"],
  "cong-vao": ["W", "#ffd400", "中央・総武線", "Chūō-Sōbu, JR East"],
  "phat-hanh": ["P", "#b8465c", "阪急電車", "Hankyū"],
  "theo-doi": ["M", "#f0383f", "御堂筋線", "Midōsuji, Osaka Metro"]
};

const KANA = {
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
