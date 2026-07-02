export function getFlag(countryCode: string): string {
  const code = countryCode.toUpperCase();
  const regionalIndicators: Record<string, string> = {
    AU: "🇦🇺", AT: "🇦🇹", BE: "🇧🇪", CA: "🇨🇦", CN: "🇨🇳",
    DE: "🇩🇪", ES: "🇪🇸", FI: "🇫🇮", FR: "🇫🇷", HU: "🇭🇺",
    ID: "🇮🇩", IE: "🇮🇪", IT: "🇮🇹", JP: "🇯🇵", KR: "🇰🇷",
    MY: "🇲🇾", NL: "🇳🇱", NO: "🇳🇴", PH: "🇵🇭", PL: "🇵🇱",
    SE: "🇸🇪", SG: "🇸🇬", CH: "🇨🇭", TH: "🇹🇭", UK: "🇬🇧",
    US: "🇺🇸",
  };
  return regionalIndicators[code] ?? "🌐";
}
