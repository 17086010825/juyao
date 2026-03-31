export default function useHook() {
  const data = reactive({
    search: {
      supplierCode: '',
      supplierName: '',
    },
    tableData: [],
    supplierDialog: false,
    dialogData: {},
    dialogType: '',
  })

  return {
    state: data,
  }
}
