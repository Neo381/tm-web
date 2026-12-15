export interface ServiceItem {
  id: string;
  title: string;
  shortScope: string;
  description: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
}

export interface EventSceneItem {
  id: string;
  category: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  summary: string;
  detail: string;
}

export const COMPANY_INFO = {
  name: "合同会社ティーエム",
  englishName: "TM LLC — Total Event Management",
  postalCode: "〒010-0962",
  address: "秋田県秋田市八橋大畑2-8-3",
  tel: "018-864-3032",
  telHref: "tel:0188643032",
  mobile: "090-2604-9038",
  mobileHref: "tel:09026049038",
  email: "gtm.tamura@gmail.com",
  emailHref: "mailto:gtm.tamura@gmail.com",
  coverage: "秋田県内全域（近隣エリアのご相談も可）",
} as const;

export const NAV_ITEMS = [
  { label: "事業領域", href: "#services" },
  { label: "施工実績", href: "#works" },
  { label: "進行体制", href: "#process" },
  { label: "会社概要", href: "#company" },
] as const;

export const PILLARS = [
  {
    title: "ワンストップ一貫体制",
    description:
      "企画構成から会場設営、音響・照明、印刷物・看板製作まで窓口を一本化。発注先が分かれることによる伝達ロスや中間コストを抑えます。",
  },
  {
    title: "秋田全域の現場機動力",
    description:
      "秋田市八橋大畑を拠点に、県内各地の自治体・ホール・屋外会場の特性を把握。現地視察から急な仕様変更まで迅速に対応します。",
  },
  {
    title: "安全第一の施工と進行",
    description:
      "屋外の強風や天候変化を見据えた設営計画と確実な保安体制を徹底。式典から大型催事まで、時間厳守・無事故で本番を支えます。",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "planning",
    title: "イベント総合企画・式典・神事",
    shortScope: "企画立案・運営統括・式典進行",
    description:
      "自治体催事や企業記念式典、起工式・竣工式などの神事まで、目的と来場者に合わせた実施計画を策定します。進行台本・タイムテーブルの作成から当日の現場統括まで責任を持って担います。",
    capabilities: [
      "イベント企画立案・実施計画書の作成",
      "記念式典・祝賀会・展示会の運営統括",
      "起工式・地鎮祭・竣工式など神事一式の手配と進行",
    ],
    image: "/images/stage-blue.webp",
    imageAlt: "青い照明が降り注ぐ大型イベント会場のステージ全体とオペレーションブース",
  },
  {
    id: "audio-lighting",
    title: "音響設備・映像照明設備",
    shortScope: "PA音響・舞台照明・映像送出",
    description:
      "会場の広さや反響特性に最適化した音響設計と、演目の空気を引き立てる照明・映像演出を行います。ライブステージの迫力ある音づくりから、式典での明瞭なスピーチ拡声まで的確にオペレートします。",
    capabilities: [
      "屋内外PA音響システムの設計・設営・オペレーション",
      "ステージ照明・ムービングライトの演出制御",
      "大型スクリーン・プロジェクター・映像スイッチャー運用",
    ],
    image: "/images/lighting-console.webp",
    imageAlt: "照明コンソールを操作しステージのライティングを制御するテクニシャン",
  },
  {
    id: "staging",
    title: "会場設営・撤去・備品レンタル",
    shortScope: "テント・ステージ・会場備品",
    description:
      "仮設ステージやトラス構造、屋外テント、客席・控室レイアウトまで安全基準に沿って施工します。イベント用品のレンタルのみのご依頼や、短時間での設営・完全原状復帰にも対応します。",
    capabilities: [
      "仮設ステージ・トラス・屋外テントの安全設営と撤去",
      "テーブル・椅子・パーテーション・発電機などの備品レンタル",
      "動線計画に基づいた会場図面の作成と原状復帰",
    ],
    image: "/images/rigging-gear.webp",
    imageAlt: "舞台裏に整然と組まれた照明灯体、ケーブル、金属スタンドなどの現場機材",
  },
  {
    id: "casting",
    title: "キャスティング・プロモーション",
    shortScope: "司会・出演者手配・集客施策",
    description:
      "催事のトーンに合った司会者・アーティスト・パフォーマーの手配から、商業施設や展示会でのセールスプロモーション運営まで支援します。当日のアテンドや控室管理も一括で対応します。",
    capabilities: [
      "司会者・MC・アーティスト・パフォーマーのキャスティング",
      "商業施設・店頭でのセールスプロモーション企画運営",
      "出演者スケジュール調整・アテンド・現場スタッフ配置",
    ],
    image: "/images/concert-foh.webp",
    imageAlt: "ミキサー卓とモニター越しに見る華やかなライブステージと客席の風景",
  },
  {
    id: "creative",
    title: "印刷物デザイン・看板・サイン製作",
    shortScope: "ステージ看板・案内サイン・販促物",
    description:
      "ステージの大型バックパネルや横断幕、会場誘導サイン、ポスター・チラシ・プログラムなどの印刷物を一貫制作します。会場設計と同じチームが手掛けるため、空間全体で統一感のあるビジュアルに仕上がります。",
    capabilities: [
      "ステージ看板・バックパネル・横断幕の製作と現場施工",
      "会場案内サイン・誘導パネル・ブース装飾の設計製作",
      "ポスター・チラシ・パンフレット・招待状などの印刷物デザイン",
    ],
    image: "/images/control-desk.webp",
    imageAlt: "複数のモニターを前にヘッドホンを着けて本番進行を管理するディレクター",
  },
];

export const EVENT_SCENES: EventSceneItem[] = [
  {
    id: "festival",
    category: "地域・自治体催事",
    title: "屋外フェスティバル・地域イベント",
    description:
      "広場や公園での大型ステージ設営、屋外PA音響、飲食・物販テントの配置計画、来場者誘導サインまで一括で構築します。",
    deliverables: ["会場図面・保安計画", "屋外ステージ・テント設営", "PA音響・照明運用", "案内サイン製作"],
  },
  {
    id: "ceremony",
    category: "企業・団体式典",
    title: "周年記念式典・起工式・竣工式",
    description:
      "格式が求められる式典や神事において、祭壇・紅白幕・来賓席の設えから明瞭な音響、式次第の印刷物、厳粛な進行管理まで整えます。",
    deliverables: ["神事・式典会場設営", "式次第・看板製作", "スピーチ音響・映像送出", "司会手配・進行統括"],
  },
  {
    id: "sports",
    category: "スポーツ・屋外大会",
    title: "スポーツ大会・体験型イベント",
    description:
      "スタート・ゴールゲートの設置、広範囲をカバーする場内アナウンス音響、救護・運営本部テントと必要備品の手配を機動的に行います。",
    deliverables: ["本部・救護テント設営", "広域アナウンス音響", "備品レンタル一式", "横断幕・バナー施工"],
  },
  {
    id: "exhibition",
    category: "展示会・販促",
    title: "物産展・企業展示会・プロモーション",
    description:
      "ブースレイアウトからパネル施工、PRステージの音響・司会進行、集客チラシ制作まで、成果につながる展示空間を設計します。",
    deliverables: ["展示ブース・パネル施工", "PRステージ運営", "司会・スタッフ手配", "販促印刷物デザイン"],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "ヒアリング・現地視察",
    summary: "目的・予算・会場条件の確認",
    detail:
      "催事の規模、開催時期、ご予算、ご希望の業務範囲を伺います。必要に応じて現地を確認し、搬入経路や電源容量、安全面の条件を把握します。",
  },
  {
    step: 2,
    title: "企画構成・図面とお見積もり",
    summary: "実施計画と明瞭な費用提示",
    detail:
      "会場レイアウト図、音響・照明プラン、進行スケジュールとお見積もりをご提案します。一部業務や機材レンタルのみのご相談も柔軟に調整します。",
  },
  {
    step: 3,
    title: "資材手配・安全設営",
    summary: "事前準備から堅牢な現場施工",
    detail:
      "機材・備品・印刷物・看板の手配を計画通りに進め、設営当日は安全確認とリハーサルを徹底して本番を迎えられる状態に仕上げます。",
  },
  {
    step: 4,
    title: "本番運営・迅速撤収",
    summary: "時間厳守の進行と完全原状復帰",
    detail:
      "開演から終演まで各パートが連携して進行を支えます。終了後は速やかに撤去作業を行い、会場の原状復帰まで責任を持って完了します。",
  },
];
