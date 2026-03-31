/*
 * @Description: 选择租房房源 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-30 13:45:29
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-15 14:01:57
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()

const useCheckRentHouseDialog = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 区域
      area: [],
      regionCodes: [],
      areaCodes: [],
      villageCodes: [],
      // 租金区间
      monthRentType: null,
      monthRentSectionVO: null,
      MONTH_RENT_TYPE: null,
      // 面积区间
      buildAreaType: null,
      buildAreaSectionVO: null,
      BUILD_AREA_TYPE: null,
      // 户室
      numBedroomTypes: [],
      // 小区名称
      villageName: null,
      // 房源编号
      codeDeal: null,
      // 房屋配套
      houseMatchingCodes: [],
      // 维护人
      relatedPeopleType: null,
      relatedPeopleValue: [],
      relatedPeople: null,
    }
  }

  const checkState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as CustomerType.CheckRentHouseSearch,
    houseList: [],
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
    checkState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    checkState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    checkState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    checkState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    checkState.search = defaultSearchParams()
  }

  /**
   * 关闭 弹窗
   */
  function closeCheckRentHouseDialog(emits) {
    emits('close')
  }

  const handleIntervalChange = (row, type) => {
    switch (type) {
      // 面积区间
      case 'BUILD_AREA_TYPE':
        checkState.search.buildAreaType = row.code
        checkState.search.buildAreaSectionVO = { min: row.min, max: row.max }
        checkState.search.BUILD_AREA_TYPE = row.code ? row.codeName : row.mixName
        break
      // 租金区间
      case 'MONTH_RENT_TYPE':
        checkState.search.monthRentType = row.code
        checkState.search.monthRentSectionVO = { min: row.min, max: row.max }
        checkState.search.MONTH_RENT_TYPE = row.code ? row.codeName : row.mixName
        break
      // // 楼层区间
      // case 'FLOOR_TYPE':
      //   matchState.search.floorType = row.code
      //   matchState.search.floor = { min: row.min, max: row.max }
      //   matchState.search.FLOOR_TYPE = row.code ? row.codeName : row.mixName
      //   break
    }
  }

  // 获取租房列表
  const getList = async () => {
    const res: any = await api.getRentHouseList(checkState.search)
    checkState.houseList = res.data || []
    checkState.total = res.total || 0
    // checkState.houseList = res.data || []
    // checkState.houseList = [
    //   {
    //     id: '1',
    //     url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    //     XQMC: '长春国际影城',
    //     FYBH: 'FY20222326259',
    //     SSQY: '长春市-二道区-阳光华尔街去B区',
    //     DJ: '12390',
    //     ZJ: '90',
    //     JS: '3室2厅2卫1阳台',
    //     MJ: '80',
    //     CX: '南北',
    //     LC: '高层',
    //     WHR: '程昱',
    //     WHRBM: '汽开区-华尔兹A店',
    //   },
    //   {
    //     id: '2',
    //     url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    //     XQMC: '长春国际影城',
    //     FYBH: 'FY20222326259',
    //     SSQY: '长春市-二道区-阳光华尔街去B区',
    //     DJ: '12390',
    //     ZJ: '90',
    //     JS: '3室2厅2卫1阳台',
    //     MJ: '80',
    //     CX: '南北',
    //     LC: '高层',
    //     WHR: '程昱',
    //     WHRBM: '汽开区-华尔兹A店',
    //   },
    //   {
    //     id: '3',
    //     url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    //     XQMC: '长春国际影城',
    //     FYBH: 'FY20222326259',
    //     SSQY: '长春市-二道区-阳光华尔街去B区',
    //     DJ: '12390',
    //     ZJ: '90',
    //     JS: '3室2厅2卫1阳台',
    //     MJ: '80',
    //     CX: '南北',
    //     LC: '高层',
    //     WHR: '程昱',
    //     WHRBM: '汽开区-华尔兹A店',
    //   },
    //   {
    //     id: '4',
    //     url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    //     XQMC: '长春国际影城',
    //     FYBH: 'FY20222326259',
    //     SSQY: '长春市-二道区-阳光华尔街去B区',
    //     DJ: '12390',
    //     ZJ: '90',
    //     JS: '3室2厅2卫1阳台',
    //     MJ: '80',
    //     CX: '南北',
    //     LC: '高层',
    //     WHR: '程昱',
    //     WHRBM: '汽开区-华尔兹A店',
    //   },
    //   {
    //     id: '5',
    //     url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    //     XQMC: '长春国际影城',
    //     FYBH: 'FY20222326259',
    //     SSQY: '长春市-二道区-阳光华尔街去B区',
    //     DJ: '12390',
    //     ZJ: '90',
    //     JS: '3室2厅2卫1阳台',
    //     MJ: '80',
    //     CX: '南北',
    //     LC: '高层',
    //     WHR: '程昱',
    //     WHRBM: '汽开区-华尔兹A店',
    //   },
    // ]
  }

  return {
    checkState,
    enumMap,
    initEnums,
    setMaxHeight,
    getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    closeCheckRentHouseDialog,
    handleIntervalChange,
  }
}

export default useCheckRentHouseDialog
