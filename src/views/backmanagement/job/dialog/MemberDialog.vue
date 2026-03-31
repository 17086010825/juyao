<!--
 * @Description: 职务选择成员
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-23 09:46:58
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-11 09:10:19
-->
<script setup lang="ts">
import { useJobStore } from '@/views/backmanagement/job/store/jobStore'
import { isLoading as loading } from '@/utils/http'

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
    width: 50,
    checked: true,
    search: false,
  },
]

const { memberDialogState, closeMemberDialog, requestJobMembers, requestSaveMembers } = useJobStore()

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const state = reactive({
  transferData: [] as TransferDataType[],
  transferDefaultChecked: [] as string[],
  transferTitle: `选择成员【${memberDialogState.jobName}】`,
  transferColumns: TRANSFER_COLUMNS,
  transferChecked: [] as string[],
})

const submitForm = async () => {
  if (state.transferData?.length === 0) {
    return
  }
  requestSaveMembers(props.id, state.transferChecked)
}

// 初始化穿梭框数据
const initTransfer = async () => {
  const data = await requestJobMembers(props.id)
  state.transferData = data.transferData || []
  state.transferDefaultChecked = data.transferDefaultChecked || []

  // state.transferData = transferData
  // state.transferDefaultChecked = transferChecked
  // state.transferColumns = transferColumns
  // state.transferTitle = `选择成员【${memberDialogState.jobName}】`
  // console.log('state:', state)
}

function handleTransferChange(checkedIds: Array<string>) {
  state.transferChecked = checkedIds
}

const transferChecked = [122, 223]

const transferColumns = [
  {
    label: '姓名',
    prop: 'name',
    width: 50,
    checked: true,
    search: true,
  },
  {
    label: '所属部门',
    prop: 'dept',
    width: 50,
    checked: true,
    search: false,
  },
]

const transferData = [
  {
    id: 122,
    name: '张三',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 223,
    name: '李四',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 3,
    name: '王五',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 4,
    name: '赵六',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 5,
    name: '王五1',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 6,
    name: '赵六1',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 7,
    name: '王五1',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 8,
    name: '赵六1',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 9,
    name: '王五2',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 10,
    name: '赵六10',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 11,
    name: '王五11',
    dept: '东南战区-二道区-花湖A店',
  },
  {
    id: 12,
    name: '赵六12',
    dept: '东南战区-二道区-花湖A店',
  },
]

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
      :before-close="closeMemberDialog"
    >
      <el-skeleton :loading="loading" :rows="10" animated>
        <ReTransfer
          v-if="showDialogContent"
          :title="state.transferTitle"
          :checked="state.transferDefaultChecked"
          :columns="state.transferColumns"
          :data="state.transferData"
          search-placeholder="请输入姓名、所属部门进行检索"
          @change="handleTransferChange"
        />
        <el-empty v-else description="暂无数据" />
      </el-skeleton>
      <template #footer>
        <div v-if="showDialogContent" class="dialog-footer">
          <!-- <div class="footer-message">
            <IconifyIconOffline
              class="warn-triangle-filled"
              icon="warn-triangle-filled"
            />
            <span>该列表只展示没有所属部门的员工</span>
          </div> -->
          <div class="footer-operate">
            <el-button @click="closeMemberDialog">取消</el-button>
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
  justify-content: flex-end;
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
