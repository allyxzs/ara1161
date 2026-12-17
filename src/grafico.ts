// Deterministic SVG: glossary coverage hexagons per language.
import { GLOSSARY } from "./core.ts";

export function chartSVG(): string {
  const langs = ["EN", "PT", "ES"];
  let hexes = "";
  langs.forEach((lab, row) => {
    for (let i = 0; i < GLOSSARY.length; i++) {
      const cx = 120 + i * 72 + (row % 2 ? 36 : 0);
      const cy = 150 + row * 78;
      const pts: string[] = [];
      for (let k = 0; k < 6; k++) {
        const ang = (Math.PI / 3) * k + Math.PI / 6;
        pts.push((cx + 32 * Math.cos(ang)).toFixed(1) + "," + (cy + 32 * Math.sin(ang)).toFixed(1));
      }
      const fill = (i + row) % 3 === 0 ? "#22d3ee" : "#164e63";
      hexes += '<polygon points="' + pts.join(" ") + '" fill="' + fill + '" stroke="#22d3ee" stroke-width="2"/>';
    }
    hexes += '<text x="52" y="' + (156 + row * 78) + '" fill="#a5f3fc" font-family="sans-serif" font-size="17" font-weight="700">' + lab + "</text>";
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 350"><rect width="720" height="350" rx="24" fill="#04141c"/>' +
    '<text x="36" y="44" fill="#fff" font-family="sans-serif" font-size="24" font-weight="700">ARA 1161 · Pregnancy Guide</text>' +
    '<text x="36" y="72" fill="#67e8f9" font-family="sans-serif" font-size="15">' + GLOSSARY.length + ' plain-language terms in EN / PT / ES</text>' +
    hexes + "</svg>\n";
}
