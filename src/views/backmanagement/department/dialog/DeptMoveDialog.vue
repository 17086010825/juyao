<!--
 * @Description: 部门移动Dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-21 14:08:36
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-14 11:28:05
-->
<script setup lang="ts">
import { useDepartmentStore } from '@/views/backmanagement/department/store/departmentStore'
import { isLoading as loading } from '@/utils/http'
import type Node from 'element-plus/es/components/tree/src/model/node'

const { deptState, requestDeptTree, closeDeptMoveDialog, requestSaveDeptMove } = useDepartmentStore()

interface TreeType {
  id: number
  name: string
  isLeaf: boolean
  pid: string
  pidRoot: boolean
}

const props = defineProps({
  ids: {
    type: Array<string>,
    default: () => [],
  },
})

const treeState = reactive({
  activeId: null,
  isLeaf: null,
})

const treeProps = {
  label: 'deptName',
  isLeaf: 'isLeaf',
}

const submitForm = async () => {
  const params = props.ids.map((v) => ({
    deptId: v, // 原节点Id
    newPid: treeState.activeId, // 目标节点
    isLeaf: treeState.isLeaf ? 1 : 0, // 目标节点原来是否为叶子节点
  }))
  requestSaveDeptMove(params)
}

const handleClickNode = (node: TreeType) => {
  console.log('🚀 ~ file: DeptMoveDialog.vue ~ line 55 ~ handleClickNode ~ node', node)
  // 记录目标row
  deptState.targetRefRow = node
  treeState.activeId = node.id
  treeState.isLeaf = node.isLeaf
}

const loadNode = (node: Node, resolve: (data: TreeType[]) => void) => {
  setTimeout(async () => {
    const { data = {} } = node
    const tree = await requestDeptTree(data.id)
    resolve(tree)
  }, 0)
}
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      width="460px"
      title="移动至选择部门"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeDeptMoveDialog"
      top="10vh"
    >
      <el-tree
        :props="treeProps"
        :load="loadNode"
        accordion
        lazy
        class=""
        :expand-on-click-node="false"
        @node-click="handleClickNode"
      >
        <template #default="{ node, data }">
          <div class="custom-tree-node" :class="treeState.activeId === data.id ? 'node-active' : ''">
            <IconifyIconOffline v-if="treeState.activeId === data.id" icon="select" class="select-icon" />
            {{ node.label }}
          </div>
        </template>
      </el-tree>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDeptMoveDialog">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.custom-tree-node {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  .select-icon {
    color: #fff;
    font-size: 1.5rem;
    padding-left: 10px;
    margin-right: 6px;
  }
}
.node-active {
  background-color: #2196f3;
  color: #fff;
  width: 350px;
}
:deep(.el-dialog__body) {
  padding-bottom: 0;
  padding-top: 0;
}
</style>
