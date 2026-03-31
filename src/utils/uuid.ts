/*
 * @Author: zengxianghui
 * @Date: 2022-09-02 16:07:45
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-03 10:55:29
 * @Description:
 * @Version: 1.0
 */
const hexList: string[] = []
for (let i = 0; i <= 15; i++) {
  hexList[i] = i.toString(16)
}

export function buildUUID(): string {
  let uuid = ''
  for (let i = 1; i <= 36; i++) {
    if (i === 9 || i === 14 || i === 19 || i === 24) {
      uuid += '-'
    } else if (i === 15) {
      uuid += 4
    } else if (i === 20) {
      uuid += hexList[(Math.random() * 4) | 8]
    } else {
      uuid += hexList[Math.trunc(Math.random() * 16)]
    }
  }
  return uuid.replace(/-/g, '')
}

let unique = 0
export function buildShortUUID(prefix = ''): string {
  const time = Date.now()
  const random = Math.floor(Math.random() * 1000000000)
  unique++
  return `${prefix}_${random}${unique}${String(time)}`
}
// 生成年份期间
export const generateDuration = (startYear = 2021, year = 5) => {
  if (typeof startYear !== 'number' && `${startYear}`.length !== 4) throw new Error('请输入正确的年份')

  if (typeof year !== 'number') throw new Error('year type is Number')

  const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  const yearArr = []
  for (let i = 0; i < year; i++) {
    yearArr.push({
      value: startYear + i,
      label: startYear + i,
      children: months.map((v) => ({
        value: v,
        label: `${v}期`,
      })),
    })
  }

  return yearArr
}

let urlAlphabet = 'useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict'

export const nanoid = (size = 21) => {
  let id = ''
  // A compact alternative for `for (var i = 0; i < step; i++)`.
  let i = size
  while (i--) {
    // `| 0` is more compact and faster than `Math.floor()`.
    id += urlAlphabet[(Math.random() * 64) | 0]
  }
  return id
}
