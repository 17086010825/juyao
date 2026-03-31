/*
 * @Description: 选择二手房源 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-25 13:23:48
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-15 13:31:56
 */
import type { Ref } from 'vue'
import type { TabsPaneContext } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()

const useCheckSecondHouseDialog = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 区域
      area: [],
      regionCodes: [],
      areaCodes: [],
      villageCodes: [],
      // 总价
      priceSellType: null,
      priceSellSectionVO: null,
      ZJ: null,
      // 面积
      buildAreaType: null,
      buildAreaSectionVO: null,
      MJ: null,
      // 居室
      numBedroomTypes: [],
      //楼层
      floorType: null,
      // 维护人
      relatedPeopleType: null,
      relatedPeopleValue: [],
      relatedPeople: null,
      // relatedPeopleIds: [],
      // relatedPeople: null,
      // 小区名称
      villageName: null,
      // 房源编号
      codeDeal: null,
    }
  }

  const checkState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as CustomerType.CheckSecondHouseSearch,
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
  function closeCheckSecondHouseDialog(emits) {
    emits('close')
  }

  const handleIntervalChange = (row, type) => {
    switch (type) {
      // 总价
      case 'ZJ':
        checkState.search.priceSellType = row.code
        checkState.search.priceSellSectionVO = { min: row.min, max: row.max }
        checkState.search.ZJ = row.code ? row.codeName : row.mixName
        break
      // 面积
      case 'MJ':
        checkState.search.buildAreaType = row.code
        checkState.search.buildAreaSectionVO = { min: row.min, max: row.max }
        checkState.search.MJ = row.code ? row.codeName : row.mixName
        break
      case 'JZND':
        checkState.search.JZNDCode = row.code
        checkState.search.JZNDMix = { min: row.min, max: row.max }
        checkState.search.JZND = row.code ? row.codeName : row.mixName
        break
    }
  }

  // 获取二手房楼盘列表
  const getList = async () => {
    const res: any = await api.getSecondHouseList(checkState.search)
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
    handleIntervalChange,
    closeCheckSecondHouseDialog,
  }
}

export default useCheckSecondHouseDialog
