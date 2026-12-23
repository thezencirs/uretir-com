export type PropertySource={id:string;name:string;origin:string;kind:"MARKETPLACE"|"PUBLIC_NOTICE"|"PUBLIC_AUCTION";trustScore:number;requiresAgreement:boolean;detailPatterns:RegExp[];seedUrls:string[]};
// Yalnızca kamuya açık resmî kamu ihale ve hazine taşınmaz portalları (sıfır telif / sıfır üçüncü parti ilan kazıma).
export const propertySources:PropertySource[]=[
{id:"ilan-gov",name:"ilan.gov.tr",origin:"https://www.ilan.gov.tr",kind:"PUBLIC_NOTICE",trustScore:100,requiresAgreement:false,detailPatterns:[/\/ilan\/\d+\/emlak-/i],seedUrls:["https://medya.ilan.gov.tr/widgets/189ea3f0-b4dc-4026-bbe5-bbbe3d5f890a.html","https://www.ilan.gov.tr"]},
{id:"uyap-esatis",name:"UYAP e-Satış",origin:"https://esatis.uyap.gov.tr",kind:"PUBLIC_AUCTION",trustScore:100,requiresAgreement:false,detailPatterns:[/\/pp\/index\.jsp\?[^#]*kayitId=/i,/kayitId=/i,/ihale/i,/tasinmaz/i,/taşınmaz/i,/dosya/i],seedUrls:["https://esatis.uyap.gov.tr/pp/index.jsp"]},
{id:"milli-emlak",name:"Milli Emlak",origin:"https://www.milliemlak.gov.tr",kind:"PUBLIC_AUCTION",trustScore:100,requiresAgreement:false,detailPatterns:[/ihale/i,/tasinmaz/i,/taşınmaz/i,/sat/i],seedUrls:["https://www.milliemlak.gov.tr"]}
];
export function enabledPropertySources(){return propertySources.filter(s=>!s.requiresAgreement);}
