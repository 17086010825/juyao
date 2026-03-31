/*
 * @Description: 报备审核详情
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-02 17:12:00
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-02 17:30:10
 */
import type { Ref } from 'vue'
import type * as NewHouseType from '@/views/house/newHouse/reportAudit/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/reportVerify/index'
import useEnum from '@/hook/useEnum'

// const { initEnum, enumMap } = useEnum()

const useReportVerifyDetail = () => {
  const verifyDetailState = reactive({
    basicData: {} as any,
  })

  /**
   * 重置查询条件
   */
  function closeReportVerifyDialog(emits) {
    emits('close')
  }

  /**
   * 列表REQ
   */
  const getVerifyDetail = async (id: string) => {
    console.log('params::::>>>', id)
    const res: any = await api.getNewHouseVerifyInfo(id)
    verifyDetailState.basicData = res.data || {}
  }

  return {
    getVerifyDetail,
    verifyDetailState,
    closeReportVerifyDialog,
  }
}

export default useReportVerifyDetail
