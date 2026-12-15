export interface WorkItem {
  id: string;
  title: string;
  category: string;
  eventDate: string;
  location: string;
  summary: string;
  scopes: string[];
  thumbnail: {
    url: string;
    alt: string;
  };
}

interface MicroCMSRawWork {
  id: string;
  title?: string;
  category?: string | string[];
  eventDate?: string;
  location?: string;
  summary?: string;
  scopes?: string | string[];
  thumbnail?: {
    url?: string;
  };
}

interface MicroCMSListResponse {
  contents?: MicroCMSRawWork[];
}

const FALLBACK_WORKS: WorkItem[] = [
  {
    id: "work-stage-lighting",
    title: "大型イベントホール ステージ照明・音響システム構築",
    category: "音響・照明",
    eventDate: "施工事例",
    location: "秋田県内",
    summary:
      "広大な屋内ホールでのステージトラス・ムービング照明の設計からPA音響、当日のテクニカルオペレーションまで一貫して担当しました。",
    scopes: ["舞台照明設計", "PA音響運用", "トラス設営"],
    thumbnail: {
      url: "/images/stage-blue.webp",
      alt: "青いステージ照明が照らす大型イベントホールの会場全体",
    },
  },
  {
    id: "work-console-operation",
    title: "周年記念式典・ステージ演出ライティング制御",
    category: "式典・演出",
    eventDate: "施工事例",
    location: "秋田市",
    summary:
      "企業・団体の記念式典において、進行台本と連動した照明プログラム作成および照明卓オペレーション、明瞭なスピーチ拡声を実施しました。",
    scopes: ["照明卓制御", "式典進行", "スピーチ音響"],
    thumbnail: {
      url: "/images/lighting-console.webp",
      alt: "ステージ照明コンソールを操作するテクニシャン",
    },
  },
  {
    id: "work-live-production",
    title: "地域音楽ライブ・コンサート 舞台袖PA・映像進行",
    category: "音楽・フェス",
    eventDate: "施工事例",
    location: "秋田県内",
    summary:
      "出演者転換の多いライブステージにて、FOH音響ミキシング、モニター環境構築、出演者アテンドとステージ進行をワンストップで支えました。",
    scopes: ["ライブPA音響", "ステージ進行", "出演者アテンド"],
    thumbnail: {
      url: "/images/concert-foh.webp",
      alt: "ミキサー卓とモニター越しに見るライブステージの現場",
    },
  },
  {
    id: "work-staging-rigging",
    title: "催事会場 機材設営・備品レンタル・安全撤収",
    category: "会場設営",
    eventDate: "施工事例",
    location: "秋田市",
    summary:
      "搬入計画から灯体・スタンド・電源配線の堅牢な設営、終演後の迅速な撤去・原状復帰まで、安全基準に沿って完遂しました。",
    scopes: ["会場設営・撤去", "機材レンタル", "保安管理"],
    thumbnail: {
      url: "/images/rigging-gear.webp",
      alt: "舞台裏に組まれた照明機材・ケーブル・金属スタンド",
    },
  },
];

function normalizeCategory(value?: string | string[]): string {
  if (Array.isArray(value)) {
    return value[0] || "施工実績";
  }
  return value?.trim() || "施工実績";
}

function normalizeScopes(value?: string | string[]): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => item.trim()).filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    return value
      .split(/[,、/]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

export async function getWorks(): Promise<{
  items: WorkItem[];
  source: "microcms" | "fallback";
}> {
  const serviceDomain = process.env.MICROCMS_SERVICE_DOMAIN?.trim();
  const apiKey = process.env.MICROCMS_API_KEY?.trim();

  if (
    !serviceDomain ||
    !apiKey ||
    serviceDomain === "your-service-domain" ||
    apiKey === "your-api-key"
  ) {
    return { items: FALLBACK_WORKS, source: "fallback" };
  }

  try {
    const endpoint = `https://${serviceDomain}.microcms.io/api/v1/works?limit=12`;
    const response = await fetch(endpoint, {
      headers: {
        "X-MICROCMS-API-KEY": apiKey,
      },
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return { items: FALLBACK_WORKS, source: "fallback" };
    }

    const data = (await response.json()) as MicroCMSListResponse;
    const contents = data.contents ?? [];

    if (contents.length === 0) {
      return { items: FALLBACK_WORKS, source: "fallback" };
    }

    const mapped: WorkItem[] = contents.map((item) => ({
      id: item.id,
      title: item.title?.trim() || "施工実績",
      category: normalizeCategory(item.category),
      eventDate: item.eventDate?.trim() || "",
      location: item.location?.trim() || "秋田県内",
      summary: item.summary?.trim() || "",
      scopes: normalizeScopes(item.scopes),
      thumbnail: {
        url: item.thumbnail?.url || "/images/stage-blue.webp",
        alt: item.title?.trim() || "施工実績の現場写真",
      },
    }));

    return { items: mapped, source: "microcms" };
  } catch {
    return { items: FALLBACK_WORKS, source: "fallback" };
  }
}
