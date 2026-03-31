/*
 * @Author: bowen
 * @Date: 2022-11-29 14:02:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-12 09:21:28
 * @Description: file content
 */

// // 设置 当前区域名称
// const text = new PIXI.Text('客厅', {
//   fontSize: 14,
//   fill: 0x000000,
//   align: 'center',
// });
// text.position.set(
//   currentWallInstanceBounds.x + currentWallInstanceBounds.width / 2,
//   currentWallInstanceBounds.y + currentWallInstanceBounds.height / 2
// );
// text.anchor.set(0.5);
// currentWallInstance.value.addChild(text);

// // 计算面积
// const area = (currentWallInstanceBounds.width / 100 * currentWallInstanceBounds.height / 100).toFixed(2)

// const areaText = new PIXI.Text(area+'m²', {
//   fontSize: 14,
//   fill: 0x000000,
//   align: 'center',
// });
// areaText.position.set(
//   currentWallInstanceBounds.x + currentWallInstanceBounds.width / 2,
//   currentWallInstanceBounds.y + currentWallInstanceBounds.height / 2  + 48
// );
// areaText.anchor.set(0.5);
// currentWallInstance.value.addChild(areaText);

//生成n位数字字母混合字符串
export function generateMixed(n: number) {
  const chars = [
    '0',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
  ]
  let res = ''
  for (let i = 0; i < n; i++) {
    const id = Math.floor(Math.random() * 36)
    res += chars[id]
  }
  return res
}
