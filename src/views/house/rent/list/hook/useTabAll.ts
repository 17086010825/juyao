/*
 * @Description: 租赁房源列表：全部Tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-02 18:11:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-17 11:10:28
 */
import type { Ref } from 'vue'
import type * as RentHouseType from '@/views/house/rent/list/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/rent/list'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'house_lease_all'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabAll = () => {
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
      // 付款周期
      payPeriod: [],
      // 租期选择
      leaseType: [],
      // 角色房源-人员(格式化用)
      peopleUserIds: [],
      // 户室
      numBedroomTypes: [],
      // 租金区间
      monthRentType: null,
      monthRentSectionVO: null as RentHouseType.SearchMixType,
      PRICE_RENT_TYPE: null,
      // 面积区间
      buildAreaType: null,
      buildAreaSectionVO: null as RentHouseType.SearchMixType,
      BUILD_AREA_TYPE: null,
      // 出租方式
      leaseWay: null,
      // 入住时间
      canInDate: null,
      // 房屋用途
      purpose: null,
      // 卫生间数
      numRestRoomTypes: [],
      // 朝向选择
      directionTypes: [],
      // 楼层选择
      floorType: null,
      floor: null as RentHouseType.SearchMixType,
      FLOOR_TYPE: null,
      // 装修状况
      fitUpTypes: [],
      // 建筑年代
      buildYearType: null,
      // 录入日期
      enteringTimeList: [],
      // 标签特色
      houseTagTypes: [],
      // 备注筛选
      remark: null,
      // 房源状态
      houseStateTypes: [],
      // 审核状态
      checkStateTypes: [],
      // 房屋配套
      houseMatchingCodes: [],
    }
  }

  const tabAllState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as RentHouseType.TabAllSearch,
    // 房屋类型枚举
    houseTypeEnum: [],
    // 房屋配套
    houseMatingEnum: [],
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabAllState.maxHeight = unref(height)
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
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    tabAllState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabAllState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabAllState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabAllState.search = defaultSearchParams()
  }

  /**
   * 处理
   *
   * @param {*} row
   * @param {*} type
   */
  function handleIntervalChange(row, type) {
    console.log(
      '🚀 ~ file: useTabAll.ts:169 ~ handleIntervalChange ~ row, type:',
      row,
      type,
    )
    switch (type) {
      // 租金区间
      case 'PRICE_RENT_TYPE':
        tabAllState.search.monthRentType = row.code
        tabAllState.search.monthRentSectionVO = { min: row.min, max: row.max }
        tabAllState.search.PRICE_RENT_TYPE = row.code
          ? row.codeName
          : row.mixName
        break
      // 面积区间
      case 'BUILD_AREA_TYPE':
        tabAllState.search.buildAreaType = row.code
        tabAllState.search.buildAreaSectionVO = { min: row.min, max: row.max }
        tabAllState.search.BUILD_AREA_TYPE = row.code
          ? row.codeName
          : row.mixName
        break
      // 楼层区间
      case 'FLOOR_TYPE':
        tabAllState.search.floorType = row.code
        tabAllState.search.floor = { min: row.min, max: row.max }
        tabAllState.search.FLOOR_TYPE = row.code ? row.codeName : row.mixName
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
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabAllState.search)
    const res: any = await api.pageAllData(tabAllState.search)
    tabAllState.tableData = res?.data || []
    tabAllState.total = res?.total || 0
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
   * 根据房屋用途获取房屋配套枚举
   */
  const requestHouseTypesByPurpose = async (
    params: RentHouseType.HouseTypeEnum,
  ) => {
    const res: any = api.queryRentEnums(params)
    tabAllState.houseMatingEnum = res.data || []
  }

  return {
    enumMap,
    columnList,
    tabAllState,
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
  }
}

export default useTabAll
