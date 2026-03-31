import type { FormRules } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import { storeToRefs } from 'pinia'
import type * as Process from '@/views/backmanagement/config/process/type'

import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'
import { useEnum } from '@/views/backmanagement/config/process/hook/useEnum'
import { useExamine } from '@/views/backmanagement/config/process/store/examineStore'
import { deepClone } from '@/utils/common'
import { commonUserList } from '@/api/common'
import { arrEmptyCheck } from '@/utils/form'

const { enumMap, roleEnum } = useEnum()
const { nodes, currentType } = storeToRefs(useExamine())
const { addSimpleApprover, setSimpleApprover, removeSimpleApprover } = useExamine()
const { dialogChange } = useDialogStore()

const userList = ref([])
const getUserList = async () => {
  const res = await commonUserList()
  userList.value = res.data.map((e) => ({
    code: e.id,
    label: e.userNick,
  }))
  return userList.value
}
getUserList()
// 设置审批人hook
export const useSetPer = () => {
  // 设置审批人from
  const approverForm = reactive<Process.Node>({
    nodeOrd: 0,
    nodeType: null,
    nodeName: '',
    nodeAssigneeIds: [],
    nodeAssigneeIdsName: '',
  })

  const approverFormRules = reactive<FormRules>({
    // nodeAssigneeIds: [{ trigger: 'change', message: ' 请选择参与者！', required: true }],
    nodeName: [{ trigger: 'change', message: '请输入节点名称!', required: true }],
    nodeType: [{ trigger: 'change', message: '请选择审批人!', required: true }],
    nodeAssigneeIds: [{ trigger: 'change', message: '请选择!', required: true, validator: arrEmptyCheck }],
  })

  const userIds = ref([])

  // 切换审批类型 变更设置审批人
  watch(
    () => approverForm.nodeType,
    (val, oldValue) => {
      approverForm.nodeAssigneeIds = []
      approverForm.nodeAssigneeIdsName = ''
      // 指定人
      if (val === 0) {
        approverForm.nodeName = '审批人'
        // 发起人主管
      } else if (val === 1) {
        approverForm.nodeName = '发起人主管'
        // 角色
      } else {
        // approverForm.nodeName = ''
      }
    },
    {
      immediate: true,
    }
  )
  // 切换选择人
  watchEffect(() => {
    // 选择发起人主管
    // if ([1].includes(approverForm.nodeType)) {
    //   approverForm.nodeName = unref(enumMap)['UserLevelEnum'].find((e: any) => e.code === approverForm.nodeAssigneeIds)?.label
    //   approverForm.nodeAssigneeIdsName = unref(enumMap)['UserLevelEnum'].find((e: any) => e.code === approverForm.nodeAssigneeIds)?.label
    // }
    // 选择角色
    if ([2].includes(approverForm.nodeType)) {
      // approverForm.nodeName = roleEnum.value.find((e) => e.code === approverForm.nodeAssigneeIds[0])?.label || ''
      approverForm.nodeAssigneeIdsName =
        roleEnum.value.find((e) => e.code === approverForm.nodeAssigneeIds[0])?.label || ''
    }
  })

  // 添加审批人
  const onComplete = (approverFormRef) => {
    console.log(approverFormRef)
    approverFormRef.validate((flag) => {
      if (!flag) {
        return ElMessage.error('请检查必填项')
      }
      console.log(currentType)
      // 新增
      if (currentType.value === 0) {
        addSimpleApprover(approverForm)
        // 修改
      } else {
        setSimpleApprover(approverForm)
      }
    })
  }

  // 删除审批人
  const onDel = () => {
    ElMessageBox.confirm('确定要删除吗', { title: '删除' }).then(() => {
      // 设置状态直接把弹窗关闭即可
      if (currentType.value === 0) {
        dialogChange(1, false)
        // 添加状态执行删除操作
      } else {
        //
        if (nodes.value.length === 1) {
          return ElMessage.error('审批人不能为空!')
        }
        removeSimpleApprover()
      }
      ElMessage.success('删除成功')
    })
  }

  // 回显审批人信息
  const getData = (node: Process.Node) => {
    const nodeData = deepClone(node)
    console.log('node:::::,', nodeData)
    /** 这一步是因为watch中监听nodeType如果改变直接会将nodeName清空 所以必须重新赋值 */
    approverForm.nodeType = nodeData.nodeType

    nextTick(() => {
      const len = String(nodeData.nodeAssigneeIds[0])?.split(',').length
      if (!len) return
      // 审批类型：角色/发起人主管
      if (len === 1) {
        // 把字符串转数字 要不然枚举识别不了
        Object.assign(approverForm, { ...nodeData, nodeAssigneeIds: nodeData.nodeAssigneeIds })
      } else {
        // 审批类型：指定热
      }
    })
  }

  return {
    approverForm,
    userIds,
    currentType,
    approverFormRules,
    userList,

    onComplete,
    onDel,
    getData,
  }
}
