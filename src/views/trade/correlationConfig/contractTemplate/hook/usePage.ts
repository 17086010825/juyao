/*
 * @Description: 合同模板页面逻辑
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 14:53:34
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-02 14:25:11
 */
import { ElMessageBox } from 'element-plus'
import {
  templateConfigDelete,
  templateConfigEnums,
  templateConfigFiles,
  templateConfigPage,
} from '@/api/trade'
import useDialog from '@/hook/useDialog'
import { successMessage } from '@/utils/message'

export function usePage(onSearch) {
  const { dialog, openDialog, closeDialog } = useDialog()

  const state = reactive({
    dataList: [], //合同模板列表
  })

  const listQuery = reactive({
    templateName: '', // 模板名称
    contractType: '', // 合同类型
    tradeType: '', // 交易类型
  })

  // 打开新增模板弹窗
  function openAdd() {
    openDialog('new')
  }
  // 打开修改模板弹窗
  function openEdit(row: any) {
    openDialog('edit', row)
  }
  // 新增模板完成
  function addComplete() {
    closeDialog('new')
    successMessage('保存成功')
    onSearch()
  }
  // 修改模板完成
  function editComplete() {
    closeDialog('edit')
    successMessage('更新成功')
    onSearch()
  }

  // 打开配置模板弹窗
  function openSet(row) {
    openDialog('config', row)
  }
  // 配置模板完成
  function setComplete() {
    closeDialog('config')
  }
  // 删除模板
  function delFun(row) {
    ElMessageBox.confirm('删除后不可恢复，确定要删除吗?', {
      distinguishCancelAndClose: true,
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'error',
    })
      .then(async () => {
        await templateConfigDelete(row)
        successMessage('删除成功')
        onSearch()
      })
      .catch(() => ({}))
  }

  return {
    ...toRefs(state),

    onSearch,
    openAdd,
    closeDialog,
    dialog,
    openEdit,
    addComplete,
    openSet,
    setComplete,
    listQuery,
    delFun,
    editComplete,
  }
}
