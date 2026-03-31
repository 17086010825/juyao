import { identical } from 'ramda'
/*
 * @Description: 新房报备store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-14 15:33:28
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-29 15:26:14
 */
import type { Ref } from 'vue'
import type { TabsPaneContext } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'
const { initEnum, enumMap } = useEnum()

export const useReportStore = defineStore('customerNewHouseReport', () => {
  const defaultSearchParams = () => {
    return {
      id: null,
      current: 1,
      size: 10,
      // 区域
      QY: null,
      // 楼盘名称
      LPMC: null,
      // 单价
      DJCode: null,
      DJMix: null,
      DJ: null,
      // 面积
      MJCode: null,
      MJMix: null,
      MJ: null,
      // 居室
      JS: [],
      // 联系人
      LXR: null,
      // 开盘时间
      KPSJ: [],
      // 交房日期
      JFRQ: [],
      version: 0,
    }
  }

  const reportState = reactive({
    detail: null,
    list: [],
    maxHeight: 0,
    total: 0,
    // 楼盘列表
    buildingList: [],
    search: defaultSearchParams() as CustomerType.BuildingSearch,
    // 选择楼盘进行报备
    checkBuildingDialog: {
      visible: false,
    },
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
    reportState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    reportState.search.current = current
    getBuildingList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    reportState.search.size = size
    getBuildingList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    reportState.search.current = 1
    getBuildingList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    reportState.search = defaultSearchParams()
  }

  /**
   * 打开选择楼盘
   */
  function openCheckBuildingDialog() {
    reportState.checkBuildingDialog.visible = true
  }

  /**
   * 打开选择楼盘
   */
  function closeCheckBuildingDialog() {
    reportState.checkBuildingDialog.visible = false
  }

  // 获取新房楼盘列表
  const getBuildingList = async () => {
    const res: any = await api.getNewHouseBuildingList()
    // reportState.buildingList = res.data || []
    reportState.buildingList = [
      {
        id: '1',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        LPMC: '长春国际影城',
        JS: '2/3/4/6+室',
        DJ: '90',
        JMMax: '100',
        SSQY: '长春市-二道区-阳光华尔街去B区',
        DJMin: '9280',
        DJMax: '12900',
        LXR: '武侯-设计师',
      },
      {
        id: '2',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        LPMC: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        SSQY: '长春市-二道区-阳光华尔街去C区',
        DJMin: '9280',
        DJMax: '12900',
        LXR: '武侯-设计师',
      },
      {
        id: '3',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        LPMC: '长春国际影城',
        JS: '4/6+室',
        DJ: '90',
        JMMax: '100',
        SSQY: '长春市-二道区-阳光华尔街去D区',
        DJMin: '9280',
        DJMax: '12900',
        LXR: '武侯-设计师',
      },
      {
        id: '4',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        LPMC: '长春国际影城',
        JS: '2/3/6+室',
        DJ: '90',
        JMMax: '100',
        SSQY: '长春市-二道区-阳光华尔街去E区',
        DJMin: '9280',
        DJMax: '12900',
        LXR: '武侯-设计师',
      },
      {
        id: '5',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        LPMC: '长春国际影城',
        JS: '2/3/4/6+室',
        DJ: '90',
        JMMax: '100',
        SSQY: '长春市-二道区-阳光华尔街去F区',
        DJMin: '9280',
        DJMax: '12900',
        LXR: '武侯-设计师',
      },
      {
        id: '6',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        LPMC: '长春国际影城',
        JS: '2/3/6+室',
        DJ: '90',
        JMMax: '100',
        SSQY: '长春市-二道区-阳光华尔街去G区',
        DJMin: '9280',
        DJMax: '12900',
        LXR: '武侯-设计师',
      },
      {
        id: '7',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        LPMC: '长春国际影城',
        JS: '4/6+室',
        DJ: '90',
        JMMax: '100',
        SSQY: '长春市-二道区-阳光华尔街去D区',
        DJMin: '9280',
        DJMax: '12900',
        LXR: '武侯-设计师',
      },
      {
        id: '8',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        LPMC: '长春国际影城',
        JS: '2/3/6+室',
        DJ: '90',
        JMMax: '100',
        SSQY: '长春市-二道区-阳光华尔街去E区',
        DJMin: '9280',
        DJMax: '12900',
        LXR: '武侯-设计师',
      },
      {
        id: '9',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        LPMC: '长春国际影城',
        JS: '2/3/4/6+室',
        DJ: '90',
        JMMax: '100',
        SSQY: '长春市-二道区-阳光华尔街去F区',
        DJMin: '9280',
        DJMax: '12900',
        LXR: '武侯-设计师',
      },
      {
        id: '10',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        LPMC: '长春国际影城',
        JS: '2/3/6+室',
        DJ: '90',
        JMMax: '100',
        SSQY: '长春市-二道区-阳光华尔街去G区',
        DJMin: '9280',
        DJMax: '12900',
        LXR: '武侯-设计师',
      },
    ]
  }

  return {
    reportState,
    enumMap,
    initEnums,
    getBuildingList,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    openCheckBuildingDialog,
    closeCheckBuildingDialog,
  }
})
