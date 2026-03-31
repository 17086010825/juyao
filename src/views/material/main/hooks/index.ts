import {
  mainBudgetingAuditOperation,
  mainBudgetingGetDetailList,
  mainBudgetingGetMaterialsSelect,
  mainBudgetingGetPresentData,
  mainBudgetingSearchCondition,
} from '../.././../../api/renovation'
import { errorMessage } from '../../../../utils/message'
function filterPromise(promise, successCallback?, failCallback?) {
  return new Promise((resolve, reject) => {
    promise
      .then((res) => {
        if (res.code === 200) {
          if (successCallback) {
            successCallback(res)
          }
          resolve(res)
        } else {
          if (failCallback) {
            failCallback(res)
          }
          reject(res)
          errorMessage(res.message)
        }
      })
      .catch((err) => reject(err))
  })
}

const MainMaterial = class {
  state
  constructor(state) {
    this.state = state
  }

  /**
   * @desc 获取主材预算单列表
   */
  setMainMaterialData(query) {
    return filterPromise(mainBudgetingGetPresentData(query)).then((res: any) => {
      this.state.tableData = res.data.dmbdList || []
      return Promise.resolve(res.data)
    })
  }
  /**
   * @desc 获取物料库主材两级下拉
   */
  setMainMaterialMenus() {
    return filterPromise(mainBudgetingSearchCondition()).then((res: any) => {
      // console.log('获取功能区域下拉数据', res)
      this.state.enums.areaPullDownList = res.data.areaList || []
    })
  }

  /**
   * @desc 获取功能区域下拉数据
   */
  setMainMaterialSearchCondition() {
    return filterPromise(mainBudgetingGetMaterialsSelect()).then((res: any) => {
      // console.log('获取主材二级下拉', res)
      if (res.code === 200) {
        this.state.enums.secondPullDownList = res.data
      }
    })
  }
  /**
   * @desc 获取第四级数据列表
   */
  setMainMaterialDetailList(data = {}) {
    // 请求参数
    return filterPromise(mainBudgetingGetDetailList(data)).then((res: any) => {
      this.state.tableData = res.data.records || []
      this.state.total = res.data.total
    })
  }
  /**
   * @desc 提交
   */
  commit(query) {
    return filterPromise(mainBudgetingAuditOperation(query))
  }
}

export default MainMaterial
