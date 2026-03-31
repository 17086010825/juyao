<!--
 * @Description: 角色分配菜单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-22 14:19:12
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 14:44:26
-->
<script setup lang="ts">
import { useRoleStore } from '../store/roleStore'
import { isLoading as loading } from '@/utils/http'
import { findTreeNode } from '@/utils/utils'
import type * as RoleType from '@/views/backmanagement/role/types'

const props = defineProps({
  // 角色id
  id: {
    type: String,
    required: true,
  },
  type: {
    type: String as PropType<RoleType.AssignMenuDialogType>,
    required: true,
  },
})

const treeRef = ref()
const treeProps = {
  value: 'id',
  label: 'title',
  children: 'children',
}

const {
  assignMenuState,
  initMenuTree,
  requestSaveAssignMenu,
  requestAppSaveAssignMenu,
  closeAssignMenuDialog,
} = useRoleStore()

const getCheckedParentIds = () => {
  const checked = treeRef.value.getCheckedKeys()
  let rolePerms = []
  checked.forEach((v) => {
    const treeNode = findTreeNode(assignMenuState.treeList, v, 'id')
    rolePerms.push({
      permId: v,
      parentIds: treeNode.parentIds,
    })
  })

  return rolePerms
}

const submitForm = () => {
  const checked = treeRef.value.getCheckedKeys()
  if (props.type === 'pc') {
    const rolePerms = getCheckedParentIds()
    requestSaveAssignMenu(props.id, rolePerms)
  }
  if (props.type === 'app') {
    requestAppSaveAssignMenu(props.id, checked)
  }
}

initMenuTree(props.type)
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="分配菜单权限"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeAssignMenuDialog"
    >
      <el-tree-v2
        ref="treeRef"
        :data="assignMenuState.treeList"
        :props="treeProps"
        :default-checked-keys="assignMenuState.checked"
        show-checkbox
        accordion
        :height="400"
      >
        <template #default="{ node, data }">
          <div class="custom-tree-node">
            <span class="tree-name">{{ node.label }}</span>
            <span v-if="data.menuType === 1" class="tree-tag blue">菜 单</span>
            <span v-else class="tree-tag orange">按 钮</span>
          </div>
        </template>
      </el-tree-v2>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeAssignMenuDialog">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.custom-tree-node {
  width: 140px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .tree-tag {
    display: inline-block;
    width: 40px;
    height: 20px;
    line-height: 20px;
    font-size: 12px;
    border-radius: 2px;
    text-align: center;
    margin-left: 8px;
    &.blue {
      border: 1px solid rgba(51, 112, 255, 0.5);
      background: rgba(51, 112, 255, 0.08);
      color: #3370ff;
    }
    &.orange {
      border: 1px solid rgba(255, 94, 33, 0.5);
      background: rgba(255, 94, 33, 0.08);
      color: #ff5e21;
    }
  }
}
// :deep(.el-tree) {
//   .el-tree-node__content {
//     height: 24px;
//     margin-bottom: 10px;
//   }
//   .el-icon-caret-right {
//     background: url(~@/assets/svg/tree-right.svg) center center no-repeat;
//     padding: 0;
//     width: 16px;
//     height: 16px;
//     margin-right: 8px;
//     &::before {
//       content: '';
//     }
//   }
//   .is-leaf {
//     &.el-icon-caret-right {
//       opacity: 0;
//     }
//   }
// }

// :deep .el-tree {
//   .el-tree-node__content {
//     height: 24px;
//     margin-bottom: 10px;
//   }
//   .el-icon-caret-right {
//     background: url(~@/assets/icon/tree-right.svg) center center no-repeat;
//     padding: 0;
//     width: 16px;
//     height: 16px;
//     margin-right: 8px;
//     &::before {
//       content: "";
//     }
//   }
//   .is-leaf {
//     &.el-icon-caret-right {
//       opacity: 0;
//     }
//   }
// }
</style>
