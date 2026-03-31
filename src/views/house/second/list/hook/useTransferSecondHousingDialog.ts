/*
 * @Description: 二手房源 转移房源 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-06 15:14:54
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-06 20:00:21
 * @FilePath: \juyao-platform\src\views\house\second\list\hook\useTransferSecondHousingDialog.ts
 */
import type { Ref } from 'vue'
import type * as SecondHouseType from '@/views/house/second/list/types'
import * as api from '@/api/house/second/list'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const useTransferSecondHousingDialog = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 区域
      area: [],
      // 大区
      regionCodes: [],
      // 商圈
      areaCodes: [],
      // 小区
      villageCodes: [],
      // 小区名称
      villageName: null,
      // 座栋号
      tungName: null,
      // 单元号
      unitName: null,
      // 房号
      houseName: null,
      // 房源编号
      codeDeal: null,
      // 角色房源-类型
      peopleType: null,
      // 角色房源-人员
      peopleUserId: null,
      // 角色房源-人员(格式化用)
      peopleUserIds: [],
    }
  }
  const transferDialogState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as SecondHouseType.TransferListSearch,
    checkedList: [],
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    transferDialogState.maxHeight = unref(height)
  }

  /**
   * 关闭dialog
   * @param {(number | Ref<number>)} height
   */
  function closeTransferSecondHousingDialog(emits) {
    emits('close')
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    transferDialogState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    transferDialogState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    transferDialogState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    transferDialogState.search = defaultSearchParams()
  }

  /**
   * 格式化特色标签
   * @param {string[]} tagNames
   * @return {*}
   */
  function formatHouseTags(tagNames: any) {
    if (!tagNames || tagNames?.length === 0) return []
    return tagNames?.split(',')
  }

  /**
   * 勾选表格数据
   * @param {Array<CustomerType.TableRow>} selection
   * @param {CustomerType.TableRow} row
   */
  function handleSelect(selection: Array<SecondHouseType.TableRow>, row: SecondHouseType.TableRow) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.id).includes(row.id)) {
      transferDialogState.checkedList.push(row.id)
    } else {
      const removeIndex = transferDialogState.checkedList.findIndex((v) => v.id === row.id)
      transferDialogState.checkedList.splice(removeIndex, 1)
    }
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', transferDialogState.search)
    const res: any = await api.secondHouseTransferList(transferDialogState.search)
    transferDialogState.tableData = res?.data || []
    transferDialogState.total = res?.total || 0
  }

  return {
    enumMap,
    transferDialogState,
    initEnums,
    setMaxHeight,
    getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    formatHouseTags,
    handleSelect,
    closeTransferSecondHousingDialog,
  }
}

export default useTransferSecondHousingDialog
