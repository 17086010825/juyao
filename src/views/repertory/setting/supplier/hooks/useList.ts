import { deleteSupplier, supplierList } from '@/api/product'
import type { Supplier } from '@/views/repertory/setting/supplier/hooks/Supplier'
const initData: () => Supplier.IUseList = () => ({
  tableData: [],
  search: {
    supplierCode: '',
    supplierName: '',
    current: 1,
    size: 10,
  },
})
export function useList() {
  const data = reactive<Supplier.IUseList>(initData())

  async function getList() {
    const res = await supplierList(data.search)
    data.tableData = res.data || []
  }

  function onSearch() {
    getList().then()
  }

  function onReset() {
    Object.assign(data, initData())
  }

  return {
    ...toRefs(data),
    onSearch,
    onReset,
  }
}
