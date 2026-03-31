const useDialog = () => {
  const stateDialog = reactive({
    dialogVue: false,
    viewObj: {},
  })

  return {
    stateDialog,
  }
}
export default useDialog
