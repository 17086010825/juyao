import {
  decorationBlueprintAddBlueprint,
  decorationBlueprintAudit,
  decorationBlueprintDelete,
  decorationBlueprintGetPresentData,
  decorationBlueprintSubmitById,
} from '@/api/renovation'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'

export const useMaterialBluePrint = (globalData) => {
  const state = reactive({
    dialog: {
      visible: false,
      details: {},
      type: 0, // 0新增 1修改
    },
    changeType: false,
    maxHeight: null,
    addType: false, // 是否有新增按钮
    administrationList: [], // 行政经理枚举
    dbList: [], // 列表数据
  })

  async function getData() {
    const res: any = await decorationBlueprintGetPresentData({
      dealCode: globalData.dealCode,
      dealId: globalData.dealId,
      type: globalData.type,
    })
    state.addType = res.data.addType
    state.changeType = res.data.changeType
    state.administrationList = res.data.administrationList || []

    state.dbList = res.data.dbList || []
    state.dbList.forEach(({ dbdList = [] }) => {
      let index = dbdList.findIndex((e) => e.type === 2)
      if (index !== -1) {
        dbdList.unshift({})
        dbdList.copyWithin(0, ++index, ++index)
        dbdList.splice(--index, 1)
      }
    })
  }
  function dialogChange({ visible = false, details, type = 0 }: any = { visible: false }) {
    state.dialog.visible = visible
    details ? (state.dialog.details = details) : null
    state.dialog.type = type
  }
  // 关闭弹窗
  function onClose() {
    dialogChange()
  }
  // 上传户型图
  function onCommit() {
    getData()
  }
  // 提交
  function onSubmit(data) {
    ElMessageBox.confirm('此操作将提交，是否继续？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const res: any = await decorationBlueprintSubmitById({ id: data.id })
        if (res.code === 200) {
          successMessage('提交成功')
          getData()
        }
      })
      .catch(() => ({}))
  }
  // 打开弹窗
  function onAdd() {
    dialogChange({ visible: true, type: 0 })
  }
  // 修改
  function onUpdate(data) {
    dialogChange({ visible: true, type: 1, details: data })
  }
  // 审核/反审核
  function onCheck(data, auditCondition) {
    ElMessageBox.confirm('此操作将审核/反审核，是否继续？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        decorationBlueprintAudit({ id: data.id, auditCondition }).then((res: any) => {
          if (res.code === 200) {
            successMessage('操作成功')
            getData()
          }
        })
      })
      .catch(() => ({}))
  }
  // 整单作废
  function onDelete(data) {
    ElMessageBox.confirm('此操作将删除，是否继续？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        decorationBlueprintDelete({ id: data.id }).then((res: any) => {
          if (res.code === 200) {
            successMessage('操作成功')
            getData()
          }
        })
      })
      .catch(() => ({}))
  }
  // 下载附件
  function downloadFile(data) {
    if (data.type === 2) {
      const a = document.createElement('a')
      a.href = data.urlContent
      a.click()
    }
  }

  return {
    ...toRefs(state),
    dialogChange,
    getData,
    onClose,
    onCommit,
    onSubmit,
    onAdd,
    onUpdate,
    onCheck,
    onDelete,
    downloadFile,
  }
}
