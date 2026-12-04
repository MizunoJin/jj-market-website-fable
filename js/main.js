/* ══════════════════════════════════════════════════════════════
   JJ Market — "the tea decides the mood."
   An ink-painted hero: a tea branch, drifting leaves, a steaming
   chawan — all drawn in code. Choosing a tea re-steeps the palette
   of the entire site. EN/JA switchable throughout.
   ══════════════════════════════════════════════════════════════ */
'use strict';

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
const DPR = Math.min(devicePixelRatio || 1, 2);

/* ════════════════ TEA DATA ════════════════ */

const TEAS = {
  matcha: {
    word: 'MATCHA', ghost: '抹', hanko: '抹茶', kanji: '抹茶', yomi: 'まっちゃ',
    metaK: '抹茶', metaEn: 'MATCHA',
    liquid: '92,128,56', foam: '158,186,106',
    leaves: ['92,128,56', '116,150,78', '74,108,46', '140,172,96'],
    en: { kicker: '抹茶 — SHADE-GROWN, STONE-MILLED', tag: 'The art of depth, one bowl at a time.' },
    ja: { kicker: '抹茶 — 覆い下栽培、石臼挽き', tag: '一碗ごとに、深みという芸術を。' }
  },
  hojicha: {
    word: 'HOJICHA', ghost: '焙', hanko: '焙茶', kanji: 'ほうじ茶', yomi: 'ほうじちゃ',
    metaK: '焙茶', metaEn: 'HOJICHA',
    liquid: '154,107,67', foam: '196,150,108',
    leaves: ['154,107,67', '176,131,89', '128,84,50', '193,152,110'],
    en: { kicker: '焙茶 — ROASTED OVER HIGH FIRE', tag: 'The art of warmth, one roast at a time.' },
    ja: { kicker: 'ほうじ茶 — 強火の焙煎', tag: '一煎ごとに、香ばしさという芸術を。' }
  },
  sencha: {
    word: 'SENCHA', ghost: '煎', hanko: '煎茶', kanji: '煎茶', yomi: 'せんちゃ',
    metaK: '煎茶', metaEn: 'SENCHA',
    liquid: '123,162,63', foam: '178,204,120',
    leaves: ['123,162,63', '145,182,85', '101,138,50', '167,199,110'],
    en: { kicker: '煎茶 — FIRST FLUSH, FRESH GRASS', tag: 'The art of freshness, one steeping at a time.' },
    ja: { kicker: '煎茶 — 新芽の瑞々しさ', tag: '一杯ごとに、爽やかさという芸術を。' }
  },
  gyokuro: {
    word: 'GYOKURO', ghost: '玉', hanko: '玉露', kanji: '玉露', yomi: 'ぎょくろ',
    metaK: '玉露', metaEn: 'GYOKURO',
    liquid: '47,93,70', foam: '96,140,114',
    leaves: ['47,93,70', '63,113,87', '35,75,55', '82,133,104'],
    en: { kicker: '玉露 — GROWN IN THE SHADE', tag: 'The art of patience, one shaded leaf at a time.' },
    ja: { kicker: '玉露 — 覆いの下で、ゆっくりと', tag: '一滴ごとに、旨みという芸術を。' }
  },
  genmaicha: {
    word: 'GENMAICHA', ghost: '玄', hanko: '玄米', kanji: '玄米茶', yomi: 'げんまいちゃ',
    metaK: '玄米', metaEn: 'GENMAICHA',
    liquid: '178,138,46', foam: '216,184,110',
    leaves: ['178,138,46', '200,164,84', '150,114,38', '218,190,118', '104,138,58'],
    en: { kicker: '玄米茶 — GREEN TEA & ROASTED RICE', tag: 'The art of comfort, one toasted grain at a time.' },
    ja: { kicker: '玄米茶 — 緑茶と炒り米', tag: '一口ごとに、安らぎという芸術を。' }
  },
  wakocha: {
    word: 'WAKOCHA', ghost: '紅', hanko: '紅茶', kanji: '和紅茶', yomi: 'わこうちゃ',
    metaK: '紅茶', metaEn: 'WAKOCHA',
    liquid: '168,75,50', foam: '205,130,96',
    leaves: ['168,75,50', '189,101,72', '140,57,38', '205,130,96'],
    en: { kicker: '和紅茶 — JAPANESE BLACK TEA', tag: 'The art of surprise, one amber cup at a time.' },
    ja: { kicker: '和紅茶 — 日本生まれの紅茶', tag: '一杯ごとに、意外性という芸術を。' }
  }
};
const TEA_KEYS = Object.keys(TEAS);

/* ════════════════ I18N ════════════════ */

const I18N = {
  en: {
    "brand.sub": "Japanese Tea Export",
    "nav.about": "About", "nav.teas": "Our Teas", "nav.origins": "Origins",
    "nav.services": "Services", "nav.company": "Company", "nav.contact": "Contact",

    "hero.sub": "We export Japan's finest teas to cafés, brands, and distributors worldwide — from a single sample to a full container.",
    "hero.wind": "CALL THE WIND",
    "hero.cta": "START A CONVERSATION",
    "hero.hint": "— stir the leaves with your cursor. Choose a tea, and the whole site steeps in its colour.",
    "hero.leaves": "LEAVES SETTLED",

    "about.label": "Who We Are",
    "about.title": "More than a tea<br>trading company.",
    "about.p1": "JJ Market is a Japanese tea export company based in Japan. Through our brand Wakokoro Tea and our B2B operations, we deliver matcha and Japanese teas to customers, cafés, restaurants, distributors, retailers, and brand owners around the world.",
    "about.p2": "We exist to connect Japan's outstanding tea farmers and manufacturers with the global market. While demand for matcha grows worldwide, Japan's tea industry faces an aging workforce and a shortage of successors. By opening new routes overseas, we help secure the future of Japanese tea culture and its growing regions.",
    "about.p3": "And we deliver more than product — we carry the culture of Japanese tea itself to the world, one shipment at a time.",

    "philosophy.quote": "“We are not simply selling matcha. We are building a bridge between Japan's tea heritage and the people who will carry it forward — wherever in the world they may be.”",
    "philosophy.cite": "— JJ Market LLC",
    "principles.label": "Our Principles",
    "principles.p1": "We make our prices, product information and terms of trade clear, so every customer can decide with full information. When there is a problem or an inconvenient fact, we say so honestly.",
    "principles.p2": "We respect our customers' time, answering inquiries, orders, requests and problems quickly and accurately — and we remove needless waiting from every decision and transaction.",
    "principles.p3": "Rather than holding on to convention or our own convenience, we offer sensible solutions shaped to each customer's scale, use, budget and needs.",

    "teas.label": "Our Teas",
    "teas.title": "A curated selection,<br>direct from origin.",
    "teas.intro": "Every tea we export is selected through direct relationships with growers and manufacturers in Japan's most respected tea regions. We carry only what we would proudly serve ourselves.",
    "teas.aside": "( click a tea — the whole site steeps in its colour )",
    "teas.matcha": "Ceremonial to culinary grades, stone-milled from shade-grown tencha. Our core offering for cafés, brands, and connoisseurs.",
    "teas.hojicha": "Roasted green tea with a warm, toasty character and low caffeine. Available as leaf and powder for lattes and confectionery.",
    "teas.sencha": "Japan's most beloved green tea — fresh, grassy, and balanced. Sourced from single regions and skilled blenders alike.",
    "teas.gyokuro": "The pinnacle of shaded leaf tea. Deep umami and sweetness for the premium segment of your range.",
    "teas.genmaicha": "Green tea with roasted rice — comforting, approachable, and a proven favorite in overseas markets.",
    "teas.wakocha": "Japanese black tea — smooth, gentle, and naturally sweet. A rising category with a distinctly Japanese profile.",
    "teas.teaware": "Chawan, chasen, kyusu, and more — the tools of Japanese tea culture, selected to accompany our teas.",

    "origins.label": "Origins",
    "origins.title": "Rooted in Japan&rsquo;s<br>great tea regions.",
    "origins.intro": "We work directly with growers and manufacturers across Japan's most storied tea-producing regions — and beyond. Direct relationships mean traceability, fair partnership, and quality we can stand behind.",
    "origins.uji.pref": "Kyoto Prefecture",
    "origins.uji.desc": "The historic heart of Japanese tea culture, celebrated for refined matcha and gyokuro for over 800 years.",
    "origins.yame.pref": "Fukuoka Prefecture",
    "origins.yame.desc": "Renowned for deep, umami-rich gyokuro and premium sencha grown in misty river valleys.",
    "origins.shizuoka.pref": "Shizuoka Prefecture",
    "origins.shizuoka.desc": "Japan's largest tea region, from the foothills of Mt. Fuji — home to generations of master growers.",
    "origins.kagoshima.pref": "Kagoshima Prefecture",
    "origins.kagoshima.desc": "Volcanic soils and an early harvest — a dynamic southern region producing vibrant, modern teas.",
    "origins.nishio.pref": "Aichi Prefecture",
    "origins.nishio.desc": "One of Japan's foremost matcha-producing regions, dedicated almost entirely to tencha cultivation.",
    "origins.note": "…and other carefully selected regions across Japan.",

    "services.label": "What We Do",
    "services.title": "From a single sample<br>to a full container.",
    "services.intro": "We serve partners of every scale — from independent cafés placing their first matcha order to established brands building a private label line.",
    "services.s1.title": "Global Retail — Wakokoro Tea",
    "services.s1.desc": "Our direct-to-consumer brand delivers Japanese tea and matcha to customers worldwide, backed by the same sourcing standards as our wholesale business.",
    "services.s2.title": "International Wholesale",
    "services.s2.desc": "Bulk supply of matcha and Japanese teas for distributors, retailers, and specialty stores — with flexible volumes and reliable lead times.",
    "services.s3.title": "OEM & Private Label",
    "services.s3.desc": "Build your own tea brand with our sourcing, blending, and packaging support — from product selection to finished, market-ready goods.",
    "services.s4.title": "Ingredient Supply for Cafés & Brands",
    "services.s4.desc": "Consistent, food-service-grade matcha and tea powders for cafés, restaurants, bakeries, and beverage brands around the world.",
    "services.s5.title": "Worldwide Export & Logistics",
    "services.s5.desc": "Proven experience shipping to markets across the globe, with the documentation and certificates international trade requires.",

    "why.label": "Why JJ Market",
    "why.title": "A partner built for<br>the long term.",
    "why.w1.title": "Direct from the source",
    "why.w1.desc": "Direct relationships with multiple tea-producing regions across Japan — no unnecessary intermediaries.",
    "why.w2.title": "Rigorous curation",
    "why.w2.desc": "We sell only teas that pass our own selection. If we wouldn't drink it, we won't ship it.",
    "why.w3.title": "OEM & private label ready",
    "why.w3.desc": "Full support for building your own brand, from product development to packaging.",
    "why.w4.title": "Any scale, any stage",
    "why.w4.desc": "From small trial samples to large recurring orders — we grow with our partners.",
    "why.w5.title": "Global shipping record",
    "why.w5.desc": "Established track record of exporting to countries around the world.",
    "why.w6.title": "Documentation & COA",
    "why.w6.desc": "Certificates of analysis and the quality documentation your market requires.",
    "why.w7.title": "Continuity of supply",
    "why.w7.desc": "A sourcing structure designed for stable, ongoing supply — not one-off deals.",
    "why.w8.title": "English-language support",
    "why.w8.desc": "Smooth communication in English, from first inquiry to after-sales care.",

    "wakokoro.eyebrow": "Our Brand",
    "wakokoro.desc": "Wakokoro — “the heart of Japan.” Our retail brand brings carefully selected Japanese teas directly to tea lovers around the world, and embodies the standard of quality behind everything we export.",
    "wakokoro.cta": "Visit Wakokoro Tea ↗",
    "ratings.jm": "800+ verified reviews",
    "ratings.tp": "60+ reviews · Excellent",
    "company.rating.k": "Customer Rating",
    "company.rating.v": "4.8 / 5 on both review platforms",

    "company.label": "Company",
    "company.title": "Company<br>Overview",
    "company.name.k": "Company Name",
    "company.name.v": "JJ Market LLC (合同会社JJ Market)",
    "company.biz.k": "Business",
    "company.biz.v": "Export and wholesale of Japanese tea and matcha / OEM & private label / ingredient supply for overseas cafés and brands / global retail",
    "company.brand.k": "Brand",
    "company.market.k": "Markets",
    "company.market.v": "Worldwide — B2C customers, cafés, restaurants, distributors, retailers, and brand owners",
    "company.loc.k": "Location",
    "company.loc.v": "Japan",

    "contact.eyebrow": "Contact",
    "contact.title": "Let&rsquo;s bring Japanese tea<br>to your market.",
    "contact.lead": "Wholesale inquiries, OEM projects, samples, or anything else — we respond in English or Japanese, wherever you are in the world.",
    "contact.cta": "GET IN TOUCH",
    "contact.note": "Sample requests welcome · COA available · Response within 2 business days",

    "footer.tag": "Japanese tea, faithfully delivered to the world.",
    "footer.rights": "All rights reserved."
  },

  ja: {
    "brand.sub": "日本茶輸出",
    "nav.about": "私たちについて", "nav.teas": "取扱商品", "nav.origins": "産地",
    "nav.services": "事業内容", "nav.company": "会社概要", "nav.contact": "お問い合わせ",

    "hero.sub": "日本の優れたお茶を、世界中のカフェ、ブランド、ディストリビューターへ。サンプル一つからコンテナ単位まで対応します。",
    "hero.wind": "風を呼ぶ",
    "hero.cta": "お問い合わせ",
    "hero.hint": "— カーソルで茶葉をかき混ぜてみてください。お茶を選ぶと、サイト全体がその色に染まります。",
    "hero.leaves": "枚の茶葉が舞い落ちました",

    "about.label": "私たちについて",
    "about.title": "私たちは、単なる<br>お茶の商社ではありません。",
    "about.p1": "JJ Marketは、日本を拠点とする日本茶輸出会社です。自社ブランド「Wakokoro Tea」とB2B事業を通じて、世界中のお客様、カフェ、レストラン、ディストリビューター、小売店、ブランドオーナーへ抹茶・日本茶をお届けしています。",
    "about.p2": "私たちの役割は、日本各地の優れた茶農家・製造業者と海外市場をつなぐことです。海外で抹茶人気が高まる一方、日本の茶産業は高齢化や後継者不足など多くの課題を抱えています。海外への販路を広げることで、日本茶文化と産地の未来に貢献したいと考えています。",
    "about.p3": "そして私たちが届けるのは商品だけではありません。一つひとつの出荷とともに、日本の茶文化そのものを世界へ届けています。",

    "philosophy.quote": "「私たちは単に抹茶を販売しているのではありません。日本の茶の伝統と、それを未来へつなぐ世界中の人々との架け橋でありたいと考えています。」",
    "philosophy.cite": "— 合同会社JJ Market",
    "principles.label": "理念",
    "principles.p1": "価格、商品情報、取引条件を明確にし、顧客が十分な情報に基づいて意思決定できる環境を提供する。問題や不都合な事実についても誠実に伝える。",
    "principles.p2": "顧客の時間を尊重し、問い合わせ、注文、要望、問題に迅速かつ的確に対応する。意思決定や取引における不要な待ち時間を排除する。",
    "principles.p3": "既存の商習慣や自社の都合に固執せず、顧客ごとの事業規模、用途、予算、要望に応じた合理的な解決策を提供する。",

    "teas.label": "取扱商品",
    "teas.title": "産地から直接届く、<br>厳選された品揃え。",
    "teas.intro": "輸出するすべてのお茶は、日本を代表する茶産地の生産者・製造業者との直接取引を通じて選び抜いたものです。自信を持ってお勧めできる商品だけを取り扱っています。",
    "teas.aside": "(お茶をクリックすると、サイト全体がその色に染まります)",
    "teas.matcha": "セレモニアルグレードからクリナリーグレードまで、覆い下栽培の碾茶を石臼挽きで。カフェ・ブランド・愛好家に向けた当社の中核商品です。",
    "teas.hojicha": "香ばしくやさしい味わいの焙煎茶。カフェイン控えめで、リーフ・パウダー(ラテや菓子用)ともにご用意しています。",
    "teas.sencha": "日本で最も親しまれている緑茶。爽やかでバランスのよい味わいを、各産地・熟練の茶師からお届けします。",
    "teas.gyokuro": "覆い下栽培の最高峰。深い旨みと甘みを備えた、プレミアムラインに最適なお茶です。",
    "teas.genmaicha": "炒り米を合わせた緑茶。親しみやすい味わいで、海外市場でも人気の高い定番商品です。",
    "teas.wakocha": "日本の紅茶。まろやかで渋みが少なく、自然な甘みが特徴の注目カテゴリーです。",
    "teas.teaware": "茶碗、茶筅、急須など。日本の茶文化を支える道具を、お茶とともに厳選してお届けします。",

    "origins.label": "産地",
    "origins.title": "日本を代表する<br>茶産地とともに。",
    "origins.intro": "日本各地の由緒ある茶産地の生産者・製造業者と直接取引しています。直接の関係があるからこそ、トレーサビリティ、公正なパートナーシップ、そして確かな品質をお約束できます。",
    "origins.uji.pref": "京都府",
    "origins.uji.desc": "日本茶文化の歴史的中心地。800年以上にわたり、洗練された抹茶と玉露の産地として知られています。",
    "origins.yame.pref": "福岡県",
    "origins.yame.desc": "霧深い山あいで育つ、深い旨みの玉露と高級煎茶の名産地です。",
    "origins.shizuoka.pref": "静岡県",
    "origins.shizuoka.desc": "富士山麓に広がる日本最大の茶産地。何世代にもわたる名人たちの技が息づいています。",
    "origins.kagoshima.pref": "鹿児島県",
    "origins.kagoshima.desc": "火山性土壌と早い収穫期に恵まれた南の大産地。鮮やかでモダンなお茶を生み出しています。",
    "origins.nishio.pref": "愛知県",
    "origins.nishio.desc": "碾茶栽培にほぼ特化した、日本有数の抹茶産地です。",
    "origins.note": "…その他、日本各地の厳選した産地の商品を取り扱っています。",

    "services.label": "事業内容",
    "services.title": "サンプル一つから、<br>コンテナ単位まで。",
    "services.intro": "初めて抹茶を仕入れる個人カフェから、プライベートブランドを展開する企業まで、あらゆる規模のパートナーに対応しています。",
    "services.s1.title": "海外向け直販 — Wakokoro Tea",
    "services.s1.desc": "自社D2Cブランドとして、卸売事業と同じ調達基準に基づく日本茶・抹茶を世界中のお客様へお届けしています。",
    "services.s2.title": "海外向け卸売",
    "services.s2.desc": "ディストリビューター、小売店、専門店向けに抹茶・日本茶をまとめて供給。柔軟な数量と安定した納期でお応えします。",
    "services.s3.title": "OEM・プライベートラベル",
    "services.s3.desc": "商品選定からブレンド、パッケージングまで。お客様独自の茶ブランドづくりをトータルでサポートします。",
    "services.s4.title": "カフェ・ブランド向け原料供給",
    "services.s4.desc": "世界中のカフェ、レストラン、ベーカリー、飲料ブランドへ、品質の安定した業務用抹茶・茶パウダーを供給しています。",
    "services.s5.title": "世界各国への輸出・物流",
    "services.s5.desc": "世界各国への豊富な発送実績。国際取引に必要な書類・証明書にも対応しています。",

    "why.label": "JJ Marketの強み",
    "why.title": "長く付き合える<br>パートナーであるために。",
    "why.w1.title": "産地との直接取引",
    "why.w1.desc": "日本国内の複数の茶産地と直接取引。不要な中間業者を介しません。",
    "why.w2.title": "厳格な商品選定",
    "why.w2.desc": "自らの基準を満たした商品のみを販売。自分たちが飲みたいと思えないお茶は出荷しません。",
    "why.w3.title": "OEM・プライベートラベル対応",
    "why.w3.desc": "商品開発からパッケージングまで、独自ブランドづくりを全面的にサポートします。",
    "why.w4.title": "あらゆる規模に対応",
    "why.w4.desc": "少量サンプルから大量の継続注文まで。パートナーとともに成長します。",
    "why.w5.title": "世界各国への発送実績",
    "why.w5.desc": "世界中の国々への輸出実績を積み重ねています。",
    "why.w6.title": "品質証明書への対応",
    "why.w6.desc": "COA(品質分析証明書)をはじめ、各市場で求められる品質書類に対応しています。",
    "why.w7.title": "継続供給を重視した体制",
    "why.w7.desc": "単発の取引ではなく、安定的・継続的な供給を前提とした調達体制を築いています。",
    "why.w8.title": "英語での顧客サポート",
    "why.w8.desc": "初回のお問い合わせからアフターフォローまで、英語で円滑にコミュニケーションできます。",

    "wakokoro.eyebrow": "自社ブランド",
    "wakokoro.desc": "「和心」— 日本のこころ。厳選した日本茶を世界中のお茶愛好家へ直接お届けする自社ブランドであり、私たちの輸出事業すべてを支える品質基準の体現でもあります。",
    "wakokoro.cta": "Wakokoro Teaを見る ↗",
    "ratings.jm": "800件以上の購入者レビュー",
    "ratings.tp": "60件以上のレビュー・Excellent",
    "company.rating.k": "お客様評価",
    "company.rating.v": "両レビューサイトで 5点中4.8",

    "company.label": "会社概要",
    "company.title": "会社概要",
    "company.name.k": "会社名",
    "company.name.v": "合同会社JJ Market(JJ Market LLC)",
    "company.biz.k": "事業内容",
    "company.biz.v": "日本茶・抹茶の輸出および卸売 / OEM・プライベートラベル対応 / 海外カフェ・ブランド向け原料供給 / 海外向け直販",
    "company.brand.k": "ブランド",
    "company.market.k": "取引先",
    "company.market.v": "世界各国 — 個人のお客様、カフェ、レストラン、ディストリビューター、小売店、ブランドオーナー",
    "company.loc.k": "所在地",
    "company.loc.v": "日本",

    "contact.eyebrow": "お問い合わせ",
    "contact.title": "日本茶を、<br>あなたの市場へ。",
    "contact.lead": "卸売のご相談、OEMプロジェクト、サンプルのご依頼など、お気軽にお問い合わせください。世界中どこからでも、英語・日本語で対応いたします。",
    "contact.cta": "お問い合わせはこちら",
    "contact.note": "サンプル依頼歓迎 · COA対応可 · 2営業日以内に返信",

    "footer.tag": "日本茶を、確かなかたちで世界へ。",
    "footer.rights": "All rights reserved."
  }
};

/* ════════════════ shared state & els ════════════════ */

const LANG_KEY = 'jjmarket-lang';
const TEA_KEY = 'jjmarket-tea';

const body = document.body;
const stage = document.getElementById('heroStage');
const h1 = document.getElementById('h1');
const ghostEl = document.getElementById('ghost');
const kickerEl = document.getElementById('kicker');
const tagEl = document.getElementById('tag');
const hankoEl = document.getElementById('hanko');
const kanjiColEl = document.getElementById('kanjiCol');
const metaKEl = document.getElementById('metaK');
const metaEnEl = document.getElementById('metaEn');
const fallenEl = document.getElementById('fallen');
const teabar = document.getElementById('teabar');

let currentLang = 'en';
let currentTea = 'matcha';

/* ════════════════ i18n ════════════════ */

function detectLang() {
  const param = new URLSearchParams(location.search).get('lang');
  if (param === 'en' || param === 'ja') return param;
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === 'en' || saved === 'ja') return saved;
  return (navigator.language || '').toLowerCase().startsWith('ja') ? 'ja' : 'en';
}

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] != null) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] != null) el.innerHTML = dict[key];
  });
  document.documentElement.lang = lang;
  document.title = lang === 'ja'
    ? '合同会社JJ Market — 日本茶を、世界へ。'
    : 'JJ Market LLC — Japanese Tea, Exported with Integrity';
  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });
  localStorage.setItem(LANG_KEY, lang);
  renderTeaTexts();
}

function switchLang(lang) {
  if (currentLang === lang) return;
  body.classList.add('lang-fading');
  setTimeout(() => {
    applyLang(lang);
    requestAnimationFrame(() => body.classList.remove('lang-fading'));
  }, 220);
}

document.querySelectorAll('.lang-switch button').forEach((btn) => {
  btn.addEventListener('click', () => switchLang(btn.dataset.lang));
});

/* ════════════════ tea switching ════════════════ */

function setWord(word, replay) {
  h1.setAttribute('aria-label', word);
  h1.innerHTML = word.split('').map((c, i) => `<span class="lt" style="--i:${i}">${c}</span>`).join('');
  if (replay) {
    h1.classList.remove('re');
    void h1.offsetWidth;
    h1.classList.add('re');
  }
}

function renderTeaTexts() {
  const T = TEAS[currentTea];
  const L = T[currentLang];
  kickerEl.textContent = L.kicker;
  tagEl.textContent = L.tag;
  ghostEl.textContent = T.ghost;
  hankoEl.textContent = T.hanko;
  kanjiColEl.innerHTML = `${T.kanji}<small id="kanjiYomi">${T.yomi}</small>`;
  metaKEl.textContent = T.metaK;
  metaEnEl.textContent = T.metaEn;
}

function setTea(key, animate) {
  if (!TEAS[key]) return;
  const changed = key !== currentTea;
  currentTea = key;
  localStorage.setItem(TEA_KEY, key);
  document.querySelectorAll('.tea-pill').forEach((p) => {
    const active = p.dataset.tea === key;
    p.classList.toggle('is-active', active);
    p.setAttribute('aria-pressed', String(active));
  });
  if (!changed && animate) return;

  if (animate) {
    body.classList.add('ui-live', 'tea-fading');
    setTimeout(() => {
      body.dataset.tea = key;
      renderTeaTexts();
      setWord(TEAS[key].word, true);
      scene.repaint();
      air.burst(8);
      requestAnimationFrame(() => body.classList.remove('tea-fading'));
    }, 280);
  } else {
    body.dataset.tea = key;
    renderTeaTexts();
    setWord(TEAS[key].word, false);
  }
}

document.getElementById('teaRail').addEventListener('click', (e) => {
  const pill = e.target.closest('.tea-pill');
  if (pill) setTea(pill.dataset.tea, true);
});

document.querySelectorAll('.tea-card[data-tea]').forEach((card) => {
  const pick = () => {
    setTea(card.dataset.tea, true);
    card.classList.remove('stamped');
    void card.offsetWidth;
    card.classList.add('stamped');
  };
  card.addEventListener('click', pick);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
  });
});

/* ════════════════ canvas: painted scene ════════════════ */

let _s = 20260707;
const rnd = () => (_s = (_s * 16807) % 2147483647) / 2147483647;
const rr = (a, b) => a + rnd() * (b - a);
const RV = (a, b) => a + Math.random() * (b - a);

function fit(cv, w, h) {
  cv.width = Math.round(w * DPR);
  cv.height = Math.round(h * DPR);
  const ctx = cv.getContext('2d');
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  return ctx;
}

/* tapered ink stroke with slight organic wobble */
function inkStroke(ctx, pts, w1, w2, col) {
  if (pts.length < 2) return;
  ctx.beginPath();
  const up = [], dn = [];
  for (let i = 0; i < pts.length; i++) {
    const t = i / (pts.length - 1);
    const w = (w1 + (w2 - w1) * t) / 2;
    const p = pts[i];
    const q = pts[Math.min(i + 1, pts.length - 1)];
    const r = pts[Math.max(i - 1, 0)];
    const dx = q.x - r.x, dy = q.y - r.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const wob = 1 + Math.sin(t * 17 + w1) * 0.14;
    up.push({ x: p.x + nx * w * wob, y: p.y + ny * w * wob });
    dn.push({ x: p.x - nx * w * wob, y: p.y - ny * w * wob });
  }
  ctx.moveTo(up[0].x, up[0].y);
  up.forEach((p) => ctx.lineTo(p.x, p.y));
  dn.reverse().forEach((p) => ctx.lineTo(p.x, p.y));
  ctx.closePath();
  ctx.fillStyle = col;
  ctx.fill();
}

function curvePts(x1, y1, cx, cy, x2, y2, n) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    pts.push({
      x: u * u * x1 + 2 * u * t * cx + t * t * x2,
      y: u * u * y1 + 2 * u * t * cy + t * t * y2
    });
  }
  return pts;
}

function drawLeafShape(ctx, x, y, size, rot, fill) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.62, -size * 0.5, size * 0.58, size * 0.42, 0, size);
  ctx.bezierCurveTo(-size * 0.58, size * 0.42, -size * 0.62, -size * 0.5, 0, -size);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.7);
  ctx.lineTo(0, size * 0.7);
  ctx.strokeStyle = 'rgba(38,32,26,0.25)';
  ctx.lineWidth = Math.max(0.6, size * 0.06);
  ctx.stroke();
  ctx.restore();
}

const scene = (() => {
  const cvs = [document.getElementById('cv-scene-0'), document.getElementById('cv-scene-1')];
  let active = 0;
  let W = 0, H = 0;
  let bowl = { x: 0, y: 0, r: 60 };

  function paint(ctx) {
    _s = 20260707; // deterministic brushwork on every repaint
    const T = TEAS[currentTea];
    ctx.clearRect(0, 0, W, H);
    const mobile = W < 860;

    /* warm light, top right */
    const lg = ctx.createRadialGradient(W * 0.8, H * 0.2, 10, W * 0.8, H * 0.2, W * 0.32);
    lg.addColorStop(0, `rgba(${T.foam},0.16)`);
    lg.addColorStop(1, 'rgba(240,232,213,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, W, H);
    ctx.beginPath();
    ctx.arc(W * 0.8, H * 0.2, mobile ? 34 : 52, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${T.foam},0.22)`;
    ctx.fill();

    /* distant ink ridges */
    const ridgeY = H * 0.66;
    for (let i = 0; i < 3; i++) {
      const y = ridgeY + i * H * 0.055;
      const a = 0.05 + i * 0.035;
      ctx.beginPath();
      ctx.moveTo(-20, H);
      ctx.lineTo(-20, y + rr(-8, 8));
      let x = -20;
      while (x < W + 20) {
        const seg = rr(W * 0.1, W * 0.24);
        const peak = y - rr(H * 0.03, H * 0.12) * (1 - i * 0.22);
        ctx.quadraticCurveTo(x + seg * 0.5, peak, x + seg, y + rr(-10, 10));
        x += seg;
      }
      ctx.lineTo(W + 20, H);
      ctx.closePath();
      ctx.fillStyle = `rgba(${T.leaves[2]},${a})`;
      ctx.fill();
    }

    /* ground wash */
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, H - 90);
    for (let x = 0; x <= W; x += W / 6) {
      ctx.quadraticCurveTo(x + W / 12, H - 90 + rr(-14, 14), x + W / 6, H - 90 + rr(-6, 6));
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fillStyle = 'rgba(120,104,70,0.08)';
    ctx.fill();

    /* the tea branch, sweeping in from the top-left */
    const ink = 'rgba(44,36,26,0.85)';
    const bx0 = -30, by0 = H * (mobile ? 0.045 : 0.07);
    const bx1 = W * (mobile ? 0.92 : 0.56), by1 = H * (mobile ? 0.16 : 0.30);
    const main = curvePts(bx0, by0, W * 0.30, H * (mobile ? 0.02 : 0.10), bx1, by1, 26);
    inkStroke(ctx, main, mobile ? 7 : 10, 1.6, ink);

    const twigAt = (t, len, drop, w) => {
      const i = Math.round(t * 26);
      const p = main[i];
      const tp = curvePts(p.x, p.y, p.x + len * 0.5, p.y + drop * 0.3, p.x + len, p.y + drop, 10);
      inkStroke(ctx, tp, w, 0.8, ink);
      return tp;
    };
    const clusters = [];
    clusters.push({ pts: main.slice(16), n: mobile ? 12 : 18 });
    clusters.push({ pts: twigAt(0.42, W * 0.09, H * 0.10, 3), n: mobile ? 8 : 12 });
    clusters.push({ pts: twigAt(0.66, W * 0.07, H * 0.14, 2.6), n: mobile ? 7 : 10 });
    clusters.push({ pts: twigAt(0.28, W * 0.05, H * 0.07, 2.2), n: 6 });

    clusters.forEach((cl) => {
      for (let i = 0; i < cl.n; i++) {
        const p = cl.pts[Math.floor(rnd() * cl.pts.length)];
        const col = T.leaves[Math.floor(rnd() * T.leaves.length)];
        const s = rr(7, 14) * (mobile ? 0.8 : 1);
        drawLeafShape(
          ctx,
          p.x + rr(-14, 14), p.y + rr(-6, 18),
          s, rr(-1.2, 1.2),
          `rgba(${col},${rr(0.75, 0.95)})`
        );
      }
    });

    /* the chawan (tea bowl), lower right */
    bowl.r = mobile ? 46 : 72;
    bowl.x = mobile ? W * 0.72 : W * 0.78;
    bowl.y = H - (mobile ? 116 : 138);
    const { x: cx, y: cy, r } = bowl;

    ctx.save();
    /* soft shadow */
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.62, r * 1.18, r * 0.16, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(60,48,30,0.12)';
    ctx.fill();
    /* bowl body */
    ctx.beginPath();
    ctx.moveTo(cx - r, cy);
    ctx.bezierCurveTo(cx - r * 0.96, cy + r * 0.52, cx - r * 0.5, cy + r * 0.72, cx, cy + r * 0.72);
    ctx.bezierCurveTo(cx + r * 0.5, cy + r * 0.72, cx + r * 0.96, cy + r * 0.52, cx + r, cy);
    ctx.closePath();
    ctx.fillStyle = 'rgba(44,36,26,0.88)';
    ctx.fill();
    /* foot */
    ctx.fillRect(cx - r * 0.24, cy + r * 0.7, r * 0.48, r * 0.1);
    /* liquid */
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.94, r * 0.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${T.liquid},0.95)`;
    ctx.fill();
    /* whisked swirl */
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.1, cy - r * 0.015, r * 0.52, r * 0.1, -0.18, 0.4, Math.PI * 1.5);
    ctx.strokeStyle = `rgba(${T.foam},0.9)`;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + r * 0.14, cy + r * 0.03, r * 0.3, r * 0.055, 0.2, Math.PI * 0.8, Math.PI * 2.1);
    ctx.strokeStyle = `rgba(${T.foam},0.65)`;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }

  function resize() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    cvs.forEach((cv) => fit(cv, W, H));
    paint(cvs[active].getContext('2d'));
    cvs[1 - active].classList.add('is-hidden');
    cvs[active].classList.remove('is-hidden');
  }

  function repaint() {
    const next = 1 - active;
    paint(cvs[next].getContext('2d'));
    cvs[next].classList.remove('is-hidden');
    cvs[active].classList.add('is-hidden');
    active = next;
  }

  return { resize, repaint, size: () => ({ W, H }), bowl: () => bowl };
})();

/* ════════════════ canvas: air (leaves, steam, cursor) ════════════════ */

const air = (() => {
  const cv = document.getElementById('cv-air');
  let ctx = null, W = 0, H = 0;
  const leaves = [];
  const steam = [];
  let wind = { x: 0, y: 0 };
  let fallen = 0;
  const ptr = { x: -1e4, y: -1e4, vx: 0, vy: 0, inside: false };
  let lastSpawn = 0, lastSteam = 0;

  function resize() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    ctx = fit(cv, W, H);
  }

  function spawnLeaf(x, y, vx, vy) {
    if (leaves.length > 70) return;
    const T = TEAS[currentTea];
    leaves.push({
      x: x != null ? x : RV(-40, W * 0.7),
      y: y != null ? y : RV(-30, H * 0.25),
      vx: vx != null ? vx : RV(-0.2, 0.5),
      vy: vy != null ? vy : RV(0.25, 0.7),
      rot: RV(0, Math.PI * 2),
      vr: RV(-0.03, 0.03),
      size: RV(5, 11),
      phase: RV(0, Math.PI * 2),
      col: T.leaves[Math.floor(Math.random() * T.leaves.length)]
    });
  }

  function burst(n) {
    for (let i = 0; i < n; i++) {
      spawnLeaf(RV(-30, W * 0.5), RV(0, H * 0.4), RV(1, 3.4), RV(-0.6, 0.8));
    }
  }

  function gust() {
    wind.x += RV(5, 8);
    wind.y -= RV(0.4, 1.4);
    burst(Math.round(RV(10, 16)));
  }

  function tick(now) {
    ctx.clearRect(0, 0, W, H);
    const T = TEAS[currentTea];
    const bowl = scene.bowl();

    /* spawn drift */
    if (now - lastSpawn > RV(420, 900)) { spawnLeaf(); lastSpawn = now; }
    if (now - lastSteam > 150) {
      steam.push({
        x: bowl.x + RV(-bowl.r * 0.4, bowl.r * 0.4),
        y: bowl.y - 6,
        r: RV(4, 9),
        a: RV(0.5, 0.8),
        phase: RV(0, Math.PI * 2)
      });
      lastSteam = now;
    }

    /* wind decay */
    wind.x *= 0.945;
    wind.y *= 0.945;

    /* steam */
    for (let i = steam.length - 1; i >= 0; i--) {
      const s = steam[i];
      s.y -= 0.55;
      s.x += Math.sin(s.y * 0.045 + s.phase) * 0.35 + wind.x * 0.12;
      s.r += 0.16;
      s.a -= 0.008;
      if (s.a <= 0) { steam.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(252,250,242,${(s.a * 0.28).toFixed(3)})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 0.55, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(120,108,88,${(s.a * 0.05).toFixed(3)})`;
      ctx.fill();
    }

    /* leaves */
    for (let i = leaves.length - 1; i >= 0; i--) {
      const l = leaves[i];
      l.phase += 0.02;
      l.vx += wind.x * 0.012;
      l.vy += 0.006 + wind.y * 0.008;
      /* pointer stir */
      const dx = l.x - ptr.x, dy = l.y - ptr.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 130 * 130) {
        const f = (1 - Math.sqrt(d2) / 130) * 0.16;
        l.vx += ptr.vx * f + dx * 0.0012;
        l.vy += ptr.vy * f + dy * 0.0012;
      }
      l.vx *= 0.985;
      l.vy = Math.min(l.vy * 0.995 + 0.012, 2.6);
      l.x += l.vx + Math.sin(l.phase) * 0.5;
      l.y += l.vy;
      l.rot += l.vr + Math.sin(l.phase * 0.7) * 0.01;

      if (l.y > H - 64 || l.x > W + 60) {
        if (l.y > H - 64) {
          fallen++;
          fallenEl.textContent = String(Math.min(fallen, 9999)).padStart(4, '0');
        }
        leaves.splice(i, 1);
        continue;
      }
      if (l.x < -80) { leaves.splice(i, 1); continue; }
      const flutter = 0.55 + Math.abs(Math.sin(l.phase * 0.9)) * 0.45;
      drawLeafShape(ctx, l.x, l.y, l.size * flutter + l.size * 0.3, l.rot, `rgba(${l.col},0.9)`);
    }

    /* cursor leaf */
    if (FINE && ptr.inside) {
      const ang = Math.atan2(ptr.vy, ptr.vx);
      const speed = Math.min(Math.hypot(ptr.vx, ptr.vy), 8);
      drawLeafShape(ctx, ptr.x, ptr.y, 10 + speed * 0.5, ang + Math.PI / 2, `rgba(${T.leaves[0]},0.95)`);
    }
    ptr.vx *= 0.8;
    ptr.vy *= 0.8;

    requestAnimationFrame(tick);
  }

  function bindPointer() {
    let px = 0, py = 0, pt = 0;
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const now = performance.now();
      const dt = Math.max(now - pt, 8);
      ptr.vx = ptr.vx * 0.5 + ((x - px) / dt) * 18;
      ptr.vy = ptr.vy * 0.5 + ((y - py) / dt) * 18;
      px = x; py = y; pt = now;
      ptr.x = x; ptr.y = y; ptr.inside = true;
    });
    stage.addEventListener('pointerleave', () => { ptr.inside = false; ptr.x = -1e4; ptr.y = -1e4; });
  }

  function start() {
    for (let i = 0; i < 14; i++) spawnLeaf(RV(0, W), RV(0, H * 0.7));
    bindPointer();
    requestAnimationFrame(tick);
  }

  return { resize, start, gust, burst };
})();

/* ════════════════ boot ════════════════ */

function initialTea() {
  const param = new URLSearchParams(location.search).get('tea');
  if (TEAS[param]) return param;
  const saved = localStorage.getItem(TEA_KEY);
  return TEAS[saved] ? saved : 'matcha';
}

applyLang(detectLang());
setTea(initialTea(), false);
setWord(TEAS[currentTea].word, false);

scene.resize();
if (!REDUCED) {
  air.resize();
  air.start();
  if (FINE) body.classList.add('fine-pointer');
}

let resizeT;
window.addEventListener('resize', () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    scene.resize();
    if (!REDUCED) air.resize();
  }, 150);
});

document.getElementById('windBtn').addEventListener('click', () => air.gust());

/* entrance */
requestAnimationFrame(() => body.classList.add('go'));
setTimeout(() => body.classList.add('ui-live'), 3200);

/* ════════════════ header / menu / reveal / misc ════════════════ */

const header = document.getElementById('siteHeader');
const onScroll = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  teabar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('is-open');
  menuToggle.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  body.style.overflow = open ? 'hidden' : '';
});
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    body.style.overflow = '';
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();

/* ════════════════ origins map ↔ list sync ════════════════ */

(() => {
  const items = document.querySelectorAll('.origin-item[data-origin]');
  const markers = document.querySelectorAll('.jmap-marker[data-origin]');
  if (!items.length || !markers.length) return;

  const setHot = (key, on) => {
    document.querySelectorAll(`[data-origin="${key}"]`).forEach((el) => {
      el.classList.toggle('is-hot', on);
    });
  };

  [...items, ...markers].forEach((el) => {
    const key = el.dataset.origin;
    el.addEventListener('mouseenter', () => setHot(key, true));
    el.addEventListener('mouseleave', () => setHot(key, false));
    el.addEventListener('focus', () => setHot(key, true));
    el.addEventListener('blur', () => setHot(key, false));
  });
})();
