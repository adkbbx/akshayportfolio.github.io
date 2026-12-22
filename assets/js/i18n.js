/* =============================================================
   Akshay Portfolio — i18n (EN / JA) Language Switcher
   Self-contained IIFE. Reads/writes data-i18n attributes.
   Exposes window.__i18n for chat.js to read strings at runtime.
   ============================================================= */
(function () {
  'use strict';

  // ── Translations ───────────────────────────────────────────────
  const translations = {
    en: {
      // Nav
      'nav.projects': 'Work',
      'nav.resume':   'Experience',
      'nav.contact':  'Contact',

      // About
      'about.bio1':           'I trained as an electrical engineer in India. For the past five years I have built production AI for companies in Japan: fraud detection at Rakuten, computer vision on edge devices, and assistants that field engineers use on the job.',
      'about.bio2-html':      'Lately I build agents: research agents that must cite their sources, and voice agents that run on local open-weight models. I work in English and Japanese, and hold the <strong>JLPT N2</strong>.',

      // Projects
      'projects.heading': 'Selected work',

      'proj1.title':    'Anomaly detection',
      'proj1.desc':     'A vision system that watches temperature and humidity controllers at a leading semiconductor manufacturer and flags the odd one out, so maintenance happens before the line stops.',
      'proj2.title':    'Conveyor Belt RUL Prediction',
      'proj2.desc':     'Built predictive maintenance models for conveyor belt remaining useful life (RUL) prediction. Also detected refrigerant leaks and classified equipment health using sensor data and the KNIME analytics platform.',
      'proj4.title':    'LLM Based Text to SQL App',
      'proj4.desc':     "Empowers anyone to extract insights from databases by translating natural language questions into accurate SQL queries, including complex conditions and nesting. Powered by Google AI's Gemini LLM.",
      'proj5.title':    'Number plate recognition',
      'proj5.desc-html':'I narrowed the detection scope, reworked the network and compiled it for fast inference. Accuracy rose too, from 96% to <strong>99.5%</strong>.',
      'proj6.title':    'Darts scoring',
      'proj6.desc':     'Finds exactly where a dart landed and scores it automatically. YOLOv8, exported to ONNX to run on small edge devices.',
      'proj7.title':    'Measuring farm animals',
      'proj7.desc':     'Segments the animal in a photo, then runs PCA on the mask to estimate its length. Everything happens in the browser with TensorFlow.js, so there is no server.',
      'proj8.title':    'Recommendation System',
      'proj8.desc':     'Book and Movie recommendation systems using collaborative filtering, popularity-based, and content-based algorithms.',
      'proj9.title':    'ArtPark Robotics Competition',
      'proj9.desc-html':'Hardware stack for a Janitor Robot at the IISc-hosted ArtPark competition. Qualified in the proposal round, placing in the <strong>top 29 teams</strong> in India.',

      // Resume
      'resume.heading':  'Experience',
      'resume.cert-col': 'Certifications',

      'work1.role':  'Senior Data Scientist',
      'work1.date':  'Feb 2026 – Present',
      'work1.org':   'Rakuten',
      'work2.role':  'Senior Data Scientist',
      'work2.date':  'Jan 2025 – Feb 2026',
      'work2.org':   'Quest Global',
      'work2.li1':   'Built an LLM assistant inside Power BI on Azure OpenAI, grounded in the dashboard data engineers had filtered.',
      'work2.li2':   'Deployed computer vision that detects anomalies in temperature and humidity controllers.',
      'work2.li3':   'Built predictive maintenance models that estimate the remaining life of conveyor belts.',
      'work2.li4':   'Made a Flask app for etching-rate recipes, plus Power BI dashboards, KNIME workflows and Selenium automation.',
      'work3.role':  'Machine Learning Engineer',
      'work3.date':  'Oct 2022 – Dec 2024',
      'work3.org':   'SOHGA Co., Ltd',
      'work3.li1':   'Built in-browser ML apps using TensorFlow.js (classification model builder, farm animal segmentation).',
      'work3.li2':   'Developed Darts keypoint detection system optimized for edge devices via ONNX.',
      'work3.li3':   'Enhanced ANPR model accuracy from 96% to 99.5% and latency from 250ms to 5.6ms.',
      'work4.role':  'Research Intern: 3D Keypoint Detection',
      'work4.date':  'Nov 2021 – Oct 2022',
      'work4.org':   'SOHGA Co., Ltd',
      'work4.desc':  'Researched 3D keypoint detection using monocular cameras.',
      'work5.role':  'CTO',
      'work5.date':  'Jul 2023 – Sep 2023',
      'work5.org':   'Ferocite',
      'work5.li1':   'Led tech stack decisions, developer hiring, and product roadmap at an early-stage startup.',
      'work5.li2':   'Contributed to client negotiations and closing deals in the first fiscal quarter.',
      'work6.role':  'Data Annotation & Quality Control Intern',
      'work6.date':  'Feb 2022 – Apr 2022',
      'work6.org':   'Wobot.ai',
      'work6.li1':   'Labeled 2000+ camera feed images daily for computer vision model training.',
      'work6.li2':   'Promoted to QC in 2 months for reaching benchmark annotation accuracy.',

      'edu1.role':   'B.Tech in Electrical & Electronics Engineering',
      'edu1.date':   '2018 – 2022',
      'edu1.badge':  'GPA 9.24 / 10',
      'edu1.org':    'REVA University, Bangalore, India',
      'cert1.role':  'Japanese Language Proficiency (JLPT N2)',
      'cert1.org':   'Japan Foundation',
      'cert2.role':  'AI Coder: Vibe Coder to Agentic Engineer',
      'cert2.date':  'Mar 2026',
      'cert2.org':   'Udemy',
      'cert3.role':  'Agent Skills with Anthropic',
      'cert3.date':  'Feb 2026',
      'cert3.org':   'DeepLearning.AI',
      'cert4.role':  'Claude Code: A Highly Agentic Coding Assistant',
      'cert4.date':  'Feb 2026',
      'cert4.org':   'DeepLearning.AI',
      'cert5.role':  'MLOps with Databricks',
      'cert5.date':  'Jan 2026',
      'cert5.org':   'LinkedIn Learning',
      'cert6.role':  'Build REST APIs with FastAPI',
      'cert6.date':  'Jan 2026',
      'cert6.org':   'LinkedIn Learning',
      'cert7.role':  'PySpark Essential Training',
      'cert7.date':  'Jan 2026',
      'cert7.org':   'LinkedIn Learning',

      // Contact
      'contact.heading':        'Get in touch',
      'contact.subtext':        'I am in Tokyo and open to new roles, collaborations and odd ideas. Write in English or Japanese.',

      // Footer
      'footer.views': 'views',

      // Chat
      'chat.toggle-label':    'Ask my AI about me',
      'chat.header-name':     "Akshay's AI",
      'chat.greeting':        "Hi! I'm Akshay's AI assistant. Ask me anything about his background, projects, skills, or how to get in touch.",
      'chat.placeholder':     'Ask about Akshay…',
      'chat.suggestion1':     'What projects has Akshay built?',
      'chat.suggestion2':     'What are his skills?',
      'chat.suggestion3':     'How can I contact him?',
      'chat.error-ratelimit': "You've sent a lot of messages! Please wait a minute before trying again.",
      'chat.error-offline':   "It looks like you're offline. Please check your connection and try again.",
      'chat.error-generic':   "Sorry, I'm having trouble connecting right now. Please try again in a moment, or reach out directly via the contact links below.",

      // Redesign
      'w1.title': 'Before I Call',
      'w1.desc': 'Rehearse a phone call before you make it. A voice agent plays the other side in Japanese or English, and helps without interrupting.',
      'w2.title': 'GTM Shortlist',
      'w2.desc': 'A research agent that must prove its claims. A second model checks every quote blind, and threw out 120 of 354.',
      'w3.title': 'Aoandon',
      'w3.desc': 'Meiji-era ghost stories, retold by Gemma 4 at five JLPT levels. Automated checks confirm no level contains a kanji above its grade.',
      'w4.title': 'NapQuest',
      'w4.desc': 'Give it a goal and it plays the game for you. It runs on a local open-weight model and picks only legal moves.',
      'w5.title': 'Ask the dashboard',
      'w5.desc': 'An Azure OpenAI assistant built into Power BI at a semiconductor manufacturer. It answers from the data an engineer has already filtered.',
      'work1.li1': 'Own identity fraud detection across Rakuten Ichiba and other services, from problem definition to model validation and business impact.',
      'work1.li2': 'Work with teams in India to build, validate and run the production pipeline.',
      'nav.menu': 'Menu',
      'nav.close': 'Close',
      'nav.ask': 'Ask AI',
      'theme.light': 'Light',
      'theme.dark': 'Dark',
      'w1.won': 'Overall Winner, DEV Hacktoberfest Weekend Challenge 2026',
      'site.heading': 'Built at work',
      'w5.fig': '10 min → seconds',
      'call.demo': 'Try it, with sound',
      'call.ring': 'Your building manager is calling.',
      'call.who': 'Tanaka, building manager',
      'call.you': 'You',
      'call.en1': 'This is Tanaka from the building management company. How can I help?',
      'call.en2': 'Water is leaking from my washing machine.',
      'call.take': 'Take the call',
      'call.say': 'Say your reply',
      'call.again': 'Start again',
      'more.older': 'Earlier projects',
      'resume.did': 'What I did',
      'hero.role': 'Machine learning engineer in Tokyo',
      'tools.heading': 'Tools',
      'tools.lang': 'Languages',
      'tools.agents': 'Agents and LLMs',
      'tools.ml': 'Machine learning',
      'tools.infra': 'Shipping',
      'work1.at': 'Tokyo, Japan',
      'work2.at': 'Kumamoto, Japan',
      'work3.at': 'Tokyo, Japan',
      'work4.at': 'Tokyo, Japan',
      'work5.at': 'Bengaluru, India',
      'work6.at': 'India',
    },

    ja: {
      // Nav
      'nav.projects': '制作',
      'nav.resume':   '経歴',
      'nav.contact':  '連絡先',

      // About
      'about.bio1':           'インドで電気工学を学び、この5年間は日本の企業で、本番環境で動くAIを作ってきました。楽天での不正検知、エッジデバイス上のコンピュータビジョン、そして現場のエンジニアが業務で使うアシスタントなどです。',
      'about.bio2-html':      '最近はエージェント開発に力を入れています。出典の提示を必須にしたリサーチエージェントや、ローカルのオープンウェイトモデルで動く音声エージェントなどです。英語と日本語で仕事をしており、<strong>JLPT N2</strong>を取得しています。',

      // Projects
      'projects.heading': '主な制作',

      'proj1.title':    '設備異常検知',
      'proj1.desc':     '大手半導体メーカーの温湿度コントローラを見守り、異常を知らせるビジョンシステム。ラインが止まる前にメンテナンスできます。',
      'proj2.title':    'コンベアベルト残存寿命予測',
      'proj2.desc':     'コンベアベルトの残存寿命（RUL）予測のための予知保全モデルを構築。センサーデータとKNIMEアナリティクスプラットフォームを活用し、冷媒漏れの検知および設備の健全性分類も実施。',
      'proj4.title':    'LLMによるText to SQLアプリ',
      'proj4.desc':     '自然言語の質問を正確なSQLクエリ（複雑な条件やネストを含む）に変換することで、誰でもデータベースからインサイトを抽出できるよう支援。Google AIのGemini LLMを活用。',
      'proj5.title':    'ナンバープレート認識',
      'proj5.desc-html':'検出範囲を絞り、ネットワークを見直し、高速推論向けにコンパイルしました。精度も96%から<strong>99.5%</strong>へ向上しました。',
      'proj6.title':    'ダーツ自動採点',
      'proj6.desc':     'ダーツの着弾点を正確に見つけ、自動で採点します。YOLOv8をONNXに変換し、小型のエッジデバイスで動作します。',
      'proj7.title':    '家畜の体長測定',
      'proj7.desc':     '写真から動物を切り出し、マスクにPCAを適用して体長を推定します。TensorFlow.jsによりすべてブラウザ内で処理するため、サーバーは不要です。',
      'proj8.title':    'レコメンデーションシステム',
      'proj8.desc':     '協調フィルタリング、人気度ベース、コンテンツベースのアルゴリズムを使った書籍・映画推薦システム。',
      'proj9.title':    'ArtParkロボティクスコンペティション',
      'proj9.desc-html':'IISc主催のArtParkコンペティション向けジャニターロボットのハードウェアスタックを担当。提案ラウンドを通過し、<strong>インド全国上位29チーム</strong>に選出。',

      // Resume
      'resume.heading':  '経歴',
      'resume.cert-col': '資格・認定',

      'work1.role':  'シニアデータサイエンティスト',
      'work1.date':  '2026年2月 – 現在',
      'work1.org':   '楽天',
      'work2.role':  'シニアデータサイエンティスト',
      'work2.date':  '2025年1月 – 2026年2月',
      'work2.org':   'Quest Global',
      'work2.li1':   'Power BI内にAzure OpenAIのLLMアシスタントを構築。エンジニアが絞り込んだデータに基づいて回答。',
      'work2.li2':   '温湿度コントローラの異常を検知するコンピュータビジョンを導入。',
      'work2.li3':   'コンベアベルトの残存寿命を推定する予知保全モデルを構築。',
      'work2.li4':   'エッチングレートのレシピ最適化Flaskアプリ、Power BIダッシュボード、KNIMEワークフロー、Selenium自動化を開発。',
      'work3.role':  '機械学習エンジニア',
      'work3.date':  '2022年10月 – 2024年12月',
      'work3.org':   'SOHGA株式会社',
      'work3.li1':   'TensorFlow.jsを使ったブラウザ内MLアプリを構築（分類モデルビルダー、農場動物セグメンテーション）。',
      'work3.li2':   'ONNXによりエッジデバイス向けに最適化されたダーツキーポイント検出システムを開発。',
      'work3.li3':   'ANPRモデルの精度を96%から99.5%に、レイテンシを250msから5.6msに改善。',
      'work4.role':  'リサーチインターン：3Dキーポイント検出',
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
      'work6.li1':   'コンピュータビジョンモデルのトレーニング用に、毎日2000枚以上のカメラ映像画像にラベリング。',
      'work6.li2':   'アノテーション精度のベンチマーク達成により、2ヶ月でQCに昇格。',

      'edu1.role':   'B.Tech（電気電子工学）',
      'edu1.date':   '2018年 – 2022年',
      'edu1.badge':  'GPA 9.24 / 10',
      'edu1.org':    'REVA大学、バンガロール、インド',
      'cert1.role':  '日本語能力試験（JLPT N2）',
      'cert1.org':   '日本国際教育支援協会',
      'cert2.role':  'AIコーダー：バイブコーディングからエージェントエンジニアへ',
      'cert2.date':  '2026年3月',
      'cert2.org':   'Udemy',
      'cert3.role':  'Anthropicによるエージェントスキル',
      'cert3.date':  '2026年2月',
      'cert3.org':   'DeepLearning.AI',
      'cert4.role':  'Claude Code：高度なエージェント型コーディングアシスタント',
      'cert4.date':  '2026年2月',
      'cert4.org':   'DeepLearning.AI',
      'cert5.role':  'DatabricksによるMLOps',
      'cert5.date':  '2026年1月',
      'cert5.org':   'LinkedIn Learning',
      'cert6.role':  'FastAPIでREST APIを構築する',
      'cert6.date':  '2026年1月',
      'cert6.org':   'LinkedIn Learning',
      'cert7.role':  'PySpark基礎トレーニング',
      'cert7.date':  '2026年1月',
      'cert7.org':   'LinkedIn Learning',

      // Contact
      'contact.heading':        'ご連絡ください',
      'contact.subtext':        '東京在住です。新しい仕事、コラボレーション、少し変わったアイデアも歓迎します。英語でも日本語でもどうぞ。',

      // Footer
      'footer.views': '閲覧数',

      // Chat
      'chat.toggle-label':    'AIに質問する',
      'chat.header-name':     'アクシャイのAI',
      'chat.greeting':        'こんにちは！アクシャイのAIアシスタントです。経歴・プロジェクト・スキル、または連絡先についてお気軽にどうぞ。',
      'chat.placeholder':     'アクシャイについて質問する…',
      'chat.suggestion1':     'どんなプロジェクトを作りましたか？',
      'chat.suggestion2':     'スキルを教えてください',
      'chat.suggestion3':     '連絡先を教えてください',
      'chat.error-ratelimit': 'メッセージを送りすぎました。少し待ってからもう一度お試しください。',
      'chat.error-offline':   'オフラインのようです。接続を確認してからもう一度お試しください。',
      'chat.error-generic':   '接続に問題が発生しています。しばらくしてから再度お試しいただくか、下の連絡先リンクから直接ご連絡ください。',

      // Redesign
      'w1.title': 'Before I Call',
      'w1.desc': '電話をかける前に練習できます。音声エージェントが日本語か英語で相手役を務め、通話をさえぎらずに手助けします。',
      'w2.title': 'GTM Shortlist',
      'w2.desc': '主張に必ず証拠を求めるリサーチエージェント。別のモデルが引用を一つずつ検証し、354件中120件を却下しました。',
      'w3.title': 'Aoandon',
      'w3.desc': '明治の怪談を、Gemma 4が5つのJLPTレベルで語り直します。どのレベルにも範囲外の漢字がないことを自動で検証しています。',
      'w4.title': 'NapQuest',
      'w4.desc': '目標を伝えると、代わりにゲームを進めてくれます。ローカルのオープンウェイトモデルで動き、ルール上可能な行動だけを選びます。',
      'w5.title': 'ダッシュボードに聞く',
      'w5.desc': '半導体メーカーのPower BIに組み込んだAzure OpenAIアシスタント。エンジニアが絞り込んだデータをもとに回答します。',
      'work1.li1': '楽天市場をはじめとするサービスのなりすまし不正検知を、課題設定からモデル検証、事業効果まで担当。',
      'work1.li2': 'インドのチームと連携し、本番パイプラインを開発・検証・運用。',
      'nav.menu': 'メニュー',
      'nav.close': '閉じる',
      'nav.ask': 'AIに質問',
      'theme.light': 'ライト',
      'theme.dark': 'ダーク',
      'w1.won': 'DEV Hacktoberfest Weekend Challenge 2026 総合優勝',
      'site.heading': '業務での開発',
      'w5.fig': '10分 → 数秒',
      'call.demo': '体験してみる（音が出ます）',
      'call.ring': '管理会社から電話です。',
      'call.who': '管理会社の田中さん',
      'call.you': 'あなた',
      'call.take': '電話に出る',
      'call.say': '返事をする',
      'call.again': 'もう一度',
      'more.older': '以前のプロジェクト',
      'resume.did': '担当業務',
      'hero.role': '東京の機械学習エンジニア',
      'tools.heading': 'ツール',
      'tools.lang': '言語',
      'tools.agents': 'エージェントとLLM',
      'tools.ml': '機械学習',
      'tools.infra': '開発・運用',
      'work1.at': '東京、日本',
      'work2.at': '熊本、日本',
      'work3.at': '東京、日本',
      'work4.at': '東京、日本',
      'work5.at': 'バンガロール、インド',
      'work6.at': 'インド',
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

  // Expose for chat.js to read strings at runtime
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

    // placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (tr[key] !== undefined) el.setAttribute('placeholder', tr[key]);
    });

    // Update lang toggle button text
    const btn = document.querySelector('.lang-toggle');
    if (btn) {
      btn.textContent = lang === 'ja' ? 'English' : '日本語';
      btn.setAttribute('aria-label', lang === 'ja' ? 'Switch to English' : '日本語に切り替える');
    }

    // Update window.__i18n so chat.js can read current strings
    window.__i18n = { t: (key) => tr[key] || translations['en'][key] || key };

    // Expose current lang for chat.js request body
    window.__currentLang = lang;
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
