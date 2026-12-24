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
      'nav.projects': "Work",
      'nav.contact': "Contact",

      // Projects
      'projects.heading': 'Side projects',

      'proj4.title':    'LLM Based Text to SQL App',
      'proj4.desc':     "Empowers anyone to extract insights from databases by translating natural language questions into accurate SQL queries, including complex conditions and nesting. Powered by Google AI's Gemini LLM.",
      'proj8.title':    'Recommendation System',
      'proj8.desc':     'Book and Movie recommendation systems using collaborative filtering, popularity-based, and content-based algorithms.',
      'proj9.title':    'ArtPark Robotics Competition',
      'proj9.desc-html':'Hardware stack for a Janitor Robot at the IISc-hosted ArtPark competition. Qualified in the proposal round, placing in the <strong>top 29 teams</strong> in India.',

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
      'cert1.role':  'Japanese Language Proficiency (JLPT N2)',
      'cert1.org': "Japan Foundation",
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
      'contact.heading': "Looking for someone who ships? Let’s talk.",
      'contact.subtext':        'I am in Tokyo and open to new roles, collaborations and odd ideas. Write in English or Japanese.',

      // Footer
      'footer.views': " views",

      // Chat
      'chat.header-name':     "Akshay's AI",
      'chat.greeting': "Hi! Ask me about Akshay’s work, projects or how to get in touch.",
      'chat.placeholder':     'Ask about Akshay…',
      'chat.error-ratelimit': "You've sent a lot of messages! Please wait a minute before trying again.",
      'chat.error-offline':   "It looks like you're offline. Please check your connection and try again.",
      'chat.error-generic': "I can’t answer that one live right now. Try one of the questions below, or email akshaydilip.official@gmail.com.",

      // Redesign
      'w1.title': 'Before I Call',
      'w1.desc': 'Rehearse a phone call before you make it. A voice agent plays the other side in Japanese or English, and helps without interrupting.',
      'w2.title': 'GTM Shortlist',
      'w2.desc': 'A research agent that must prove its claims. A second model checks every quote blind, and threw out 120 of 354.',
      'w3.title': 'Aoandon',
      'w3.desc': 'Meiji-era ghost stories, retold by Gemma 4 at five JLPT levels. Automated checks confirm no level contains a kanji above its grade.',
      'w4.title': 'NapQuest',
      'w4.desc': 'Give it a goal and it plays the game for you. It runs on a local open-weight model and picks only legal moves.',
      'nav.ask': "Ask AI",
      'w1.won': 'Overall Winner, DEV Hacktoberfest Weekend Challenge 2026',
      'call.demo': 'Try it, with sound',
      'call.ring': 'Your building manager is calling.',
      'call.who': 'Tanaka, building manager',
      'call.you': 'You',
      'call.en1': 'This is Tanaka from the building management company. How can I help?',
      'call.en2': 'Water is leaking from my washing machine.',
      'call.take': 'Take the call',
      'call.say': 'Say your reply',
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
      'how.gtm1': 'Models gather the evidence, but plain code makes the verdict. A claim never appears unless its exact sentence is on a page the agent fetched.',
      'how.gtm2': 'Over 17 live searches the checker threw out 120 of 354 quotes and changed 31 of 82 verdicts. It matched my own labels on 73% of 41 companies and never dropped one I wanted. It is still too generous with companies that are too big for the seller.',
      'how.call1': 'Replies stream through my own proxy as Gemma 4 writes them, so the voice starts on the first words. Help runs in a separate session, so asking for it never disturbs the call.',
      'how.call2': '87 automated tests, with every agent call traced in Sentry. The same app also runs free and offline with Whisper, Gemma and Kokoro.',
      'how.aoa1': 'Each level has its own kanji list, from 79 characters at N5 to 2,211 at N1, and every retelling is checked against it and against the original story.',
      'how.aoa2': 'No out-of-level kanji in any of the 53 scenes, at any level. Harder vocabulary rises with each level on average, though not in every single scene.',
      'how.nap1': 'The model only chooses between moves the game says are legal, and written rules decide what happens next. If the model fails, play pauses and hands control back.',
      'how.nap2': 'In a recorded replay with real model decisions it reached the top level in 40 actions. It plans toward a goal, but does not promise the best route.',
      'contact.cv': "Download my resume (PDF)",

      // Work panels
      'nav.side': "Projects",
      'about.h': "I trained as an electrical engineer in India and have built AI with companies in Japan for five years.",
      'earlier.heading': 'Earlier roles',
      'more.heading': 'More side projects',
      'edu.heading': 'Education',
      'cert.heading': 'Certifications',
      'lang.title': 'Languages',
      'lang.desc': 'English (native) and Japanese (business level, JLPT N2)',
      'rk.a': "Nearly 1,000 more genuine fraud cases found every day, with precision above 90%.",
      'rk.b': "I own it end to end: framing the problem, building features from location and behavior data, and validating the models.",
      'qg.desc': "An Azure OpenAI assistant inside Power BI at a leading semiconductor manufacturer. It answers from the data engineers have already filtered.",
      'qg.a': 'Computer vision that spots anomalies in temperature and humidity controllers before the line stops.',
      'qg.b': 'Models that predict how much life a conveyor belt has left, so it is replaced in time.',
      'qg.c': 'An etching-rate recipe app in Flask, executive Power BI dashboards, and KNIME and Selenium automation.',
      'sg.desc': "It used to take 250. I narrowed the detection scope, reworked the network and compiled it for fast inference. Accuracy rose too, from 96% to 99.5%.",
      'sg.a': "Darts scoring: finds where the dart landed and scores it, on small edge devices (YOLOv8, ONNX).",
      'sg.b': "Livestock measurement: estimates length from a photo, entirely in the browser (TensorFlow.js, PCA).",
      'rk.c': "I work with teams in India to build, validate and run it in production.",
      'footer.before': "",
      'call.brief': "Your washing machine is leaking. Explain it in Japanese.",
      'how.open': "Open it",
      'meta.title': "Akshay Dilip Kumar, Senior Data Scientist in Tokyo",
      'me.name': "Akshay Dilip Kumar",
      'hero.h': "I build AI people rely on",
      'hero.go': "Get in touch",
      'hero.see': "See my work",
      'rk.h': "We now catch 70% of identity fraud. It was 23%.",
      'rk.key': "Each card is one fraud case in a hundred. Orange means caught. Hover over or tap the crowd to see which to catch next.",
      'qg.h': "Factory engineers get answers in seconds, not 10 minutes.",
      'sg.h': "A license plate, read in 5.6 milliseconds.",
      'about.p': "I speak English natively and Japanese at business level (JLPT N2). Outside work I build AI agents and measure them honestly, limits included.",
      'ask.h': "Ask my AI about me",
      'ask.p': "It knows my work and answers in English or Japanese.",
      'ask.ph': "Type any question",
      'ask.go': "Ask",
      'chat.wait': "Thinking. This can take a few seconds.",
      'q.rakuten': "What does Akshay do at Rakuten?",
      'q.award': "Which project won an award?",
      'q.japanese': "Does Akshay speak Japanese?",
      'q.contact': "How do I get in touch?",
      'a.rakuten': "Akshay owns identity fraud detection at Rakuten, from framing the problem to running it in production with teams in India. The models now catch 70% of identity fraud, up from 23%, with precision above 90%.",
      'a.award': "Before I Call, a voice agent for rehearsing phone calls in Japanese or English. It was the Overall Winner of the DEV Hacktoberfest Weekend Challenge 2026. You can take a call from it on this page, under Projects.",
      'a.japanese': "Yes. Akshay works in Japanese at business level (JLPT N2), has worked with companies in Japan for five years, and speaks English natively.",
      'a.vision': "Yes. At SOHGA Akshay cut license plate reading from 250 ms to 5.6 ms while accuracy rose from 96% to 99.5%, and built darts scoring and livestock measurement. At Quest Global it was spotting faults in factory equipment.",
      'a.contact': "Email akshaydilip.official@gmail.com, or find Akshay on LinkedIn. English and Japanese are both fine.",
      'a.projects': "Four recent ones: Before I Call (a voice agent for rehearsing phone calls), GTM Shortlist (a research agent that must prove its claims), Aoandon (ghost stories retold at five Japanese levels) and NapQuest (an agent that plays a game for you).",
      'a.skills': "Fraud and anomaly detection, computer vision, and LLM and voice agents. Mostly in Python and SQL with PyTorch, TensorFlow, scikit-learn, ONNX and Azure OpenAI.",
      'tag.caught': "Caught",
      'tag.missed': "Next to catch",
      'tag.read': "横浜 500 さ 12-34, read in 5.6 ms",
      'c.agents': "AI Agents Fundamentals",
      'c.maths': "Mathematics for Machine Learning",
      'c.tf': "TensorFlow Developer",
      'c.az': "Azure AI Fundamentals",
      'c.pl': "PL-300 Power BI",
    },

    ja: {
      // Nav
      'nav.projects': "仕事",
      'nav.contact': "連絡先",

      // Projects
      'projects.heading': '個人プロジェクト',

      'proj4.title':    'LLMによるText to SQLアプリ',
      'proj4.desc':     '自然言語の質問を正確なSQLクエリ（複雑な条件やネストを含む）に変換することで、誰でもデータベースからインサイトを抽出できるよう支援。Google AIのGemini LLMを活用。',
      'proj8.title':    'レコメンデーションシステム',
      'proj8.desc':     '協調フィルタリング、人気度ベース、コンテンツベースのアルゴリズムを使った書籍・映画推薦システム。',
      'proj9.title':    'ArtParkロボティクスコンペティション',
      'proj9.desc-html':'IISc主催のArtParkコンペティション向け清掃ロボットのハードウェアスタックを担当。提案ラウンドを通過し、<strong>インド全国上位29チーム</strong>に選出。',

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
      'work6.li1': "コンピュータビジョンモデルのトレーニング用に、毎日2,000枚以上のカメラ映像画像にラベリング。",
      'work6.li2':   'アノテーション精度のベンチマーク達成により、2ヶ月でQCに昇格。',

      'edu1.role':   'B.Tech（電気電子工学）',
      'edu1.date':   '2018年 – 2022年',
      'edu1.badge':  'GPA 9.24 / 10',
      'edu1.org': "REVA大学、バンガロール、インド",
      'cert1.role':  '日本語能力試験（JLPT N2）',
      'cert1.org': "国際交流基金",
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
      'contact.heading': "一緒に形にする人をお探しなら、ぜひお話ししましょう。",
      'contact.subtext':        '東京在住です。新しい仕事、コラボレーション、少し変わったアイデアも歓迎します。英語でも日本語でもどうぞ。',

      // Footer
      'footer.views': "",

      // Chat
      'chat.header-name':     'アクシャイのAI',
      'chat.greeting': "こんにちは！アクシャイの仕事やプロジェクト、連絡先について聞いてください。",
      'chat.placeholder':     'アクシャイについて質問する…',
      'chat.error-ratelimit': 'メッセージを送りすぎました。少し待ってからもう一度お試しください。',
      'chat.error-offline':   'オフラインのようです。接続を確認してからもう一度お試しください。',
      'chat.error-generic': "今はその質問にお答えできません。下の質問を試すか、akshaydilip.official@gmail.com までご連絡ください。",

      // Redesign
      'w1.title': 'Before I Call',
      'w1.desc': '電話をかける前に練習できます。音声エージェントが日本語か英語で相手役を務め、通話をさえぎらずに手助けします。',
      'w2.title': 'GTM Shortlist',
      'w2.desc': '主張に必ず証拠を求めるリサーチエージェント。別のモデルが引用を一つずつ検証し、354件中120件を却下しました。',
      'w3.title': 'Aoandon',
      'w3.desc': '明治の怪談を、Gemma 4が5つのJLPTレベルで語り直します。どのレベルにも範囲外の漢字がないことを自動で検証しています。',
      'w4.title': 'NapQuest',
      'w4.desc': '目標を伝えると、代わりにゲームを進めてくれます。ローカルのオープンウェイトモデルで動き、ルール上可能な行動だけを選びます。',
      'nav.ask': "AIに質問",
      'w1.won': 'DEV Hacktoberfest Weekend Challenge 2026 総合優勝',
      'call.demo': '体験してみる（音が出ます）',
      'call.ring': '管理会社から電話です。',
      'call.who': '管理会社の田中さん',
      'call.you': 'あなた',
      'call.take': '電話に出る',
      'call.say': '返事をする',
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
      'how.gtm1': '証拠を集めるのはモデル、判定を下すのは通常のコード。エージェントが取得したページに原文がない主張は、決して表示しません。',
      'how.gtm2': '17回の実検索で、検証モデルは354件中120件の引用を却下し、82件中31件の判定を変えました。自分でラベル付けした41社では73%が一致し、必要な企業の見落としはゼロ。一方で、規模が大きすぎる企業への判定はまだ甘めです。',
      'how.call1': 'Gemma 4の返答を自作プロキシ経由で逐次配信し、最初の言葉から音声が始まります。ヘルプは別セッションで動くため、通話を妨げません。',
      'how.call2': '自動テスト87件、エージェントの動作はSentryで追跡。Whisper、Gemma、Kokoroを使い、無料のオフライン版としても動作します。',
      'how.aoa1': 'N5の79字からN1の2,211字まで、レベルごとに漢字リストを用意し、すべての文章をリストと原文の両方に照らして検証しています。',
      'how.aoa2': '53場面の全レベルで、範囲外の漢字はゼロ。語彙の難易度は平均ではレベルとともに上がりますが、すべての場面でそうなるわけではありません。',
      'how.nap1': 'モデルが選べるのは、ゲームが許可した行動だけ。結果は決められたルールが処理し、モデルが失敗すると一時停止して操作をプレイヤーに戻します。',
      'how.nap2': '実モデルによるリプレイ記録では、40手で最高レベルに到達。目標に向けて計画しますが、最短ルートを保証するものではありません。',
      'contact.cv': "履歴書（PDF・英語）",

      // Work panels
      'nav.side': "プロジェクト",
      'about.h': "インドで電気工学を学び、日本企業とともに5年間AIを開発してきました。",
      'earlier.heading': 'これまでの経歴',
      'more.heading': 'その他の個人プロジェクト',
      'edu.heading': '学歴',
      'cert.heading': '資格・認定',
      'lang.title': '言語',
      'lang.desc': '英語（ネイティブ）、日本語（ビジネスレベル、JLPT N2）',
      'rk.a': "検知できる本物の不正が1日あたり約1,000件増加。適合率は90%以上です。",
      'rk.b': "課題設定、位置情報や行動データからの特徴量設計、モデル検証まで一貫して担当しています。",
      'qg.desc': "大手半導体メーカーのPower BIに組み込んだAzure OpenAIアシスタント。エンジニアが絞り込んだデータをもとに回答します。",
      'qg.a': '温湿度コントローラの異常を、ラインが止まる前に見つけるコンピュータビジョン。',
      'qg.b': 'コンベアベルトの残存寿命を予測し、適切な時期の交換を支えるモデル。',
      'qg.c': 'Flaskによるエッチングレートのレシピ最適化アプリ、役員向けPower BIダッシュボード、KNIMEとSeleniumによる自動化。',
      'sg.desc': "以前は250ミリ秒。検出範囲を絞り、ネットワークを見直し、高速推論向けにコンパイルしました。精度も96%から99.5%へ向上しました。",
      'sg.a': "ダーツ自動採点：ダーツの刺さった位置を検出して採点。小型エッジデバイスで動作（YOLOv8、ONNX）。",
      'sg.b': "家畜の体長測定：写真から体長を推定。すべてブラウザ内で処理（TensorFlow.js、PCA）。",
      'rk.c': "インドのチームと連携し、本番環境での開発・検証・運用を行っています。",
      'footer.before': "閲覧数 ",
      'call.brief': "洗濯機から水が漏れています。日本語で伝えてみましょう。",
      'how.open': "開く",
      'meta.title': "アクシャイ・ディリップ・クマール｜東京のシニアデータサイエンティスト",
      'me.name': "アクシャイ・ディリップ・クマール",
      'hero.h': "現場で使われるAIをつくる",
      'hero.go': "連絡する",
      'hero.see': "仕事を見る",
      'rk.h': "なりすまし不正の検知率を、23%から70%へ。",
      'rk.key': "カード1枚が不正100件のうちの1件。オレンジが検知できたもの。カードに触れると、次に捕まえたいものが見えます。",
      'qg.h': "工場エンジニアの分析を、最大⁠10分から数秒へ。",
      'sg.h': "ナンバープレートを、5.6ミリ秒で読み取る。",
      'about.p': "英語はネイティブ、日本語はビジネスレベル（JLPT N2）です。業務の外ではAIエージェントを作り、限界も含めて正直に評価しています。",
      'ask.h': "AIに聞いてみる",
      'ask.p': "私の仕事について、日本語でも英語でも答えます。",
      'ask.ph': "質問を入力してください",
      'ask.go': "聞く",
      'chat.wait': "考えています。数秒かかることがあります。",
      'q.rakuten': "楽天ではどんな仕事をしていますか？",
      'q.award': "受賞したプロジェクトは？",
      'q.japanese': "日本語は話せますか？",
      'q.contact': "連絡先を教えてください",
      'a.rakuten': "楽天でなりすまし不正検知を、課題設定からインドのチームとの本番運用まで一貫して担当しています。検知率は23%から70%に向上し、適合率は90%以上です。",
      'a.award': "電話の練習ができる音声エージェント「Before I Call」です。DEV Hacktoberfest Weekend Challenge 2026で総合優勝しました。このページの「プロジェクト」で実際に電話を受けられます。",
      'a.japanese': "はい。日本語はビジネスレベル（JLPT N2）で、日本の企業と5年間仕事をしてきました。英語はネイティブです。",
      'a.vision': "はい。SOHGAではナンバープレート認識を250ミリ秒から5.6ミリ秒に短縮し、精度も96%から99.5%に向上させました。ダーツの自動採点や家畜の体長測定も開発し、Quest Globalでは工場設備の異常検知を担当しました。",
      'a.contact': "akshaydilip.official@gmail.com までメールをお送りください。LinkedInでも、日本語でも英語でも大丈夫です。",
      'a.projects': "最近の4つは、Before I Call（電話練習の音声エージェント）、GTM Shortlist（根拠を必ず示すリサーチエージェント）、Aoandon（5段階の日本語で読む怪談）、NapQuest（代わりにゲームを進めるエージェント）です。",
      'a.skills': "不正検知・異常検知、コンピュータビジョン、LLMや音声エージェントが専門です。主にPython、SQL、PyTorch、TensorFlow、scikit-learn、ONNX、Azure OpenAIを使っています。",
      'tag.caught': "検知済み",
      'tag.missed': "次の目標",
      'tag.read': "横浜 500 さ 12-34　5.6ミリ秒で読取",
      'c.agents': "AIエージェント基礎",
      'c.maths': "機械学習のための数学",
      'c.tf': "TensorFlow デベロッパー",
      'c.az': "Azure AI 基礎",
      'c.pl': "PL-300 Power BI データアナリスト",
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
