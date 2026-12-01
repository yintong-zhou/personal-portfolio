import { expect, it } from 'vitest'
import { chapter } from './chapter'

it('writes chapter numerals', () => {
  expect([1, 9, 10, 11, 12, 20, 21, 99].map(chapter)).toEqual(['第一章', '第九章', '第十章', '第十一章', '第十二章', '第二十章', '第二十一章', '第九十九章'])
})
