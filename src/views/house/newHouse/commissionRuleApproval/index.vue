<!--
 * @Author: bowen
 * @Date: 2022-11-01 16:03:26
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-11 10:23:09
 * @Description: 甲方佣金规则审核
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import RejectDialogVue from '@/components/Reject/RejectDialog.vue'
import TableVue from './components/Table.vue'
import { usePartyARuleAuditStore } from './store/usePartyARuleAuditStore'
import { commissionRulePass } from '@/api/house/newHouse/commissionRule'
import useMessage from '@/hook/useMessage'
// import { partyARuleAuditPassed, partyARuleAuditReject } from '@/api/newHousePlatform/auditManagement/partyARuleAudit'

const router = useRouter()
const partyARuleAuditStore = usePartyARuleAuditStore()
const { messageBoxLoadingStatus, messageBox } = useMessage()

const modal = reactive({
  title: '',
  visible: false,
  status: 'add',
  data: new Map(),
})

const rejectModal = reactive({
  visible: false,
  title: '驳回原因',
  data: {},
})

const tab = [
  {
    label: '全部',
    code: '',
  },
  {
    label: '待审核',
    code: '2',
  },
  {
    label: '已通过',
    code: '3',
  },
  {
    label: '已驳回',
    code: '5',
  },
]

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  partyARuleAuditStore.getList()
}

/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  partyARuleAuditStore.listParamsReset()
  partyARuleAuditStore.getList()
}

/**
 * @description: 翻页
 * @param {*} current
 * @return {*}
 */
const handleCurrentChange = (current) => {
  partyARuleAuditStore.listParams.current = current
  partyARuleAuditStore.getList()
}

/**
 * @description: 通过
 * @param {*} row
 * @return {*}
 */
const handlePassed = (row) => {
  messageBox('通过', () => commissionRulePass(row), 'warning').then(() => {
    partyARuleAuditStore.getList()
  })
}

/**
 * @description: 驳回
 * @return {*}
 */
const handleReject = async () => {
  rejectModal.visible = false
}

/**
 * @description: 详情
 * @param {*} row
 * @return {*}
 */
const handleDetail = (row) => {
  router.push({ name: 'buildingDetail', params: { id: row.houseId } })
}

const handleChangeTab = (v) => {
  partyARuleAuditStore.getList()
}

onMounted(() => {
  partyARuleAuditStore.getList()
  partyARuleAuditStore.getPartners()
})
</script>

<template>
  <div>
    <el-tabs v-model="partyARuleAuditStore.listParams.checkStatus" type="card" @tab-change="handleChangeTab">
      <el-tab-pane v-for="item in tab" :key="item.label" :label="item.label" :name="item.code" />
    </el-tabs>
    <TableBox
      :loading="partyARuleAuditStore.listLoadingStatus"
      :total="partyARuleAuditStore.listTotal"
      :show-add="false"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="区域选择">
              <el-select v-model="partyARuleAuditStore.listParams.area" placeholder="请选择">
                <el-option v-for="item in []" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </QueryItem>
            <QueryItem label="楼盘名称">
              <el-input v-model="partyARuleAuditStore.listParams.villageName" placeholder="请输入楼盘名称" />
            </QueryItem>
            <QueryItem label="合作方">
              <el-select v-model="partyARuleAuditStore.listParams.platformId" placeholder="请选择">
                <el-option
                  v-for="item in partyARuleAuditStore.partnersOption"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="审核状态">
              <el-select v-model="partyARuleAuditStore.listParams.checkStatus" placeholder="请选择">
                <el-option v-for="item in tab" :key="item.code" :label="item.label" :value="item.code" />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :data="partyARuleAuditStore.list"
          :max-height="maxHeight"
          @handle-passed="handlePassed"
          @handle-reject="
            (row) => {
              rejectModal.visible = true
              rejectModal.data = {
                id: row.id,
                version: row.version,
              }
            }
          "
          @handle-detail="handleDetail"
        />
      </template>
    </TableBox>
    <RejectDialogVue
      v-if="rejectModal.visible"
      field="rejectReason"
      fetch-fn="commissionRuleReject"
      :params="rejectModal.data"
      @close="rejectModal.visible = false"
      @submit="handleReject"
    />
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-tabs--card > .el-tabs__header .el-tabs__item.is-active) {
  color: #fff;
  background: var(--el-color-primary);
}
</style>
