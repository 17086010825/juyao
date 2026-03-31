/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-19 11:16:19
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-19 13:14:15
 * @FilePath: \juyao-platform\src\views\port\recon\hooks\dialogStore.ts
 * @Description: dialog函数
 */
const useDialog = () => {
  const state = reactive({
    rejectVisible: true,
    rejectForm: {
      reason: '',
    },
  })
  return {
    state,
  }
}
export default useDialog
