// Portfolio content. Live products first, then the toolkit, then earlier prototypes.
const groups = [
  {
    id: "products",
    eyebrow: "01 / LIVE",
    en: "Live products",
    jp: "公開中のプロダクト",
    intro: {
      en: "Running on Cloudflare Workers, deployed from GitHub on every push, free tier only. Each one has Google sign-in restricted to a single address, except Relay which is public.",
      jp: "Cloudflare Workers 上で稼働し、GitHub への push で自動デプロイされます（無料枠のみ）。Relay 以外は Google ログインで特定の1アカウントに制限しています。"
    },
    items: [
      {name: "DocuExtract AI", en: "Pull invoice fields out of digital text, reconcile the totals, and keep every saved document behind your own login.", jp: "デジタルテキストから請求書の項目を抽出し、合計を照合。保存した文書は自分のログインでのみ参照できます。", note: "Digital text only. Scanned images are not read.", noteJp: "デジタルテキストのみ対応。スキャン画像は読み取りません。", url: "https://docuextract-ai.pbalachandra002.workers.dev", repo: "DocuExtract-AI"},
      {name: "FraudScape Risk Engine", en: "Score a transaction batch against three explainable rules and review the flagged accounts as cases.", jp: "3つの説明可能なルールで取引バッチを採点し、検出されたアカウントをケースとして確認。", note: "Deterministic rules, no model. Synthetic data.", noteJp: "決定的なルールのみ。モデルは不使用。合成データ。", url: "https://fraudscape-risk-engine.pbalachandra002.workers.dev", repo: "FraudScape-Risk-Engine"},
      {name: "LocalMind Enterprise RAG", en: "Ask your own documents a question and get the exact passages back with the terms that matched.", jp: "自分の文書に質問し、一致した語とともに該当箇所をそのまま取得。", note: "Exact passage retrieval. No model writes the answer.", noteJp: "抜粋の検索のみ。モデルによる回答生成は行いません。", url: "https://localmind-enterprise-rag.pbalachandra002.workers.dev", repo: "LocalMind-Enterprise-RAG"},
      {name: "Relay · LangGraph workbench", en: "Route a task queue through a LangGraph state machine and inspect every plan, worker and review step.", jp: "タスクキューを LangGraph の状態機械に通し、計画・実行・レビューの各段階を確認。", note: "Public demo. Private runs need an API key.", noteJp: "公開デモ。非公開実行には API キーが必要。", url: "https://relay-langgraph-orchestrator.pbalachandra002.workers.dev", repo: "multi-agent-langgraph-orchest-rator"},
      {name: "Data Analyst · Text to SQL", en: "Ask a sales question, see the parameterized SQL it produces and the value that query returns.", jp: "売上の質問を入力すると、生成されたパラメータ化 SQL とその結果を表示。", note: "Deterministic translator, no language model. Two question shapes only.", noteJp: "決定的な変換のみで言語モデルは不使用。対応する質問は2種類。", url: "https://ai-data-analyst-text-to-sql.pbalachandra002.workers.dev", repo: "ai-data-analyst-text-to-sql"},
      {name: "ChurnGuard MLOps", en: "A logistic regression trained in CI on the real UCI Bank Marketing data, with drift measured against the training baseline.", jp: "実際の UCI Bank Marketing データで CI 上で学習したロジスティック回帰と、学習時分布に対するドリフト監視。", note: "Holdout AUC 0.92. No GPU training, no automated retraining.", noteJp: "ホールドアウト AUC 0.92。GPU 学習や自動再学習はなし。", url: "https://churnguard-mlops.pbalachandra002.workers.dev", repo: "ChurnGuard-MLOps"}
    ]
  },
  {
    id: "toolkit",
    eyebrow: "02 / TOOLKIT",
    en: "Demo toolkit",
    jp: "デモツールキット",
    intro: {
      en: "Eight smaller engines in one Worker with a shared shell. Each page states what it does and what it cannot do.",
      jp: "8つの小さなエンジンを1つの Worker にまとめ、共通の画面で公開しています。各ページにできること・できないことを明記しています。"
    },
    items: [
      {name: "Balu's demo toolkit", en: "Traffic routing, message review, DAB power curve, GPU scheduling, audit hash chains, graph retrieval, usage pricing and PC Doctor's report logic.", jp: "経路探索、メッセージ照合、DAB 電力曲線、GPU スケジューリング、監査ハッシュチェーン、グラフ検索、利用料金計算、PC Doctor の判定ロジック。", note: "Public, no sign-in. Every engine has tests, five with parity against the original Python.", noteJp: "公開・ログイン不要。全エンジンにテストがあり、5つは元の Python と一致することを検証済み。", url: "https://bala-demo-toolkit.pbalachandra002.workers.dev", repo: "bala-demo-toolkit"}
    ]
  },
  {
    id: "prototypes",
    eyebrow: "03 / PROTOTYPES",
    en: "Earlier prototypes",
    jp: "以前のプロトタイプ",
    intro: {
      en: "Kept for the record. The ones that became products are listed above; what remains here are the local tools and the engineering exercises.",
      jp: "記録として残しているものです。プロダクト化したものは上に掲載し、ここにはローカルツールと工学系の演習を残しています。"
    },
    items: [
      {name: "PC Doctor", en: "Reads CPU, RAM and disk usage once, with consent, and prints a plain-language report. Downloadable and installable.", jp: "同意のうえで CPU・メモリ・ディスク使用率を1回読み取り、平易な言葉で報告します。ダウンロードして実行できます。", note: "Python 3.10+ and psutil. A snapshot, not monitoring.", noteJp: "Python 3.10 以上と psutil が必要。監視ではなく単発の計測。", url: "https://pcdoctor.pbalachandra002.workers.dev", repo: "PCDoctor-AI-Diagnostics"}
    ]
  }
];

let ja = false;
const labels = [...document.querySelectorAll("[data-ja]")];
labels.forEach(element => { element.dataset.en = element.textContent; });

function render() {
  document.documentElement.lang = ja ? "ja" : "en";
  labels.forEach(element => { element.textContent = ja ? element.dataset.ja : element.dataset.en; });
  document.querySelector("#lang").textContent = ja ? "English" : "日本語";
  const root = document.querySelector("#cards");
  root.replaceChildren();
  for (const group of groups) {
    const section = document.createElement("section");
    section.className = "group";
    const eyebrow = document.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = group.eyebrow;
    const heading = document.createElement("h3");
    heading.className = "group-title";
    heading.textContent = ja ? group.jp : group.en;
    const intro = document.createElement("p");
    intro.className = "group-intro";
    intro.textContent = ja ? group.intro.jp : group.intro.en;
    section.append(eyebrow, heading, intro);
    const grid = document.createElement("div");
    grid.className = "cards";
    for (const item of group.items) {
      const card = document.createElement("article");
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = group.id === "products" ? (ja ? "公開中" : "LIVE") : group.id === "toolkit" ? (ja ? "ツールキット" : "TOOLKIT") : (ja ? "ローカル" : "LOCAL");
      const title = document.createElement("h4");
      title.textContent = item.name;
      const body = document.createElement("p");
      body.textContent = ja ? item.jp : item.en;
      const note = document.createElement("p");
      note.className = "note";
      note.textContent = ja ? item.noteJp : item.note;
      const live = document.createElement("a");
      live.href = item.url;
      live.textContent = group.id === "prototypes" ? (ja ? "ダウンロード ↗" : "Download ↗") : (ja ? "開く ↗" : "Open ↗");
      card.append(tag, title, body, note, live);
      if (item.repo) {
        const repo = document.createElement("a");
        repo.href = `https://github.com/PBALACHANDRA123/${item.repo}`;
        repo.textContent = ja ? "コード ↗" : "Code ↗";
        card.append(repo);
      }
      grid.append(card);
    }
    section.append(grid);
    root.append(section);
  }
}

document.querySelector("#lang").addEventListener("click", () => { ja = !ja; render(); });
const theme = document.querySelector("#theme");
theme.addEventListener("click", () => { document.documentElement.classList.toggle("dark"); });
document.querySelector("#print").addEventListener("click", () => window.print());
render();
