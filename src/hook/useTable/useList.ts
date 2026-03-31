import { deepClone } from '@/utils/common'
import { useLoadingStore } from '@/store/modules/loading'
import { useTableColumns } from '@/hook'
import * as columnApi from '@/api/tableColumns'
import { ElMessage } from 'element-plus'

export const useList = function (
  listApi,
  listQuery: object,
  TABLE_COLUMNS_TYPE?: string,
  hasPageQuery = true,
) {
  const { columnList, initTableColumns } = useTableColumns()
  const { handleLoading } = useLoadingStore()
  const initListQuery = deepClone(listQuery)
  const state = reactive({
    total: 0,
    list: [],
    pageQuery: {
      current: 1,
      size: 20,
    },
    maxHeight: 500,
    pageLoading: false,
  })
  const params = computed(() => {
    const res = {
      ...listQuery,
    }
    if (hasPageQuery) {
      Object.assign(res, Object.assign(state.pageQuery))
    }
    return res
  })

  async function getList() {
    const res = await handleLoading(
      listApi(unref(params)),
      state,
      'pageLoading',
    )
    state.total = res.data?.total || res.total || 0
    state.list = res.data?.records || res.data || []
    console.log(state.list, `background: #222; color: #bada55`)
  }

  async function onSearch() {
    state.pageQuery.current = 1
    await getList()
    if (TABLE_COLUMNS_TYPE) {
      await initTableColumns(TABLE_COLUMNS_TYPE)
    }
  }

  function currentChange(current: number) {
    state.pageQuery.current = current
    getList()
  }

  function sizeChange(size: number) {
    state.pageQuery.size = size
    getList()
  }

  function onReset() {
    state.pageQuery.current = 1
    state.pageQuery.size = 20
    Object.assign(listQuery, deepClone(initListQuery))
  }

  function onReady(height: number) {
    console.log(height)
    state.maxHeight = height
  }

  async function requestColumnsChange() {
    console.log('params:', columnList)
    await columnApi.updateMenuColumns(TABLE_COLUMNS_TYPE, columnList)
    ElMessage.success('操作成功!')
    initColumns()
    onSearch()
  }

  async function initColumns() {
    if (TABLE_COLUMNS_TYPE) {
      await initTableColumns(TABLE_COLUMNS_TYPE)
    }
  }

  return {
    ...toRefs(state),
    columnList,

    onSearch,
    onReset,
    currentChange,
    sizeChange,
    onReady,
    requestColumnsChange,
    initTableColumns,
    initColumns,
  }
}
