import {
  dealConfigHandlerConditionsDisable,
  dealConfigHandlerConditionsEnable,
  dealConfigHandlerConditionsList,
} from '@/api/trade'
import { successMessage } from '@/utils/message'

export function usePage() {
  const state = reactive({
    dataList: [],
  })
  async function onSearch() {
    const res = await dealConfigHandlerConditionsList()
    state.dataList = res.data || []
  }
  async function onEnable(row) {
    await dealConfigHandlerConditionsEnable(row)
    successMessage('启用成功')
    onSearch()
  }
  async function onDisable(row) {
    await dealConfigHandlerConditionsDisable(row)
    successMessage('禁用成功')
    onSearch()
  }
  return {
    ...toRefs(state),
    onSearch,
    onEnable,
    onDisable,
  }
}
