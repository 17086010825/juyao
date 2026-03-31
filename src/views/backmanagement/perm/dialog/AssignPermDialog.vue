<!--
 * @Description: 菜单分配数据权限
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-16 09:06:27
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-26 14:44:04
-->
<script setup lang="ts">
import type * as PermType from '@/views/backmanagement/perm/types'
import { isLoading as loading } from '@/utils/http'
import useAssignPermDialog from '@/views/backmanagement/perm/hook/useAssignPermDialog'
import FirstStyle from '@/views/backmanagement/perm/components/FirstStyle.vue'
import SecondStyle from '@/views/backmanagement/perm/components/SecondStyle.vue'
import ThirdStyle from '@/views/backmanagement/perm/components/ThirdStyle.vue'
import FourthStyle from '@/views/backmanagement/perm/components/FourthStyle.vue'
import FifthStyle from '@/views/backmanagement/perm/components/FifthStyle.vue'
import SixthStyle from '@/views/backmanagement/perm/components/SixthStyle.vue'
import SeventhStyle from '@/views/backmanagement/perm/components/SeventhStyle.vue'
import EighthStyle from '@/views/backmanagement/perm/components/EighthStyle.vue'
import NinthStyle from '@/views/backmanagement/perm/components/NinthStyle.vue'
import TenthStyle from '@/views/backmanagement/perm/components/TenthStyle.vue'
import EleventhStyle from '@/views/backmanagement/perm/components/EleventhStyle.vue'
import TwelfthStyle from '@/views/backmanagement/perm/components/TwelfthStyle.vue'
import ThirteenthStyle from '@/views/backmanagement/perm/components/ThirteenthStyle.vue'
import FourteenthStyle from '@/views/backmanagement/perm/components/FourteenthStyle.vue'

const firstStyleRef = ref(null)
const {
  permState,
  requestMenuTree,
  handleMenuClick,
  requestSaveAssignPerm,
  requestSaveAppAssignPerm,
  closeAssignPermDialog,
} = useAssignPermDialog(firstStyleRef)

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 列表id
  listId: {
    type: String,
    required: true,
  },
  type: {
    type: String as PropType<PermType.AssignPermDialogType>,
    required: true,
  },
})

// 左侧菜单树
const treeRef = ref(null)
// 表单数据
const permFormData = ref(null)

const treeProps = {
  value: 'id',
  label: 'title',
  children: 'children',
}

const isDisabled = computed(() => {
  return !permState.activePermDataType
})

// 保存
const submitForm = () => {
  console.log('params:', permFormData.value)
  if (props.type === 'pc') {
    requestSaveAssignPerm(props.listId, permFormData.value, emits)
  }

  if (props.type === 'app') {
    requestSaveAppAssignPerm(props.listId, permFormData.value, emits)
  }
}

const handlePermChange = (data: any) => {
  console.log('data::::', data)
  permFormData.value = data
}

const init = async () => {
  await requestMenuTree(props.type, props.listId)
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="860px"
      title="为菜单配置数据权限"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeAssignPermDialog(emits)
        }
      "
    >
      <div class="setting-content">
        <div class="left-panel">
          <el-tree-v2
            ref="treeRef"
            :data="permState.leftMenuTree"
            :props="treeProps"
            :expand-on-click-node="false"
            :height="400"
            @node-click="handleMenuClick"
          >
            <template #default="{ node, data }">
              <div
                class="custom-tree-node"
                :class="
                  permState.activeNode?.id === data.id ? 'node-active' : ''
                "
              >
                <div class="tree-name">{{ node.label }}</div>
                <div class="tree-description">
                  {{ data.permDatas ? data.permDatas.join(',') : '' }}
                </div>
              </div>
            </template>
          </el-tree-v2>
        </div>
        <div class="right-panel">
          <div class="right-panel-title">配置权限范围</div>
          <!-- 常规样式 -->
          <FirstStyle
            v-if="permState.activePermDataType === 1"
            ref="firstStyle"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 二手房源-仅商圈 -->
          <SecondStyle
            v-if="permState.activePermDataType === 2"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 二手房源-常规+商圈 -->
          <ThirdStyle
            v-if="permState.activePermDataType === 3"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 二手房源-状态分页无人员 -->
          <FourthStyle
            v-if="permState.activePermDataType === 4"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 二手房源-状态分页 -->
          <FifthStyle
            v-if="permState.activePermDataType === 5"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 新房-仅楼盘 -->
          <SixthStyle
            v-if="permState.activePermDataType === 6"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!--新房 -->
          <SeventhStyle
            v-if="permState.activePermDataType === 7"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 交易 -->
          <EighthStyle
            v-if="permState.activePermDataType === 8"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 新房平台 -->
          <NinthStyle
            v-if="permState.activePermDataType === 9"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 限时闪卖交易 -->
          <TenthStyle
            v-if="permState.activePermDataType === 10"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 交易(仅交易创建人) -->
          <EleventhStyle
            v-if="permState.activePermDataType === 11"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 交易(交易创建人+业务项目单分成人) -->
          <TwelfthStyle
            v-if="permState.activePermDataType === 12"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 交易(仅业务项目单创建人) -->
          <ThirteenthStyle
            v-if="permState.activePermDataType === 13"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />

          <!-- 交易(业务项目单创建人+业务项目单分成人) -->
          <FourteenthStyle
            v-if="permState.activePermDataType === 14"
            :active-node="permState.activeNode"
            @change="handlePermChange"
          />
        </div>
      </div>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeAssignPermDialog(emits)">取消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            :disabled="isDisabled"
            @click="submitForm"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.setting-content {
  display: flex;
  justify-content: space-between;
  gap: 20px;

  .left-panel {
    width: 400px;

    .custom-tree-node {
      width: 340px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 2px 8px;
      border-radius: 2px;

      .tree-name {
      }

      .tree-description {
      }
    }
  }

  .right-panel {
    width: 400px;

    .right-panel-title {
      font-weight: bold;
    }

    .is-unable {
      pointer-events: none;
      cursor: not-allowed;
    }

    .right-panel-content {
      .select-padding {
        padding-left: 24px;
      }
    }
  }
}

.node-active {
  background-color: #2196f3;
  color: #fff;
  width: 350px;
}
</style>
