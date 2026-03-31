/*
 * @Description: 二手房源列表：有效房源Tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-02 18:11:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-07 13:22:12
 */
import type { Ref } from 'vue'
import type * as SecondHouseType from '@/views/house/second/list/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/second/list'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'house_second_valid'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabEnable = () => {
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
      peopleType: 1,
      // 角色房源-人员
      peopleUserId: null,
      // 角色房源-人员(格式化用)
      peopleUserIds: [],
      // 户室
      numBedroomTypes: [],
      // 售价区间-总价
      priceSellType: null,
      priceSellSectionVO: null as SecondHouseType.SearchMixType,
      PRICE_SELL_TYPE: null,
      // 面积区间
      buildAreaType: null,
      buildAreaSectionVO: null as SecondHouseType.SearchMixType,
      BUILD_SELL_TYPE: null,
      // 房屋用途
      purpose: null,
      // 房屋类型
      houseTypes: [],
      // 单价区间
      priceAverageType: null,
      priceAverageSectionVO: null as SecondHouseType.SearchMixType,
      PRICE_AVERAGE_TYPE: null,
      // 楼层区间
      floorType: null,
      floor: null as SecondHouseType.SearchMixType,
      FLOOR_TYPE: null,
      // 卫生间数
      numRestRoomTypes: [],
      // 朝向选择
      directionTypes: [],
      // 楼层选择
      // floorType,
      // 装修状况
      fitUpTypes: [],
      // 建筑年代
      buildYearType: null,
      // 录入日期
      enteringTimeList: [],
      // 房源税费
      housingTaxation: null,
      // 把山临街
      situationTypes: [],
      // 产权年限
      ownershipYears: null,
      // 标签特色
      houseTagTypes: [],
      // 备注筛选
      remark: null,
      // 房源状态
      houseStateTypes: [],
      // 审核状态
      checkStateTypes: [],
      // 维护状态
      flagStatus: 'all',
      // 本人维护
      flagMy: false,
      // 本店维护
      flagShop: false,
    }
  }

  const tabEnableState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as SecondHouseType.TabEnableSearch,
    // 房屋类型枚举
    houseTypeEnum: [],
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabEnableState.maxHeight = unref(height)
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
    tabEnableState.houseTypeEnum = enumMap.value['HouseTypeEnum']
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    tabEnableState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabEnableState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabEnableState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabEnableState.search = defaultSearchParams()
  }

  /**
   * 处理
   *
   * @param {*} row
   * @param {*} type
   */
  function handleIntervalChange(row, type) {
    switch (type) {
      // 售价区间
      case 'PRICE_SELL_TYPE':
        tabEnableState.search.priceSellType = row.code
        tabEnableState.search.priceSellSectionVO = { min: row.min, max: row.max }
        tabEnableState.search.PRICE_SELL_TYPE = row.code ? row.codeName : row.mixName
        break
      // 面积区间
      case 'BUILD_SELL_TYPE':
        tabEnableState.search.buildAreaType = row.code
        tabEnableState.search.buildAreaSectionVO = { min: row.min, max: row.max }
        tabEnableState.search.BUILD_SELL_TYPE = row.code ? row.codeName : row.mixName
        break
      // 单价区间
      case 'PRICE_AVERAGE_TYPE':
        tabEnableState.search.priceAverageType = row.code
        tabEnableState.search.priceAverageSectionVO = { min: row.min, max: row.max }
        tabEnableState.search.PRICE_AVERAGE_TYPE = row.code ? row.codeName : row.mixName
        break
      // 楼层区间
      case 'FLOOR_TYPE':
        tabEnableState.search.floorType = row.code
        tabEnableState.search.floor = { min: row.min, max: row.max }
        tabEnableState.search.FLOOR_TYPE = row.code ? row.codeName : row.mixName
        break
    }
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
   * 本人、本店状态变更时,立即查询房源列表
   */
  function handleListSearchChanged() {
    tabEnableState.search.flagMy = tabEnableState.search.flagStatus === 'flagMy'
    tabEnableState.search.flagShop = tabEnableState.search.flagStatus === 'flagShop'
    tabEnableState.search.current = 1
    getList()
  }

  function handleOpenTransferDialog() {
    //
  }

  /**
   * 转移房源前校验密码
   * @param {*} form
   * @param {*} openDialog
   * @param {*} closeDialog
   */
  function handleSubmitTransferValidate(form, openDialog, closeDialog) {
    // TODO:后端缺密码验证接口
    // const res: any = await api.validatePassword()
    // const isEnable = res.data
    // if (true) {
    closeDialog('TransferPasswordValidateDialog')
    openDialog('TransferSecondHousingDialog')
    // }
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabEnableState.search)
    const res: any = await api.secondHouseTabEnable(tabEnableState.search)
    tabEnableState.tableData = res?.data || []
    tabEnableState.total = res?.total || 0
  }

  /**
   * 更新列表配置项
   * @param {TableColumnsType[]} columnsList
   */
  const requestColumnsChange = async (columnsList: TableColumnsType[]) => {
    console.log('params:', columnsList)
    await columnApi.updateMenuColumns(TABLE_COLUMNS_TYPE, columnsList)
    ElMessage.success('操作成功!')
    initColumns()
    getList()
  }

  /**
   * 根据房屋用途获取房屋类型枚举
   */
  const requestHouseTypesByPurpose = async (params: SecondHouseType.HouseTypeEnum) => {
    const res: any = await api.getHouseTypesByPurpose(params)
    tabEnableState.houseTypeEnum = res.data || []
  }

  return {
    enumMap,
    columnList,
    tabEnableState,
    initEnums,
    initColumns,
    setMaxHeight,
    getList,
    requestColumnsChange,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    handleIntervalChange,
    requestHouseTypesByPurpose,
    formatHouseTags,
    handleListSearchChanged,
    handleOpenTransferDialog,
    handleSubmitTransferValidate,
  }
}

export default useTabEnable
