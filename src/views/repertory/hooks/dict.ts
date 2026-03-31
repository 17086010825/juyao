/*
 * @Description:
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-05-31 13:47:40
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-11-07 15:34:25
 */
// 进销存审核状态
const checkStatus = {
  2: '待审核',
  3: '已审核',
  4: '作废',
}

// 出库类型枚举
const outStoreStatus = {
  1: '领用',
  2: '盈亏',
  3: '报损',
  4: '赠送',
  5: '现金',
  6: '变现',
  7: '摊销',
}

const profitDict = {
  1: '盘盈',
  2: '盘平',
  3: '盘亏',
}

export { checkStatus, outStoreStatus, profitDict }
