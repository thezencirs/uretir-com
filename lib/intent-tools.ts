export const tools = [
  ["emekli","EmekliAI","Emekli zammı hesapla"],
  ["zam","ZamAI","Asgari ücret zammını karşılaştır"],
  ["memur","MemurAI","KPSS ve kamu alımlarını incele"],
  ["trafik","TrafikAI","Yola çıkış saatini planla"],
  ["indirim","İndirimAI","Sepet maliyetini karşılaştır"],
  ["oyun","OyunAI","Oyun bütçeni planla"],
  ["insaat","İnşaatAI","Yapım maliyetini hesapla"],
  ["emlak","EmlakAI","Kira ve tapu giderleri"],
  ["puan","PuanAI","Kart kampanyaları"],
  ["tesvik","TeşvikAI","Destekleri incele"],
  ["ev","EvAI","Konut ve ihale"],
  ["haber","HaberAI","Şehir gündemi"],
  ["spor","SporAI","Maç gündemi"],
  ["finans","FinansAI","Piyasa verileri"],
  ["araba","ArabaAI","Araç değerleme"],
  ["uretir","ÜretirAI","Bilgi grafiği"]
];
export function matchTool(input: string) {
  const q = input.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("ı","i");
  const i = [/emekli(?!.*promosyon)/,/asgari|zamai|maas zammi(?!.*memur)/,/kpss|memur|kamu personel|kamu isci/,/trafik|yol durumu|yol kapali|rota plan/,/indirim|fiyat gecmisi|ucuz|kupon/,/oyun|steam|epic games/];
  if (/oyun|steam|epic games/.test(q)) return tools[5];
  if (/memur/.test(q) && !q.includes("emekli")) return tools[2];
  const index = i.findIndex(r => r.test(q));
  return index < 0 ? undefined : tools[index];
}
