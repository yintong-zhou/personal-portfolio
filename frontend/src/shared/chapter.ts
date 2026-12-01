const digits = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九']

// 1 -> 第一章, 12 -> 第十二章. Decorative chapter numerals (1 to 99); beyond that the plain number.
export function chapter(n: number): string {
  if (n < 1 || n > 99) return `第${n}章`
  const tens = Math.floor(n / 10)
  const ones = n % 10
  const numeral = `${tens === 0 ? '' : tens === 1 ? '十' : `${digits[tens]}十`}${digits[ones]}`
  return `第${numeral}章`
}
