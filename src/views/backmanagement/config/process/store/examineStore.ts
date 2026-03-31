import { defineStore } from 'pinia'
import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'
import { deepClone } from '@/utils/common'
import { ElMessage } from 'element-plus'
import type * as Process from '@/views/backmanagement/config/process/type'
// 楼盘1 申请人2 申请部门3

import { getWorkflowConfigs, updateWorkflowConfigs } from '@/api/process'

// 设置审批流程查询参数
interface ListQuery {
  flagNoCheck: 0 //是否可以反审核(0:否；1:是)
  notCheckCycle: 0 //  反审核周期(当天、当月) 枚举
  version: string // 版本
  configType: number // 审批类型
  nodes?: Process.Node[] // 简单审批人列表
  conditions?: Process.Conditions[] // 条件审批列表
  currentNodeOrd: number // 当前设置审批人弹窗的nodeOrd
  id: string | number
  configItemTypeName: string // 模块
  configItemChildTypeName: string // 审批事项
  configItemChildType: number // 审批事项
}

const initListQuery = () => {
  return {
    id: null,
    version: null,
    // 审批类型
    configType: 0,
    configItemTypeName: '',
    configItemChildType: null,
    configItemChildTypeName: '',
    flagNoCheck: 0,
    notCheckCycle: 0,
    // 简单审批
    nodes: [
      {
        nodeType: 0,
        nodeOrd: 0,
        nodeName: '审批人',
        nodeAssigneeIds: [],
        nodeAssigneeIdsName: '',
      },
    ],
    currentNodeOrd: 0,
    // 条件审批列表
    conditions: [],
    // 当前的条件审批索引
    currentConditionIndex: null,
  } as ListQuery
}

export const useExamine = defineStore('processExamine', () => {
  // 简单审批初始nodes
  const defaultNodes = ref([])
  // 条件审批初始
  const conditions = ref([])

  // 设置审批人弹窗类型
  const currentType = ref(0) // 0新增 1修改

  // 当前的条件审批索引
  const currentConditionIndex = ref(null as unknown as number)

  //  兜底条件
  const flagPocketCondition = ref(null)
  const { closeDialog } = useDialogStore()

  const state = reactive(initListQuery())

  watch(
    () => state.configType,
    () => {
      if (state.configType === 0) {
        initNodes()
      } else {
        previewData(state.id, true)
      }
    }
  )

  // 添加审批人
  const addSimpleApprover = (data: Process.Node) => {
    console.log('addSimpleApprover::::::', deepClone(data))
    const { dialogChange } = useDialogStore()
    state.nodes.forEach((e) => {
      if (e.nodeOrd > state.currentNodeOrd) {
        e.nodeOrd++
      }
    })
    state.nodes.splice(state.currentNodeOrd + 1, 0, deepClone({ ...data, nodeOrd: state.currentNodeOrd + 1 }))
    dialogChange(1, false)
  }
  // 设置审批人version
  const setSimpleApprover = (data: Process.Node) => {
    console.log('setSimpleApprover::::::', deepClone(data))
    const { dialogChange } = useDialogStore()
    const nodeOrd = deepClone(state.nodes[state.currentNodeOrd].nodeOrd)
    Object.assign(state.nodes[state.currentNodeOrd], { ...deepClone(data), nodeOrd })
    dialogChange(1, false)
    console.log('setSimpleApproverend::::::', state.nodes[state.currentNodeOrd])
  }

  // 删除审批人
  const removeSimpleApprover = () => {
    const { dialogChange } = useDialogStore()
    state.nodes.forEach((e) => {
      if (e.nodeOrd > state.currentNodeOrd) {
        e.nodeOrd--
      }
    })
    state.nodes.splice(state.currentNodeOrd, 1)
    _sortBegan()
    dialogChange(1, false)
  }

  // 重新排序
  const _sortBegan = () => {
    state.nodes?.forEach((e, i) => {
      e.nodeOrd = i
    })
    state.conditions?.forEach((e, eI) => {
      e.ord = eI
      e.nodes?.forEach((v, i) => {
        v.nodeOrd = i
      })
    })
  }

  // 添加条件审批条件
  const addConditionApprover = (data: Process.Conditions, index: number) => {
    console.log(data)
    if (index === -1) {
      state.conditions.push(deepClone(data))
      state.conditions[state.conditions.length - 1].ord = state.conditions.length - 1
      return
    }

    console.log('addConditionApprover::::::', deepClone({ ...data, ord: index }))
    state.conditions.forEach((e) => {
      e.ord = e.ord > index ? e.ord + 1 : e.ord
    })
    state.conditions.splice(index + 1, 0, deepClone({ ...data, ord: index + 1 }))

    // _sortBegan()
  }
  // 设置条件审批条件
  const setConditionApprover = (data: Process.Conditions, index: number) => {
    console.log('setConditionApprover::::::', deepClone(data))
    console.log(index)
    console.log(state.conditions)
    Object.assign(state.conditions[index], data)
    _sortBegan()
  }
  // 删除条件审批条件
  const delConditionApprover = (index: number) => {
    state.conditions.splice(index, 1)
    _sortBegan()
  }

  // 拖拽切换顺序 condition节点
  const changeConditionOrd = (index1: number, index2: number) => {
    const node1 = state.conditions[index1]
    const node2 = state.conditions[index2]
    const [n1, n2] = [node1.ord, node2.ord]
    state.conditions[index1].ord = n2
    state.conditions[index2].ord = n1
  }

  // 拖拽切换顺序 node节点
  const changeNodeOrd = (index1: number, index2: number) => {
    const node1 = state.nodes[index1]
    const node2 = state.nodes[index2]
    const [n1, n2] = [node1.nodeOrd, node2.nodeOrd]
    state.nodes[index1].nodeOrd = n2
    state.nodes[index2].nodeOrd = n1
  }

  // 取消操作
  const clear = () => {
    Object.assign(state, initListQuery())
    closeDialog()
  }

  /**
   * @desc 回显
   */
  const previewData = async (id, flag = false) => {
    state.id = id
    const res = await getWorkflowConfigs(id)
    res.data.conditions = res.data.conditions || []
    flagPocketCondition.value = res.data.conditions.find((e) => e.flagPocket)
    res.data.conditions = res.data.conditions
      .filter((e) => !e.flagPocket)
      .map((e) => {
        e.nodes?.sort((a, b) => {
          return a.nodeOrd > b.nodeOrd ? 1 : -1
        })
        return e
      })
      .sort((a, b) => {
        return a.ord > b.ord ? 1 : -1
      })
    res.data.nodes?.sort((a, b) => (a.nodeOrd > b.nodeOrd ? 1 : -1))
    res.data.nodes = defaultNodes.value = res.data.nodes || [
      {
        nodeType: 0,
        nodeOrd: 0,
        nodeName: '审批人',
        nodeAssigneeIds: [],
        nodeAssigneeIdsName: '',
      },
    ]
    if (flag) {
      res.data.configType = state.configType
    }
    Object.assign(state, res.data)
    _sortBegan()
  }

  // 保存
  const save = async () => {
    state.nodes?.forEach((e) => {
      e.nodeAssigneeIds = e.nodeAssigneeIds?.map((v) => String(v))
    })
    state.conditions.forEach((e) => {
      e.flagPocket = 0 as any
      e.conditions?.forEach((v) => {
        v.contentIds = v.contentIds?.map((s) => String(s))
      })
      e.nodes?.forEach((v) => {
        v.nodeAssigneeIds = v.nodeAssigneeIds?.map((s) => String(s))
      })
    })
    await updateWorkflowConfigs(state.id, state, state.version)
    ElMessage.success('保存成功')
    clear()
  }

  // 简单审批 初始化nodes
  function initNodes(): void
  // 条件审批 初始化nodes 新增
  function initNodes(type: 0): void
  // 条件审批 初始化nodes 修改
  function initNodes(type: 1, index: number): void
  // 条件审批 初始化nodes 修改
  function initNodes(type?: 0 | 1 | 'condition', index?: number) {
    if (type === undefined) {
      state.nodes = defaultNodes.value
      return
    }
    console.log(type, state.configType, index)
    if (type === 0) {
      state.nodes = [
        {
          nodeType: 0,
          nodeOrd: 0,
          nodeName: '审批人',
          nodeAssigneeIds: [],
          nodeAssigneeIdsName: '',
        },
      ]
    } else {
      // 条件审批
      if (state.configType === 1 && index !== undefined) {
        const resData: any = state.conditions[index]
        if (resData) {
          state.nodes = resData.nodes
        }
      }
    }
  }

  return {
    ...toRefs(state),
    currentType,
    currentConditionIndex,

    flagPocketCondition,
    changeConditionOrd,

    addSimpleApprover,
    setSimpleApprover,
    delConditionApprover,
    removeSimpleApprover,
    addConditionApprover,
    clear,
    save,
    previewData,
    changeNodeOrd,
    initNodes,
    setConditionApprover,
  }
})
