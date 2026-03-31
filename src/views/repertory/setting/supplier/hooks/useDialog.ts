import { deleteSupplier } from '@/api/product'
import type { Supplier } from '@/views/repertory/setting/supplier/hooks/Supplier'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'

export function useDialog() {
  const data = reactive<Supplier.IUseDialog>({
    dialogType: 'add',
    supplierDialog: false,
    dialogData: {},
  })

  function dialogClick(dialogType: Supplier.DialogType, row?: unknown) {
    data.dialogType = dialogType
    if (row) {
      data.dialogData = row
    }
    data.supplierDialog = true
    console.log(data)
  }

  function clickDelete(row, getList) {
    ElMessageBox.confirm('是否确定删除此数据？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const res = await deleteSupplier(row.id, row.version)
        successMessage('删除成功')
        getList()
      })
      .catch(() => ({}))
  }

  return {
    ...toRefs(data),
    dialogClick,
    clickDelete,
  }
}
