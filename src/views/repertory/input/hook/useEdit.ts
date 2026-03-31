import * as api from '@/api/inAndOutManagement'
import { errorMessage, successMessage } from '@/utils/message'

/**
 * @Path src\views\repertory\input\hook\useEdit.ts
 * @Description 操作功能 （新增 修改 删除 审核 反审核 付款 作废）
 * @verson: 1.0
 * @Author: wudongyu
 * @LastDate: 2022-11-27  09:44
 * @LastEditors: dongyu.wu
 * @Date:  2022-11-27  09:44
 */

export const useEdit = (data: any, getInStoreList, validateParams) => {
  /**
   * @desc 勾选/反选列表复选框触发 更新当前已选中的table行
   * @param row
   */
  function onSelectionChange(row) {
    data.checkedRow = row
  }

  /**
   * @desc 删除
   */
  async function onDelete() {
    const ids = data.checkedRow.map((i) => i.id)
    if (ids.some((v) => !v)) {
      errorMessage('请保存后再删除!')
      return
    }

    const { currentDetailPage } = data
    await api.deleteInStore({ data: data.checkedRow.map((e) => ({ id: e.id, version: e.version })) })
    successMessage('删除成功')
    // 删除记录时，根据返回数据停留在当前页
    if (currentDetailPage > 1) data.currentDetailPage--
    getInStoreList()
  }

  /**
   * @desc 审核
   */
  async function onApprove() {
    await api.approveInStore({ id: data.currentInStoreId, version: data.version })
    successMessage('提交成功')
    getInStoreList()
  }
  /**
   * @desc 反审核
   */
  async function onAdverse() {
    await api.adverseInStore({ id: data.currentInStoreId, version: data.version })
    successMessage('操作成功')
    getInStoreList()
  }

  /**
   * @desc 作废
   */
  async function onInvalid() {
    await api.invalidInStore({ id: data.currentInStoreId, version: data.version })

    successMessage('操作成功')
    data.currentPage = 1
    getInStoreList()
  }

  /**
   * @desc 要更新/保存的数据
   */
  function getSaveData() {
    const details = data.tableData
      .filter((item) => item.goodsId)
      .map((item) => ({
        id: item.id,
        amount: Number(item.amount || 0),
        batchNo: item.batchNo,
        goodsCode: item.goodsCode,
        goodsId: item.goodsId,
        houseId: item.houseId,
        number: item.number,
        price: Number.isNaN(item.price) ? null : item.price,
        remark: item.remark,
      }))

    const { currentInStoreId, addNumber, inMode, supplierId } = data
    return {
      details,
      id: currentInStoreId, // 列表id
      inCode: addNumber,
      inMode,
      supplierId,
      version: data.version,
    }
  }

  /**
   * @desc 新增
   */
  function saveInStore() {
    const params = getSaveData()
    if (!validateParams(params)) return
    return api.saveInStore(params).then((res) => {
      data.canSave = true
      successMessage('操作成功！')
      data.clearFlag = true
      nextTick(() => {
        data.clearFlag = false
      })
      data.currentPage = 1
      data.currentDetailPage = 1
      getInStoreList()
    })
  }

  /**
   * @desc 修改
   * @param params
   */
  async function updateInStore() {
    const params = getSaveData()
    if (!validateParams(params)) return
    const res = await api.updateInStore(params)
    data.canSave = true
    successMessage('提交成功')
    data.clearFlag = true
    nextTick(() => {
      data.clearFlag = false
    })
    data.currentPage = 1
    data.currentDetailPage = 1
    getInStoreList()
    return res
  }

  return {
    onSelectionChange,
    onAdverse,
    onInvalid,
    onApprove,
    onDelete,

    saveInStore,
    updateInStore,
  }
}
