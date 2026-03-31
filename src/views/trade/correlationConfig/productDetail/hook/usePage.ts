import { successMessage } from '@/utils/message'
import { dealConfigProjectDisable, dealConfigProjectEnable, dealConfigProjectsPage } from '@/api/trade'

export function usePage(listQuery) {
  const state = reactive({
    dataList: [],
  })
  async function onSearch() {
    const res = await dealConfigProjectsPage(listQuery)
    state.dataList = res.data || []
    //
  }
  async function onEnable(row) {
    await dealConfigProjectEnable(row)
    successMessage('启用成功')
    onSearch()
  }
  async function onDisable(row) {
    await dealConfigProjectDisable(row)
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
