const CHOSUNG_LIST = [
  "ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ",
  "ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"
];

const DISPLAY_CHOSUNG = ["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];

export function getChosung(char: string): string {
  const code = char.charCodeAt(0) - 0xac00;
  if (code < 0 || code > 11171) return "";
  return CHOSUNG_LIST[Math.floor(code / 588)];
}

export function getFirstChosung(term: string): string {
  if (!term) return "";
  return getChosung(term[0]);
}

export function matchChosung(term: string, query: string): boolean {
  if (query.length > term.length) return false;
  for (let i = 0; i < query.length; i++) {
    if (getChosung(term[i]) !== query[i]) return false;
  }
  return true;
}

export function isChosungOnly(str: string): boolean {
  return /^[ㄱ-ㅎ]+$/.test(str);
}

export { DISPLAY_CHOSUNG };
