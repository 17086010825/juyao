<!--
 * @Description: 数据权限-选择成员
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-18 16:45:37
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-18 17:46:49
-->
<script setup lang="ts">
import { usePermStore } from '@/views/backmanagement/perm/store/permStore'
import { isLoading as loading } from '@/utils/http'

const { closeChooseMemberDialog, requestPermMembers, requestSavePermChooseMembers } = usePermStore()

type TransferDataType = {
  id: string
}

const TRANSFER_COLUMNS = [
  {
    label: '姓名',
    prop: 'userNick',
    width: 50,
    checked: true,
    search: true,
  },
  {
    label: '所属部门',
    prop: 'deptName',
    width: 70,
    checked: true,
    search: true,
  },
  {
    label: '职务',
    prop: 'jobName',
    width: 50,
    checked: true,
    search: true,
  },
]

const props = defineProps({
  // 数据权限id
  id: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    default: null,
  },
})

const state = reactive({
  transferData: [] as TransferDataType[],
  transferDefaultChecked: [] as string[],
  transferTitle: `选择成员【${props.title}】`,
  transferColumns: TRANSFER_COLUMNS,
  transferChecked: [] as string[],
})

const submitForm = async () => {
  requestSavePermChooseMembers(props.id, state.transferChecked)
}

// 初始化穿梭框数据
const initTransfer = async () => {
  const data = await requestPermMembers(props.id)
  console.log('data->>>>>>>>>', data)
  state.transferData = data.transferData || []
  state.transferDefaultChecked = data.transferDefaultChecked || []
}

function handleTransferChange(checkedIds: Array<string>) {
  state.transferChecked = checkedIds
}

const showDialogContent = computed(() => {
  return state.transferData?.length > 0
})

initTransfer()
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="900px"
      :close-on-press-escape="false"
      :close-on-click-modal="false"
      :before-close="closeChooseMemberDialog"
    >
      <el-skeleton :loading="loading" :rows="10" animated>
        <ReTransfer
          v-if="showDialogContent"
          :title="state.transferTitle"
          :checked="state.transferDefaultChecked"
          :columns="state.transferColumns"
          :data="state.transferData"
          search-placeholder="请输入姓名、所属部门或职务进行检索"
          @change="handleTransferChange"
        />
      </el-skeleton>
      <template #footer>
        <div v-if="showDialogContent" class="dialog-footer">
          <!-- <div class="footer-message">
            <IconifyIconOffline class="warn-triangle-filled" icon="warn-triangle-filled" />
            <span>该列表只展示没有所属部门的员工</span>
          </div> -->
          <div class="footer-operate">
            <el-button @click="closeChooseMemberDialog">取消</el-button>
            <el-button :loading="loading" type="primary" @click="submitForm">确定</el-button>
          </div>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-bottom: 0;
  min-height: 500px;
}
.dialog-footer {
  display: flex;
  align-items: center;
  // justify-content: space-between;
  .footer-message {
    display: flex;
    gap: 4px;
    align-items: center;
    .warn-triangle-filled {
      font-size: 1rem;
      color: #f44336;
    }
    span {
      color: #f44336;
      font-size: 14px;
    }
  }
  .footer-operate {
    display: flex;
  }
}
</style>
