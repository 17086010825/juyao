import { otherpayOrdeList } from '@/api/cost'
import { useRouter } from 'vue-router'

const initListQuery = () => ({
  current: 1,
  size: 10,
  paymentDate: [], //付款日期
  checkDate: [], //审核日期
  voucherDate: [], //单据日期
  amount: null, //费用金额
  checkStatus: null, //审核状态
  paymentStatus: null, //付款状态 1待付款 2已付款
  voucherCode: '', //单据编号
  voucherCodePaper: '', //纸质单据编号
  createByName: '', //制单人姓名
  configName: '', //费用名称
  summary: '', // 摘要
  departmentId: '',
  parDeptId: '',
  deptList: [],
})

export function useList() {
  const router = useRouter()
  const state = reactive({
    dataList: [],
    total: 0,
    listQuery: initListQuery(),
  })

  async function getList() {
    const res = await otherpayOrdeList(state.listQuery)
    state.dataList = res.data
    state.total = res.total
  }

  function onSearch() {
    state.listQuery.current = 1
    getList()
  }

  function currentChange(data) {
    state.listQuery.current = data
    getList()
  }

  function sizeChange(data) {
    state.listQuery.size = data
    getList()
  }

  function onReset() {
    state.listQuery = initListQuery()
    getList()
  }

  // 跳转到详情
  function detailClick(row, index) {
    console.log(row, index)
    router.push({
      name: 'projectPayee',
      query: { id: row.id, index },
    })
  }
  return {
    ...toRefs(state),

    currentChange,
    sizeChange,
    onSearch,
    getList,
    onReset,
    detailClick,
  }
}
