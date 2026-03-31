/*
 * @Description: 选择新房楼盘 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-30 10:41:21
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-30 11:15:16
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()
const useCheckBuildDialog = () => {
  // 基础信息
  const defaultSearchParams = () => {
    return {
      id: null,
      current: 1,
      size: 10,
      // 区域
      regionAndAreaCodes: [],
      // 楼盘名称
      villageName: null,
      // 单价
      priceType: null,
      priceSectionVO: null,
      PRICE_TYPE: null,
      // 面积
      areaType: null,
      areaSectionVO: null,
      AREA_TYPE: null,
      // 居室
      roomCodes: [],
      // 开盘时间
      openDateList: [],
      // 交房日期
      deliveryTimeList: [],
    }
  }

  const checkBuildDialog = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.BuildingSearch,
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
    checkBuildDialog.maxHeight = unref(height)
  }

  /**
   * 搜索
   */
  function handleSearch() {
    checkBuildDialog.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    checkBuildDialog.search = defaultSearchParams()
  }

  // 区间组件格式化
  const handleIntervalChange = (row, type) => {
    switch (type) {
      // 单价区间
      case 'PRICE_TYPE':
        checkBuildDialog.search.priceType = row.code
        checkBuildDialog.search.priceSectionVO = { min: row.min, max: row.max }
        checkBuildDialog.search.PRICE_TYPE = row.code ? row.codeName : row.mixName
        break
      // 面积区间
      case 'AREA_TYPE':
        checkBuildDialog.search.areaType = row.code
        checkBuildDialog.search.areaSectionVO = { min: row.min, max: row.max }
        checkBuildDialog.search.AREA_TYPE = row.code ? row.codeName : row.mixName
        break
    }
  }

  /**
   * 关闭 选择新房楼盘
   */
  function closeCheckBuildingDialog(emits) {
    emits('close')
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::', checkBuildDialog.search)
    const res: any = await api.getNewHouseListNotPage(checkBuildDialog.search)
    checkBuildDialog.tableData = res?.data || []
    checkBuildDialog.total = res.total || 0
    // matchState.total = res?.total || 0a
    // matchState.tableData = [
    //   {
    //     id: '1',
    //     url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    //     title: '长春国际影城',
    //     JS: '2/3/4/6+室',
    //     JMMin: '90',
    //     JMMax: '100',
    //     QY: '长春市-二道区-阳光华尔街去B区',
    //     DJMin: '9280',
    //     DJMax: '12900',
    //   },
    // ]
  }

  return {
    checkBuildDialog,
    initEnums,
    enumMap,
    setMaxHeight,
    getList,
    handleSearch,
    handleReset,
    handleIntervalChange,
    closeCheckBuildingDialog,
  }
}

export default useCheckBuildDialog
