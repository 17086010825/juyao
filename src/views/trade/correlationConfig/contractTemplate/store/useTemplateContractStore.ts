/*
 * @Description:
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-03-01 16:07:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-11 17:50:37
 */
import { defineStore } from 'pinia'
import {
  templateConfigDetail,
  templateConfigEnums,
  templateConfigFiles,
} from '@/api/trade'

export const useTemplateContractStore = defineStore(
  'useTemplateContractStore',
  () => {
    const state = reactive({
      // 模板字段枚举
      bindValueList: [] as { code: number; label: string; value: unknown }[],
      // 当前页面的关联关系枚举枚举
      fields: [] as BindValue[],
      // 字段下拉枚举
      colEnum: [] as { code: number; label: string; value: unknown }[],
      // 当前选中的字段
      currentConfigEl: null,
    })

    // 可选择的模板字段枚举 (去除已经存在的字段)
    const filterBindValueList = computed(() => {
      return state.bindValueList.filter(
        (e) => !state.fields.some((v) => v.code === e.code),
      )
    })

    // 获取模板字段枚举
    async function getBindValueList() {
      const res = await templateConfigFiles()
      state.bindValueList = res.data || []
    }
    // 获取字段下拉枚举
    async function getColEnum() {
      const res = await templateConfigEnums()
      state.colEnum = res.data
    }

    // 设置关联关系枚举
    async function setFields(fields = []) {
      state.fields = fields ?? []
    }

    return {
      state,
      ...toRefs(state),
      filterBindValueList,

      getBindValueList,
      setFields,
      getColEnum,
    }
  },
)
