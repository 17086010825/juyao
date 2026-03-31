import { successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import { dealConfigFlowsDelete, dealConfigFlowsList } from '@/api/trade'

export function useTradeProcess(listQuery) {
  const state = reactive({
    dataList: [],
  })

  async function init() {
    await getList()
  }

  async function getList() {
    const res = await dealConfigFlowsList({})
    state.dataList = res.data || []
  }

  function onDelete(row) {
    ElMessageBox.confirm('删除后不可恢复，确定要删除吗？', {
      type: 'error',
    })
      .then(async () => {
        await dealConfigFlowsDelete(row)
        successMessage('删除成功')
        init()
      })
      .catch(() => ({}))
  }

  return {
    ...toRefs(state),

    init,
    onDelete,
  }
}
