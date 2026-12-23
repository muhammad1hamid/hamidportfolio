// Google’s supported regions (https://aistudio.google.com/docs/available-regions).
const supported = new Set(
  `
  AD AE AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF
  BG BH BI BJ BL BM BN BO BQ BR BS BT BW BZ CA CC CD CF CG CH
  CI CK CL CM CO CR CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG
  EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM
  GN GQ GR GS GT GU GW GY HM HN HR HT HU ID IE IL IM IN IO IQ
  IS IT JE JM JO JP KE KG KH KI KM KN KR KW KY KZ LA LB LC LI
  LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MN MP MR MS MT
  MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA
  PE PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RW SA SB SC
  SD SE SG SH SI SK SL SM SN SO SR SS ST SV SY SZ TC TD TG TH
  TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE
  VG VI VN VU WF WS XK YE ZA ZM ZW
`
    .trim()
    .split(/\s+/),
);

// The Gemini API terms require paid services for the EEA, Switzerland and the UK.
const paidOnly = new Set(
  "AT AX BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MT NL NO PL PT RO SE SI SK".split(
    " ",
  ),
);

export function allowedGeminiRegion(env, headers) {
  // npm start binds to loopback. Vercel supplies the country for public requests.
  if (env.VERCEL !== "1") return true;
  const country = headers.get("x-vercel-ip-country")?.toUpperCase();
  return (
    supported.has(country) &&
    (env.GEMINI_PAID_PROJECT === "true" || !paidOnly.has(country))
  );
}
