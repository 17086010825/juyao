import { defineStore } from 'pinia'
export const useDialogStore = defineStore('collectionDialog', () => {
  const dialogState = reactive({
    manageDialog: false,
  })

  // 打开管理收藏
  const collectionClick = () => {
    dialogState.manageDialog = true

    console.log(6898, dialogState.manageDialog)
  }
  return {
    dialogState,
    collectionClick,
  }
})
