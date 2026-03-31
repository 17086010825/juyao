/*
 * @Description:
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-05 15:29:11
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-06 13:07:35
 */

/**
 * 根据进制权限判断权限-装修
 * empty(0, 0, "空"),
 * details(1, 1, "查看"),
 * submit(1<<1, 1, "提交"),//2
 * delete(1<<2, 1, "删除"),//4
 * close(1<<3, 1, "关闭"),//8
 * audit(1<<4, 2, "审核"),//16
 * reject(1<<5, 2, "驳回"),//32
 * noaudit(1<<6, 2, "反审核"),//64
 * add(1<<7,1,"新增"),//128
 * edit(1<<8,1,"修改/编辑"),//256
 * edit_backout(1<<9,1,"撤销修改"),//512
 * payment(1<<10,1,"出纳付款"),//1024
 * beginning(1<<11,1,"期初"),//2048
 * surrender(1<<12,1,"缴纳"),//4096
 * expenditure(1<<13,1,"支出"),//8192
 * cashier_payment(1<<14,1,"出纳收款"),//16384
 * confirm(1<<15,1, "确认"),//32768
 * back_confirm(1<<16,1,"反确认"),//65536
 * history(1<<17,1,"查看历史"),//131072
 * first_payment(1<<18,1,"付首款"),//262144
 * end_payment(1<<19,1,"付尾款"),//524288
 * add_cost(1<<20,1,"添加费用");//1048576
 * @param {*} Object
 * @param {*} number
 * @returns
 */
export const getHexAuth = (w, number) => {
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
