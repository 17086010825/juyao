/*
 * @Description: 匹配二手房源 TODO:改革名? @zxh
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-24 16:56:08
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-02 14:48:07
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()
const useSecondMatchDialog = () => {
  // 基础信息
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 12,
      // 特色
      TS: [],
      // 总价
      ZJCode: null,
      ZJMix: null,
      ZJ: null,
      // 区域
      QY: null,
      // 面积
      MJCode: null,
      MJMix: null,
      MJ: null,
      // 居室
      JS: [],
      // 用途
      YT: [],
      // 朝向
      CX: [],
      // 房屋情况
      FWQK: [],
      //楼层
      LC: [],
      // 装修
      ZX: [],
      // 建筑年代
      JZNDCode: null,
      JZNDMix: null,
      JZND: null,
      // 有无钥匙
      YWYS: null,
      // VIP
      VIP: null,
      // 维护人
      WHRS: [],
      WHR: [],
      // 房源搜索
      FYSS: null,
    }
  }

  const matchState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.SecondMatchSearch,
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    matchState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    matchState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    matchState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    matchState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    matchState.search = defaultSearchParams()
  }

  /**
   * 关闭 楼盘匹配
   */
  function closeSecondMatchDialog(emits) {
    emits('close')
  }

  const handleIntervalChange = (row, type) => {
    console.log('row:::::', row)
    console.log('type:::::', type)
    switch (type) {
      case 'ZJ':
        matchState.search.ZJCode = row.code
        matchState.search.ZJMix = { min: row.min, max: row.max }
        matchState.search.ZJ = row.code ? row.codeName : row.mixName
        break
      case 'MJ':
        matchState.search.MJCode = row.code
        matchState.search.MJMix = { min: row.min, max: row.max }
        matchState.search.MJ = row.code ? row.codeName : row.mixName
        break
      case 'JZND':
        matchState.search.JZNDCode = row.code
        matchState.search.JZNDMix = { min: row.min, max: row.max }
        matchState.search.JZND = row.code ? row.codeName : row.mixName
        break
    }
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::', matchState.search)
    const res: any = await api.getSecondHouseList(matchState.search)
    matchState.tableData = res?.data || []
    matchState.total = res?.total || 0
  }

  return {
    matchState,
    initEnums,
    enumMap,
    handleCurrentChange,
    handleSizeChange,
    setMaxHeight,
    getList,
    handleSearch,
    handleReset,
    handleIntervalChange,
    closeSecondMatchDialog,
  }
}

export default useSecondMatchDialog
