import {XMLParser} from "fast-xml-parser";
import {getMarketQuotes} from "./haber-ai/markets";
import {getChannelTool} from "./channel-tools";

export const whatsappChannel = getChannelTool("finans-ai").channelUrl;
export const categories=["Tümü","Dövizler","Metaller","Kripto paralar","Emtialar"] as const;
export type Market={id:string;name:string;category:string;price:number|null;unit:string;change:number|null;asOf:string;source:string;url:string;note:string;history:number[]};
export type FinanceSnapshot={items:Market[];checkedAt:string};

// %100 açık ve lisans sorunu olmayan kaynaklar: Resmî TCMB XML + açık Gold-API uçları.
const openAssets: Array<[string, string, string, string, string]> = [
  ["XAU", "Ons altın", "Metaller", "USD / troy ons", "Küresel spot ons altın referansı"],
  ["XAG", "Ons gümüş", "Metaller", "USD / troy ons", "Küresel spot ons gümüş referansı"],
  ["XPT", "Platin", "Metaller", "USD / troy ons", "Küresel spot platin referansı"],
  ["XPD", "Paladyum", "Metaller", "USD / troy ons", "Küresel spot paladyum referansı"],
  ["HG", "Bakır", "Emtialar", "USD / libre", "Endüstriyel bakır referansı"],
  ["BTC", "Bitcoin", "Kripto paralar", "USD", "Açık USD kripto referans fiyatı"],
  ["ETH", "Ethereum", "Kripto paralar", "USD", "Açık USD kripto referans fiyatı"],
];

const positive=(n:unknown):n is number=>typeof n==="number"&&Number.isFinite(n)&&n>0;

async function fetchOpenMetalOrCrypto([id, name, category, unit, note]: [string, string, string, string, string]): Promise<Market> {
  const item: Market = {
    id,
    name,
    category,
    unit,
    price: null,
    change: null,
    asOf: "",
    source: "Gold API",
    url: "https://gold-api.com",
    note,
    history: [],
  };
  try {
    const r = await fetch(`https://api.gold-api.com/price/${encodeURIComponent(id)}`, {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 300 },
    });
    if (!r.ok) return item;
    const d = await r.json();
    if (positive(d?.price)) {
      item.price = d.price;
      item.asOf = typeof d?.updatedAt === "string" ? d.updatedAt : new Date().toISOString();
    }
  } catch {
    /* Unavailable asset leaves only this row empty. */
  }
  return item;
}

export async function getFinanceSnapshot():Promise<FinanceSnapshot>{
  const items:Market[]=[];
  const [base, fx] = await Promise.allSettled([
    getMarketQuotes(),
    fetch("https://www.tcmb.gov.tr/kurlar/today.xml", {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 300 },
    }).then(async (r) => {
      if (!r.ok) throw Error();
      return new XMLParser({ ignoreAttributes: false }).parse(await r.text()).Tarih_Date;
    }),
  ]);

  if (base.status === "fulfilled") {
    base.value.quotes.forEach((q, i) =>
      items.push({
        id: ["USD", "EUR", "GRAM", "SILVER"][i],
        name: q.label,
        category: i < 2 ? "Dövizler" : "Metaller",
        price: q.value,
        unit: q.unit,
        change: null,
        asOf: q.asOf,
        source: q.source,
        url: q.url,
        note: q.note ?? "",
        history: [],
      }),
    );
  } else {
    ["USD / TRY", "EUR / TRY", "Gram altın", "Gram gümüş"].forEach((name, i) =>
      items.push({
        id: ["USD", "EUR", "GRAM", "SILVER"][i],
        name,
        category: i < 2 ? "Dövizler" : "Metaller",
        price: null,
        unit: "",
        change: null,
        asOf: "",
        source: "TCMB",
        url: "https://www.tcmb.gov.tr/kurlar/today.xml",
        note: "Kaynağa ulaşılamadı",
        history: [],
      }),
    );
  }

  for (const [id, name] of [
    ["GBP", "İngiliz sterlini"],
    ["CHF", "İsviçre frangı"],
    ["JPY", "Japon yeni"],
    ["CAD", "Kanada doları"],
    ["AUD", "Avustralya doları"],
    ["SAR", "Suudi Arabistan riyali"],
    ["SEK", "İsveç kronu"],
    ["NOK", "Norveç kronu"],
    ["DKK", "Danimarka kronu"],
    ["CNY", "Çin yuanı"],
  ]) {
    const d = fx.status === "fulfilled" ? fx.value : null;
    const c = Array.isArray(d?.Currency) ? d.Currency.find((v: Record<string, unknown>) => v["@_Kod"] === id) : null;
    const rate = Number(c?.ForexSelling) / Number(c?.Unit);
    items.push({
      id,
      name: name + " / TRY",
      category: "Dövizler",
      price: positive(rate) ? rate : null,
      unit: "TL",
      change: null,
      asOf: String(d?.["@_Tarih"] ?? ""),
      source: "TCMB",
      url: "https://www.tcmb.gov.tr/kurlar/today.xml",
      note: "1 birim için resmî gösterge döviz satış kuru",
      history: [],
    });
  }

  const openRows = await Promise.all(openAssets.map(fetchOpenMetalOrCrypto));
  items.push(...openRows);

  return { items, checkedAt: new Date().toISOString() };
}
