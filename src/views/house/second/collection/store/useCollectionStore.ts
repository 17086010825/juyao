/*
 * @Description: 二手房源收藏
 * @Date: 2023-01-28 14:29:56
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-08 14:31:57
 * @FilePath: \juyao-business\src\views\house\second\collection\store\useCollectionStore.ts
 */
import { defineStore } from 'pinia'
import * as api from '@/api/house/otherApi'
import { houseSecondFavorites } from '@/api/house/second/operate'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'

export const useCollectionStore = defineStore('collection', () => {
  const { initEnum, enumMap } = useEnum()

  const defaultData = () => {
    return {
      expectAreaCodes: [],
      regionCodes: [],//区域选择-大区code
      areaCodes: [],//区域选择-商圈code
      villageCodes: [],//区域选择-小区code
      villageName: '',
      tungName: '',
      unitName: '',
      houseName: '',
      codeDeal: '',
      purpose: '',
      floor: '', //楼层数
      directionTypes: [], //朝向
      relatedPeople: {
        // 角色房源
        type: '',
        id: [],
      },
      // 总价区间
      priceSellSectionVO: {
        min: '',
        max: '',
      },
      SALE: null,
      priceSellType: '',
      // 面积区间
      buildAreaSectionVO: {
        min: '',
        max: '',
      },
      AREA: null,
      buildAreaType: '',
      // 单价区间
      priceAverageSectionVO: {
        min: '',
        max: '',
      },
      PRICE: null,
      priceAverageType: '',
      // 建筑年代
      buildYearType: '',
      buildYearMin: '',
      buildYearMax: '',
      YEAR: '',
      peopleType: '', //角色房源
      peopleUserId: '', //角色房源-经纪人id
      numBedroomTypes: [], //户室
      numRestRoomTypes: [], //卫生间
      enteringTimeList: [],
      fitUpTypes: [], //装修
      ownershipYears: '',
      housingTaxation: '',
      situationTypes: [], //把山
      houseTypes: [], //房源类型
      houseTagTypes: [], //标签特色
      remark: '',
      houseStateTypes: [], //房源状态
      checkStateTypes: [], //审核状态
    }
  }
  const collState = reactive({
    loading: false,
    total: 0,
    listQuery: defaultData(),
    tableData: [],
    tabList: [],
  })
  const page = reactive({
    size: 20,
    current: 1,
    favoriteId: ''
  })
  const tabList = ref([])

  // 获取收藏列表tab
  const getTab = async () => {
    const res = await api.favoriteTab()
    collState.tabList = res.data || []
    page.favoriteId = res.data[0].id
  }

  // 获取收藏列表
  const getList = async () => {
    const res = await api.collectionList({ ...page, ...collState.listQuery })
    collState.tableData = res.data || []
    collState.total = res.total
  }

  /* 获取区间数值 */
  const handleIntervalChange = (e, type) => {
    switch (type) {
      case 'SALE':
        // 售价区间
        collState.listQuery.priceSellSectionVO.min = e.min
        collState.listQuery.priceSellSectionVO.max = e.max
        collState.listQuery.SALE = e.codeName ? e.codeName : e.mixName
        collState.listQuery.priceSellType = e.code
        console.log(collState.listQuery.priceSellType, collState.listQuery.priceSellSectionVO)
        break
      case 'AREA':
        // 面积区间
        collState.listQuery.buildAreaSectionVO.min = e.min
        collState.listQuery.buildAreaSectionVO.max = e.max
        collState.listQuery.AREA = e.codeName ? e.codeName : e.mixName
        collState.listQuery.buildAreaType = e.code
        break
      case 'PRICE':
        // 单价区间
        collState.listQuery.priceAverageSectionVO.min = e.min
        collState.listQuery.priceAverageSectionVO.max = e.max
        collState.listQuery.PRICE = e.codeName ? e.codeName : e.mixName
        collState.listQuery.priceAverageType = e.code
        break
      case 'YEAR':
        // 建筑年代区间
        collState.listQuery.buildYearMin = e.min
        collState.listQuery.buildYearMax = e.max
        collState.listQuery.YEAR = e.codeName ? e.codeName : e.mixName
        collState.listQuery.buildYearType = e.code
        break
    }
  }

  /* 查询 */
  const onSearch = () => {
    page.current = 1
    getList()
  }
  /* 重置 */
  const onReset = () => {
    collState.listQuery = defaultData()
    getList()
  }

  /* 分页 */
  const handleCurrentChange = (current) => {
    page.current = current
    getList()
  }
  const sizeChange = (size) => {
    page.current = 1
    page.size = size
    getList()
  }
  // 监听审核状态
  watch(
    () => page.favoriteId,
    (nVal) => {
      getList()
    }
  )
  // 监听角色房源
  watch(
    () => collState.listQuery.relatedPeople,
    (nVal) => {
      const len = nVal.id.length
      collState.listQuery.peopleType = nVal.type
      collState.listQuery.peopleUserId = nVal.id[len - 1]
    },
    { deep: true }
  )
  // 监听区域选择
  watch(() => collState.listQuery.expectAreaCodes,
    (nVal) => {
      console.log("🚀 ~ file: useCollectionStore.ts:170 ~ watch ~ nVal:", nVal)
      collState.listQuery.regionCodes = []
      collState.listQuery.areaCodes = []
      collState.listQuery.villageCodes = []
      nVal.forEach(i => {
        i[0] ? collState.listQuery.regionCodes.push(i[0]) : ''
        i[1] ? collState.listQuery.areaCodes.push(i[1]) : ''
        i[2] ? collState.listQuery.villageCodes.push(i[2]) : ''
      })


    })

  return {
    collState,
    tabList,
    handleCurrentChange,
    sizeChange,
    onSearch,
    onReset,
    initEnum,
    enumMap,
    handleIntervalChange,
    getTab,
    page,
    getList,
  }
})
