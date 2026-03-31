/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-10-09 14:54:19
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-10-09 14:54:21
 * @FilePath: \juyao-platform\src\utils\build.ts
 * @Description: 楼盘字典
 */

/**
 * 根据进制权限判断权限-小区列表
 * empty(0,  "空"),
 * preview(1,  "查看"), //1
 * update(1<<1,  "新增"),//2
 * replace(1<<2, "修改、编辑"),//4
 * delete(1<<3,  "删除"),//8
 * off_the_shelf(1<<4,  "启动座栋"),//16
 */

export const villageAuth = (w, number) => {
  const list = []
  for (let i = 1; ; i++) {
    const x = w >> i
    const y = x << i
    if (w !== y) {
      list.push(w - y)
      w = y
    }
    if (y === 0) {
      break
    }
  }
  return list.includes(number)
}
