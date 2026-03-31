<!--
 * @Description 设置审批人弹窗
 * @verson: 1.0
 * @Author: 吴东宇
 * @Date: 2022-10-10 07:53:10
 * @LastEditors: wudongyu
  * @Date: 2022-10-10 07:53:10
-->

<script lang="ts" setup>
import PeopleManySearch from '@/components/linkage/PeopleManySearch.vue'
import * as commonApi from '@/api/common'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'
import { storeToRefs } from 'pinia'
import { useExamine } from '@/views/backmanagement/config/process/store/examineStore'
import { useSetPer } from '@/views/backmanagement/config/process/hook/useSetPer'
import { useEnum } from '@/views/backmanagement/config/process/hook/useEnum'

const { roleEnum } = useEnum()
const enumMap = inject('enumMap')
const { getDialogData, dialogChange } = useDialogStore()
const { typeName, visible } = toRefs(getDialogData(1))
const { nodes, currentNodeOrd, currentType } = storeToRefs(useExamine())
const { approverForm, onComplete, onDel, approverFormRules, getData } =
  useSetPer()
const approverFormRef = ref()
const peopleSearchRef = ref()

// 关闭弹窗
const onClose = () => {
  dialogChange(1, false)
}
function getDataByTree(tree) {
  tree.forEach((e) => {
    if (
      e.id ===
      approverForm.nodeAssigneeIds[approverForm.nodeAssigneeIds.length - 1]
    ) {
      approverForm.nodeAssigneeIdsName = e.deptName
      return
    }
    if (e.children?.length) {
      getDataByTree(e.children)
    }
  })
}
watch(
  () => approverForm.nodeAssigneeIds,
  (val) => {
    const tree = unref(peopleSearchRef)?.tree
    if (val.length && tree) {
      getDataByTree(tree)
    }
  },
  { deep: true },
)
onMounted(() => {
  if (currentType.value === 1) {
    const previewNode = nodes.value.find(
      (e) => e.nodeOrd === currentNodeOrd.value,
    )
    // 回显
    getData(previewNode)
  }
})
</script>
<template>
  <div>
    <el-dialog v-model="visible" :before-close="onClose" :title="typeName">
      <el-form
        ref="approverFormRef"
        :model="approverForm"
        :rules="approverFormRules"
        class="form"
        label-width="120px"
      >
        <el-form-item prop="nodeName" label="节点名称：">
          <el-input
            v-model="approverForm.nodeName"
            class="w-200px"
            placeholder="请输入节点名称"
          />
        </el-form-item>
        <el-form-item prop="nodeType" label="审批人：">
          <el-select v-model="approverForm.nodeType" class="w-200px">
            <el-option
              v-for="item in enumMap['NodeTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="approverForm.nodeType === 0"
          prop="nodeAssigneeIds"
          label="选择人："
        >
          <PeopleSearch
            ref="peopleSearchRef"
            v-model="approverForm.nodeAssigneeIds"
          />
        </el-form-item>
        <el-form-item
          v-if="approverForm.nodeType === 2"
          prop="nodeAssigneeIds"
          label="角色："
        >
          <el-select v-model="approverForm.nodeAssigneeIds[0]" class="w-200px">
            <el-option
              v-for="item in roleEnum"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <footer class="flex justify-end">
        <el-button type="danger" @click="onDel">删 除</el-button>
        <el-button type="success" @click="onComplete(approverFormRef)"
          >完 成</el-button
        >
      </footer>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
