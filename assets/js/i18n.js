/* =============================================================
   Akshay Portfolio — i18n (EN / JA) Language Switcher
   Self-contained IIFE. Reads/writes data-i18n attributes.
   Exposes window.__i18n so the other scripts can read the text.
   ============================================================= */
(function () {
  'use strict';

  // ── Translations ───────────────────────────────────────────────
  const translations = {
    en: {
      // Nav
      'nav.projects': "Work",
      'nav.contact': "Contact",

      // Projects
      'projects.heading': 'Side projects',

      'work1.role':  'Senior Data Scientist',
      'work1.date':  'Feb 2026 – Present',
      'work1.org':   'Rakuten',
      'work2.role':  'Senior Data Scientist',
      'work2.date':  'Jan 2025 – Feb 2026',
      'work2.org': "Quest Global",
      'work3.role':  'Machine Learning Engineer',
      'work3.date':  'Oct 2022 – Dec 2024',
      'work3.org':   'SOHGA',
      'work4.role': "Research Intern, 3D keypoint detection",
      'work4.date':  'Nov 2021 – Oct 2022',
      'work4.org':   'SOHGA',
      'work4.desc':  'Researched 3D keypoint detection using monocular cameras.',
      'work5.role':  'CTO',
      'work5.date':  'Jul 2023 – Sep 2023',
      'work5.org':   'Ferocite',
      'work5.li1':   'Led tech stack decisions, developer hiring, and product roadmap at an early-stage startup.',
      'work5.li2':   'Contributed to client negotiations and closing deals in the first fiscal quarter.',
      'work6.role':  'Data Annotation & Quality Control Intern',
      'work6.date':  'Feb 2022 – Apr 2022',
      'work6.org':   'Wobot.ai',
      'work6.li1': "Labeled 2,000+ camera feed images daily for computer vision model training.",
      'work6.li2':   'Promoted to QC in 2 months for reaching benchmark annotation accuracy.',

      'edu1.role':   'B.Tech in Electrical & Electronics Engineering',
      'edu1.date':   '2018 – 2022',
      'edu1.badge':  'GPA 9.24 / 10',
      'edu1.org': "REVA University, Bengaluru, India",

      // Contact
      'contact.heading': "Hiring a data scientist? Let’s talk.",
      'contact.subtext':        'I am in Tokyo and open to new roles, collaborations and odd ideas. Write in English or Japanese.',

      // Redesign
      'w1.title': 'Before I Call',
      'w1.desc': 'Rehearse a phone call before you make it. A voice agent plays the other side in Japanese or English, and helps without interrupting.',
      'w2.title': 'GTM Shortlist',
      'w2.desc': "Finds the companies that need what you sell right now, and proves it in their own words.",
      'w3.title': 'Aoandon',
      'w3.desc': 'Meiji-era ghost stories, retold by Gemma 4 at five JLPT levels. Automated checks confirm no level contains a kanji above its grade.',
      'w4.title': 'NapQuest',
      'w4.desc': 'Give it a goal and it plays the game for you. It runs on a local open-weight model and picks only legal moves.',
      'w1.won': 'Overall Winner, DEV Hacktoberfest Weekend Challenge 2026',
      'call.demo': 'Try it, with sound',
      'call.ring': 'Your building manager is calling.',
      'call.who': 'Tanaka, building manager',
      'call.you': 'You',
      'call.en1': 'This is Tanaka from the building management company. How can I help?',
      'call.en2': 'Water is leaking from my washing machine.',
      'call.take': 'Take the call',
      'call.say': "Play a sample reply",
      'call.again': 'Start again',
      'hero.role': "Senior Data Scientist at Rakuten, Tokyo. Fraud detection, computer vision and AI agents.",
      'tools.heading': 'Tools',
      'tools.lang': 'Languages',
      'tools.agents': 'Agents and LLMs',
      'tools.ml': 'Machine learning',
      'tools.infra': 'Shipping',

      // How they were built
      'how.choice': 'The decision',
      'how.proof': 'The evidence',
      'how.code': 'Code',
      'how.video': 'Demo video',
      'how.call1': "Replies stream as Gemma 4 writes them, so the voice starts on the first words.",
      'how.call2': "87 automated tests. It also runs free and offline.",
      'how.aoa1': "Every retelling is checked against its level’s kanji list and the original story.",
      'how.aoa2': "No out-of-level kanji in any of the 53 scenes.",
      'how.nap1': "The model only picks from moves the game says are legal.",
      'how.nap2': "In a recorded run it reached the top level in 40 actions.",
      'contact.cv': "Download my resume (PDF)",

      // Work panels
      'nav.side': "Projects",
      'about.h': "I trained as an electrical engineer in India and have built AI with companies in Japan for five years.",
      'earlier.heading': 'Earlier roles',
      'edu.heading': 'Education',
      'cert.heading': 'Certifications',
      'lang.title': 'Languages',
      'lang.desc': 'English (native) and Japanese (business level, JLPT N2)',
      'rk.b': "I own it end to end: framing the problem, building features from location and behavior data, and validating the models.",
      'qg.desc': "An Azure OpenAI assistant inside Power BI at a leading semiconductor manufacturer. It answers from the data engineers have already filtered. Before, that took up to 10 minutes.",
      'qg.a': 'Computer vision that spots anomalies in temperature and humidity controllers before the line stops.',
      'qg.b': 'Models that predict how much life a conveyor belt has left, so it is replaced in time.',
      'qg.c': 'An etching-rate recipe app in Flask, executive Power BI dashboards, and KNIME and Selenium automation.',
      'sg.desc': "It used to take 250. I narrowed the detection scope, reworked the network and compiled it for fast inference. Accuracy rose too, from 96% to 99.5%.",
      'sg.a': "Darts scoring: finds where the dart landed and scores it, on small edge devices (YOLOv8, ONNX).",
      'sg.b': "Livestock measurement: estimates length from a photo, entirely in the browser (TensorFlow.js, PCA).",
      'rk.c': "I work with teams in India to build, validate and run it in production.",
      'call.brief': "Your washing machine is leaking. Explain it in Japanese.",
      'how.open': "Open it",
      'meta.title': "Akshay Dilip Kumar, Senior Data Scientist in Tokyo",
      'me.name': "Akshay Dilip Kumar",
      'hero.h': "I build AI people rely on",
      'hero.see': "See my work",
      'rk.h': "I more than doubled the identity fraud we catch.",
      'rk.key': "Most people are who they say they are. A few are not.",
      'rk.tip': " Hover over or tap the crowd to tell them apart.",
      'qg.h': "Factory analysis, cut from minutes to seconds.",
      'sg.h': "A license plate, read in 5.6 milliseconds.",
      'about.p': "I speak English natively and Japanese at business level (JLPT N2). Outside work I build AI agents and measure them honestly, limits included.",
      'tag.fraud': "Fraud",
      'tag.genuine': "Genuine",
      'tag.read': "横浜 500 さ 12-34, read in 5.6 ms",
      'c.agents': "AI Agents Fundamentals",
      'c.tf': "TensorFlow Developer",
      'c.az': "Azure AI Fundamentals",
      'c.pl': "PL-300 Power BI",
      'hero.cv': "Resume (PDF)",
      'cs.l1': "The problem",
      'cs.1': "AI research tools sound sure of things they cannot back up.",
      'cs.l2': "The decision",
      'cs.2': "One model finds quotes. A second checks each one without knowing the company. Plain code gives the verdict.",
      'cs.l3': "The result",
      'cs.3': "The second model threw out 120 of 354 quotes, which changed 31 of 82 verdicts.",
      'cs.l4': "The limit, and what is next",
      'cs.4': "It agreed with me on 30 of 41 companies. All 5 I would drop from its shortlist were too big. Holding back companies of unknown size would remove 3 of those, but also 2 of the 7 good ones, so next it will look the size up.",
      'l.main': "Main",
      'l.photo': "Portrait of Akshay",
      'l.cards': "A crowd of identity cards. A few turn orange: those are the fraud",
      'l.wafer': "A silicon wafer turning in the light",
      'l.plate': "A Japanese license plate with light trails racing past",
      'l.call': "Before I Call, ready to start a practice phone call",
      'l.gtm': "GTM Shortlist, asking for a company website",
      'l.aoa': "Aoandon’s tatami room at night, lit by a paper lantern and a hundred candles",
      'l.nap': "NapQuest, a small village game",
    },

    ja: {
      // Nav
      'nav.projects': "仕事",
      'nav.contact': "連絡先",

      // Projects
      'projects.heading': '個人プロジェクト',

      'work1.role':  'シニアデータサイエンティスト',
      'work1.date':  '2026年2月 – 現在',
      'work1.org':   '楽天',
      'work2.role':  'シニアデータサイエンティスト',
      'work2.date':  '2025年1月 – 2026年2月',
      'work2.org': "クエスト・グローバル",
      'work3.role':  '機械学習エンジニア',
      'work3.date':  '2022年10月 – 2024年12月',
      'work3.org':   'SOHGA株式会社',
      'work4.role': "リサーチインターン（3Dキーポイント検出）",
      'work4.date':  '2021年11月 – 2022年10月',
      'work4.org':   'SOHGA株式会社',
      'work4.desc':  '単眼カメラを使った3Dキーポイント検出を研究。',
      'work5.role':  'CTO',
      'work5.date':  '2023年7月 – 2023年9月',
      'work5.org':   'Ferocite',
      'work5.li1':   '初期スタートアップにおける技術スタックの選定、開発者採用、プロダクトロードマップを主導。',
      'work5.li2':   '第1四半期のクライアント交渉および成約に貢献。',
      'work6.role':  'データアノテーション & 品質管理インターン',
      'work6.date':  '2022年2月 – 2022年4月',
      'work6.org':   'Wobot.ai',
      'work6.li1': "コンピュータビジョンモデルの学習用に、カメラ映像から抽出した画像を毎日2,000枚以上ラベリング。",
      'work6.li2':   'アノテーション精度のベンチマーク達成により、2ヶ月でQCに昇格。',

      'edu1.role':   'B.Tech（電気電子工学）',
      'edu1.date':   '2018年 – 2022年',
      'edu1.badge':  'GPA 9.24 / 10',
      'edu1.org': "REVA大学、バンガロール、インド",

      // Contact
      'contact.heading': "データサイエンティストをお探しですか？ぜひお話ししましょう。",
      'contact.subtext':        '東京在住です。新しい仕事、コラボレーション、少し変わったアイデアも歓迎します。英語でも日本語でもどうぞ。',

      // Redesign
      'w1.title': 'Before I Call',
      'w1.desc': '電話をかける前に練習できます。音声エージェントが日本語か英語で相手役を務め、通話をさえぎらずに手助けします。',
      'w2.title': 'GTM Shortlist',
      'w2.desc': "今あなたの商品を必要としている企業を見つけ、その企業自身の言葉で根拠を示します。",
      'w3.title': 'Aoandon',
      'w3.desc': '明治の怪談を、Gemma 4が5つのJLPTレベルで語り直します。どのレベルにも範囲外の漢字がないことを自動で検証しています。',
      'w4.title': 'NapQuest',
      'w4.desc': '目標を伝えると、代わりにゲームを進めてくれます。ローカルのオープンウェイトモデルで動き、ルール上可能な行動だけを選びます。',
      'w1.won': 'DEV Hacktoberfest Weekend Challenge 2026 総合優勝',
      'call.demo': '体験してみる（音が出ます）',
      'call.ring': '管理会社から電話です。',
      'call.who': '管理会社の田中さん',
      'call.you': 'あなた',
      'call.take': '電話に出る',
      'call.say': "返答例を聞く",
      'call.again': 'もう一度',
      'hero.role': "楽天のシニアデータサイエンティスト。不正検知、コンピュータビジョン、AIエージェントを手がけています。",
      'tools.heading': 'ツール',
      'tools.lang': '言語',
      'tools.agents': 'エージェントとLLM',
      'tools.ml': '機械学習',
      'tools.infra': '開発・運用',

      // How they were built
      'how.choice': '設計判断',
      'how.proof': '評価結果',
      'how.code': 'コード',
      'how.video': 'デモ動画',
      'how.call1': "Gemma 4の返答を逐次配信し、最初の言葉から音声が始まります。",
      'how.call2': "自動テスト87件。無料のオフライン版でも動作します。",
      'how.aoa1': "すべての文章を、レベル別の漢字リストと原文に照らして検証しています。",
      'how.aoa2': "53場面すべてで、範囲外の漢字はゼロ。",
      'how.nap1': "モデルが選べるのは、ゲームが許可した行動だけです。",
      'how.nap2': "記録したプレイでは、40手で最高レベルに到達しました。",
      'contact.cv': "履歴書（PDF・英語）",

      // Work panels
      'nav.side': "プロジェクト",
      'about.h': "インドで電気工学を学び、日本企業とともに5年間AIを開発してきました。",
      'earlier.heading': 'これまでの経歴',
      'edu.heading': '学歴',
      'cert.heading': '資格・認定',
      'lang.title': '言語',
      'lang.desc': '英語（ネイティブ）、日本語（ビジネスレベル、JLPT N2）',
      'rk.b': "課題設定、位置情報や行動データからの特徴量設計、モデル検証まで一貫して担当しています。",
      'qg.desc': "大手半導体メーカーのPower BIに組み込んだAzure OpenAIアシスタント。エンジニアが絞り込んだデータをもとに回答します。",
      'qg.a': '温湿度コントローラの異常を、ラインが止まる前に見つけるコンピュータビジョン。',
      'qg.b': 'コンベアベルトの残存寿命を予測し、適切な時期の交換を支えるモデル。',
      'qg.c': 'Flaskによるエッチングレートのレシピ最適化アプリ、役員向けPower BIダッシュボード、KNIMEとSeleniumによる自動化。',
      'sg.desc': "以前は250ミリ秒。検出範囲を絞り、ネットワークを見直し、高速推論向けにコンパイルしました。精度も96%から99.5%へ向上しました。",
      'sg.a': "ダーツ自動採点：ダーツの刺さった位置を検出して採点。小型エッジデバイスで動作（YOLOv8、ONNX）。",
      'sg.b': "家畜の体長測定：写真から体長を推定。すべてブラウザ内で処理（TensorFlow.js、PCA）。",
      'rk.c': "インドのチームと連携し、本番環境での開発・検証・運用を行っています。",
      'call.brief': "洗濯機から水が漏れています。日本語で伝えてみましょう。",
      'how.open': "開く",
      'meta.title': "アクシャイ・ディリップ・クマール｜東京のシニアデータサイエンティスト",
      'me.name': "アクシャイ・ディリップ・クマール",
      'hero.h': "現場で使われるAIをつくる",
      'hero.see': "仕事を見る",
      'rk.h': "なりすまし不正の検知率を、⁠2倍以上に。",
      'rk.key': "ほとんどは本人。でも、中にはなりすましがいます。",
      'rk.tip': "カードに触れると見分けられます。",
      'qg.h': "工場エンジニアの分析を、最大⁠10分から数秒へ。",
      'sg.h': "ナンバープレートを、5.6ミリ秒で読み取る。",
      'about.p': "英語はネイティブ、日本語はビジネスレベル（JLPT N2）です。業務の外ではAIエージェントを作り、限界も含めて正直に評価しています。",
      'tag.fraud': "なりすまし",
      'tag.genuine': "本人",
      'tag.read': "横浜 500 さ 12-34　5.6ミリ秒で読取",
      'c.agents': "AIエージェント基礎",
      'c.tf': "TensorFlow デベロッパー",
      'c.az': "Azure AI 基礎",
      'c.pl': "PL-300 Power BI データアナリスト",
      'hero.cv': "履歴書（PDF）",
      'cs.l1': "課題",
      'cs.1': "AIリサーチツールは、裏付けのないことも自信たっぷりに答えてしまいます。",
      'cs.l2': "設計の判断",
      'cs.2': "1つ目のモデルが引用を集め、2つ目が企業名を伏せたまま1件ずつ検証。判定を下すのは通常のコードです。",
      'cs.l3': "結果",
      'cs.3': "2つ目のモデルは354件中120件の引用を却下し、82件中31件の判定が変わりました。",
      'cs.l4': "限界と次の一手",
      'cs.4': "41社中30社で私の判断と一致。候補に残った企業のうち、私なら外す5社はすべて規模が大きすぎました。規模不明の企業を保留にすれば3社は除けますが、有望な7社のうち2社も失います。そこで次は、規模そのものを調べさせます。",
      'l.main': "メイン",
      'l.photo': "アクシャイの写真",
      'l.cards': "並んだ身分証カード。オレンジに変わる数枚が、なりすまし",
      'l.wafer': "光の中で回るシリコンウェハー",
      'l.plate': "光の筋が流れる中の日本のナンバープレート",
      'l.call': "電話の練習を始める前のBefore I Callの画面",
      'l.gtm': "企業サイトのURLを入力するGTM Shortlistの画面",
      'l.aoa': "行灯と百本のろうそくに照らされた、Aoandonの夜の座敷",
      'l.nap': "小さな村が舞台のゲーム、NapQuest",
    }
  };

  // ── State ──────────────────────────────────────────────────────
  let currentLang = 'en';
  try { currentLang = localStorage.getItem('lang') || 'en'; } catch { /* storage blocked */ }

  // ── Translation helper ─────────────────────────────────────────
  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) ||
           (translations['en'][key]) || key;
  }

  // Expose so the other scripts can read the text
  window.__i18n = { t: () => {} }; // placeholder until applyLang runs

  // ── Apply translations ─────────────────────────────────────────
  function applyLang(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'ja' ? 'ja' : 'en');

    const tr = translations[lang];

    // textContent elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (tr[key] !== undefined) el.textContent = tr[key];
    });

    // innerHTML elements (contains HTML tags like <strong>)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (tr[key] !== undefined) el.innerHTML = tr[key];
    });

    // Descriptions for screen readers
    for (const [mark, name] of [['data-i18n-label', 'aria-label'], ['data-i18n-alt', 'alt']]) document.querySelectorAll('[' + mark + ']').forEach(el => {
      const key = el.getAttribute(mark);
      if (tr[key] !== undefined) el.setAttribute(name, tr[key]);
    });

    // Update lang toggle button text
    const btn = document.querySelector('.lang-toggle');
    if (btn) {
      btn.textContent = lang === 'ja' ? 'English' : '日本語';
      btn.setAttribute('aria-label', lang === 'ja' ? 'Switch to English' : '日本語に切り替える');
    }

    // Lets the other scripts read the current text
    window.__i18n = { t: (key) => tr[key] || translations['en'][key] || key };

    document.title = tr['meta.title'];
  }

  // ── Toggle button click ────────────────────────────────────────
  const langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const next = currentLang === 'en' ? 'ja' : 'en';
      applyLang(next);
      try { localStorage.setItem('lang', next); } catch { /* storage blocked */ }
    });
  }

  // ── Init ──────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyLang(currentLang));
  } else {
    applyLang(currentLang);
  }

})();
