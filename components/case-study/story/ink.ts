// dark text on light colours and the other way round
export function inkOn(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const light = ((n >> 16) & 255) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11;
  return light > 150 ? "#111111" : "#ffffff";
}
