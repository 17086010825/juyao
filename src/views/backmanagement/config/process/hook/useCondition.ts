// 条件规则：
import { useExamine } from '@/views/backmanagement/config/process/store/examineStore'
import { storeToRefs } from 'pinia'
import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'
import { ElMessage } from 'element-plus'
import { useSetPer } from './useSetPer'
import { useState } from './useState'
import type { Condition } from '@/views/backmanagement/config/process/type'
import { getNewHouseListNotPage } from '@/api/customer'

const currentIndex = ref()
const houseList = ref([])
getNewHouseListNotPage({}).then((res: any) => {
  houseList.value = res.data.map((e) => ({
    code: e.id,
    label: e.areaRegionVillageName,
  }))
})
export const useCondition = () => {
  const { userList } = useSetPer()

  const state = reactive({
    // 楼盘条件
    conditionFloorData: null as Condition,
    // 申请人条件
    conditionPerData: null as Condition,
    // 申请人部门条件
    conditionDeptData: null as any,
  })
  const { currentConditionIndex, nodes, conditions } = storeToRefs(useExamine())
  const {
    setConditionApprover,
    initNodes,
    addConditionApprover,
    delConditionApprover,
  } = useExamine()
  const { conditionType, setConditionType } = useState()
  const { dialogChange } = useDialogStore()

  // flag false新增true设置
  function openConditionDialog(i: number, flag: 'add' | 'edit') {
    setConditionType(flag)
    currentIndex.value = i
    dialogChange(2, true)
  }

  function init() {
    if (conditionType.value === 'edit') {
      const i = currentIndex.value
      initNodes(1, currentIndex.value)

      unref(conditions)[i]?.conditions?.forEach((e) => {
        if (e.conditionType === 1) {
          state.conditionFloorData = e
        }
        if (e.conditionType === 2) {
          state.conditionPerData = e
        }
        if (e.conditionType === 3) {
          state.conditionDeptData = e
        }
      })
    }
  }

  /**
   * @desc 设置所选楼盘
   */
  function setFloor(data) {
    console.log(data)
    if (state.conditionFloorData && state.conditionFloorData.configId) {
      state.conditionFloorData.conditionType = 1
      state.conditionFloorData.conditionName = '所属楼盘'
      state.conditionFloorData.contentIds = data
    } else {
      state.conditionFloorData = {
        conditionType: 1,
        conditionName: '所属楼盘',
        contentIds: data,
      }
    }
    dialogChange(3, false)

    state.conditionFloorData.contentIdsName = unref(houseList)
      ?.filter((e) => data.includes(e.code))
      .map((e) => e.label)
      .join(',')
    dialogChange(4, false)
    console.log(state.conditionFloorData)
  }

  /**
   * @desc 设置申请人
   */
  function setPer(data) {
    console.log(data)
    if (state.conditionPerData && state.conditionPerData.configId) {
      state.conditionPerData.conditionType = 2
      state.conditionPerData.conditionName = '申请人'
      state.conditionPerData.contentIds = data
    } else {
      state.conditionPerData = {
        conditionType: 2,
        conditionName: '申请人',
        contentIds: data,
      }
    }
    console.log(unref(userList), data)
    state.conditionPerData.contentIdsName = unref(userList)
      ?.filter((e) => data.includes(e.code))
      .map((e) => e.label)
      .join(',')
    dialogChange(4, false)
    console.log(state.conditionPerData)
  }

  /**
   * @desc 设置申请人部门
   * @param data
   */
  function setDept(data) {
    if (state.conditionDeptData && state.conditionDeptData.configId) {
      state.conditionDeptData.conditionType = 3
      state.conditionDeptData.conditionName = '申请人部门'
      state.conditionDeptData.contentIds = data
    } else {
      state.conditionDeptData = {
        conditionType: 3,
        conditionName: '申请人部门',
        contentIds: data.map((ele) => ele.id),
        contentIdsName: data.map((ele) => ele.deptName).join(','),
      }
    }
    dialogChange(5, false)
    console.log(data)
  }

  /**
   * @desc 打开楼盘设置弹窗
   */
  function floorClick(index: number) {
    currentConditionIndex.value = index
    dialogChange(3, true)
  }

  /**
   * @desc 打开申请人弹窗
   */
  function perClick(index: number) {
    currentConditionIndex.value = index
    dialogChange(4, true)
  }

  /**
   * @desc 打开申请人部门设置弹窗
   */
  function deptClick(index: number) {
    currentConditionIndex.value = index
    dialogChange(5, true)
  }

  /**
   * @desc 保存
   */
  function onSave() {
    let flag =
      !state.conditionFloorData?.contentIds?.length &&
      !state.conditionPerData?.contentIds?.length &&
      !state.conditionDeptData?.contentIds?.length
    if (flag) {
      ElMessage.error('请设置条件')
      return
    }
    flag = nodes.value.every((e) =>
      e.nodeType === 1 ? true : e.nodeAssigneeIds,
    )
    if (!flag) {
      ElMessage.error('请选择审批人')
      return
    }
    const data = {
      flagPocket: false,
      conditions: [],
      nodes: unref(nodes),
      ord: -1,
    }
    if (state.conditionFloorData?.contentIds?.length) {
      data.conditions.push(state.conditionFloorData)
    }
    if (state.conditionPerData?.contentIds?.length) {
      data.conditions.push(state.conditionPerData)
    }
    if (state.conditionDeptData?.contentIds?.length) {
      data.conditions.push(state.conditionDeptData)
    }
    if (conditionType.value === 'add') {
      addConditionApprover(data, currentIndex.value)
    } else {
      setConditionApprover(
        { ...data, ord: currentIndex.value },
        currentIndex.value,
      )
    }
    dialogChange(2, false)
  }

  /**
   * @desc 删除
   */
  function onDel() {
    //
    if (conditionType.value === 'edit') {
      delConditionApprover(currentIndex.value)
    } else {
      currentIndex.value = -1
    }
    dialogChange(2, false)
  }

  return {
    ...toRefs(state),

    openConditionDialog,

    setFloor,
    setDept,
    setPer,
    floorClick,
    perClick,
    deptClick,
    onSave,
    onDel,
    init,
  }
}
