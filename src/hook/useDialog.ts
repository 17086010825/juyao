/*
 * @Description: 控制dialog 打开和关闭
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 08:44:28
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-07 14:57:35
 */
const useDialog = () => {
  const dialog = reactive({
    id: null,
    row: {} as any,
  })

  const openDialog = (dialogRef, id?: string | object) => {
    if (Object.prototype.toString.call(id) === '[object String]' && id) {
      dialog.id = id
    }
    if (Object.prototype.toString.call(id) === '[object Object]') {
      Object.assign(dialog.row, id)
    }
    dialog[dialogRef] = true
    console.log("🚀 ~ file: useDialog.ts:23 ~ openDialog ~ dialog[dialogRef]:", dialogRef)
  }

  const closeDialog = (dialogRef) => {
    dialog[dialogRef] = false
    dialog.row = {}
  }

  const handleDialogSubmit = (dialogRef, emits) => {
    closeDialog(dialogRef)
    emits('submit')
  }

  return {
    dialog,
    openDialog,
    closeDialog,
    handleDialogSubmit,
  }
}

export default useDialog
