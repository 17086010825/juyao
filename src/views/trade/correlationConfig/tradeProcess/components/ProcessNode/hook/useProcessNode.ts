import { successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import { dealConfigNodesDisable, dealConfigNodesEnable, dealConfigNodesList } from '@/api/trade'

export function useProcessNode(listQuery) {
  const state = reactive({
    dataList: [],
  })

  async function init() {
    await getList()
  }

  async function getList() {
    const res = await dealConfigNodesList(listQuery)
    state.dataList = res.data || []
  }

  async function onEnable(row) {
    await dealConfigNodesEnable(row)
    successMessage('启用成功')
    init()
  }
  async function onDisable(row) {
    await dealConfigNodesDisable(row)
    init()
    successMessage('禁用成功')`init`()
  }
  return {
    ...toRefs(state),

    init,
    onEnable,
    onDisable,
  }
}
