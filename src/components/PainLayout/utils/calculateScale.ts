/*
 * @Author: bowen
 * @Date: 2022-11-25 14:50:54
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-25 15:17:35
 * @Description: 计算倍率
 */
const calculateScale = (scale: number) => {
  const baseScale = 1
  let finaleScale = 0
  if (scale === 1) {
    finaleScale = baseScale
  } else if (scale > 1) {
    finaleScale = (baseScale * 10 + scale * 10 - 1 * 10) / 10
  } else if (scale < 1) {
    finaleScale = (baseScale * 10 + scale * 10 - 1 * 10) / 10
  }

  return finaleScale
}

export default calculateScale
