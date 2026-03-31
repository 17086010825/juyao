/*
 * @Description: 交易变更记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-29 16:20:32
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 10:12:09
 */
import type { Ref } from 'vue'
import type * as GrantType from '@/views/personnel/setting/grantCondition/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'

const useChangeHistory = (props) => {
  const defaultParams = () => {
    return {
      current: 1,
      size: 2,
      dealType: null,
    }
  }

  const historyState = reactive({
    total: 0,
    list: [],
    search: defaultParams(),
  })

  /**
   * 关闭dialog
   * @param {*} emits
   */
  const closeDialog = (emits) => {
    emits('close')
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    historyState.search.current = current
    getList()
  }

  /**
   * 获取变更记录
   */
  const getList = async () => {
    historyState.search.dealType = props.dealType
    const res: any = await api.getGrantChangeHistory(historyState.search)
    historyState.list = (res.data || []).map((v) => ({
      ...v,
      ...v.ruleVO,
    }))
    historyState.total = res.total || 0
    console.log(
      `%c historyState.list:`,
      `background: #222; color: #bada55`,
      historyState.list,
    )
  }

  /**
   * 初始化
   */
  const init = async () => {
    getList()
  }

  return {
    init,
    historyState,
    closeDialog,
    handleCurrentChange,
  }
}

export default useChangeHistory
