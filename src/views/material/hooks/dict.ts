/*
 * @Description: 装修相关枚举
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2021-12-29 14:09:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-10 16:05:10
 */

export default {
  // 二级分类名称：轻辅人工预算单
  detailType: {
    1: '轻工辅料',
    2: '运费项',
    3: '人工费',
    4: '工种合计',
  },
  auditCondition: {
    0: 'wait', // '已保存',
    1: 'warning', // '提交待审核',
    2: 'complete', // '文员全部通过',
    3: 'fail', // '文员驳回',
    4: 'complete', // '工程经理通过',
    5: 'fail', // '工程经理驳回',
    6: 'complete', // '行政经理通过',
    7: 'fail', // '行政经理驳回'
  },
  // 主材退料单
  mainRefund: {
    0: 'wait', // '已保存',
    1: 'warning', // '提交待审核',
    2: 'complete', // '审核通过',
    3: 'fail', // '驳回',
    4: 'warning', // '反审核',
    9: 'fail', // '作废',
  },
  // 轻辅预付款单
  lightBeforePayment: {
    0: 'wait', // '已保存',
    1: 'warning', // '提交待审核',
    2: 'complete', // '行政经理审核通过',
    3: 'fail', // '驳回',
    4: 'complete', // '财务审核通过',
    5: 'fail', // '财务审核驳回',
    6: 'complete', // 已付款
    7: 'fail',
    9: 'wait', // '已冲账',
  },
  // 轻辅收料单
  lightReceipt: {
    0: 'wait', // '已保存'
    1: 'warning', // 待审核
    2: 'complete', // 审核通过
    3: 'fail', // 监理已驳回
    4: 'complete', // 文员已审核
    5: 'fail', // 文员已驳回
    8: 'complete', // 行政经理已审核
    9: 'fail', // 行政经理已驳回
    10: 'fail', // 废弃
  },
  // 运输费付款单
  lightFreight: {
    0: 'wait', // '已保存',
    1: 'warning', // '提交待审核',
    2: 'complete', // '行政经理审核通过',
    3: 'fail', // '行政经理驳回',
    4: 'complete', // '财务审核通过',
    5: 'fail', // '财务审核驳回',
    9: 'complete', // 已付款
  },
  // 运输费付款单-种类
  lightFreightKind: {
    0: '上楼费',
    1: '运费',
  },
  // 轻辅退料单
  lightRefund: {
    0: 'wait', // '已保存',
    1: 'warning', // '提交待审核',
    2: 'complete', // '文员审核通过',
    3: 'fail', // '驳回',
    4: 'complete', // '生成退料收款单',
    10: 'fail', // '已废弃',
  },
  // 调拨单
  transferMaterial: {
    0: 'wait', // '已保存',
    1: 'warning', // '调出确认',
    2: 'complete', // '调入确认',
    4: 'fail', // 驳回
  },
}
