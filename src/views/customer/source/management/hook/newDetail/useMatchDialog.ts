/*
 * @Description: 匹配新房dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-22 14:36:33
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-22 17:15:31
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()
const useMatchDialog = () => {
  // 基础信息
  const defaultSearchParams = () => {
    return {
      id: null,
      current: 1,
      size: 12,
      // 特色
      TS: [],
      // 单价
      DJCode: null,
      DJMix: null,
      DJ: null,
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
      // 装修
      ZX: null,
      // 房态
      FT: null,
      // 开盘时间
      KPSJ: [],
      // 交房日期
      JFRQ: [],
      // 楼盘名称
      LPMC: null,
    }
  }

  const matchState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.NewMatchSearch,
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
  function closeNewMatchDialog(emits) {
    emits('close')
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::', matchState.search)
    // TODO:qingq
    const res: any = await api.getCustomerTabAll(matchState.search)
    // matchState.tableData = res?.data || []
    // matchState.total = res?.total || 0
    matchState.tableData = [
      {
        id: '1',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去B区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '2',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去C区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '3',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去D区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '4',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去E区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '5',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去F区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '6',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去G区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '11',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去B区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '21',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去C区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '31',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去D区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '41',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去E区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '51',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去F区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '61',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去G区',
        DJMin: '9280',
        DJMax: '12900',
      },
      // 四行
      {
        id: '111',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去B区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '211',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去C区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '311',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去D区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '411',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去E区',
        DJMin: '9280',
        DJMax: '12900',
      },
    ]
    matchState.total = 13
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
    closeNewMatchDialog,
  }
}

export default useMatchDialog
