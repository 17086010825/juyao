<!--
 * @Author: bowen
 * @Date: 2022-10-17 15:29:02
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-13 20:15:07
 * @Description: 公司规则
-->
<script setup lang="ts">
import DotStatus from '@/components/DotStatus/index.vue'

import { useInfoStore } from '@/views/house/newHouse/detail/store/useInfoStore'
import useRuleEnum from '../../hooks/useRuleEnum'
import { useCompanyRuleStore } from './store/useCompanyRuleStore'

import EditARulesModalVue from './components/EditARulesModal/index.vue'
import EditDateModalVue from './components/EditDateModal/index.vue'
import RejectModalVue from '@/components/Reject/RejectModal.vue'

import useMessage from '@/views/house/newHouse/hooks/useMessage'
import { deleteRule } from '@/api/house/newHouse/detail/commissionRule'

import { PERM } from '@/directives/permission/Perm'

const infoStore = useInfoStore()
const companyRuleStore = useCompanyRuleStore()
const props = defineProps({
  id: { type: String },
  hideEditBtn: Boolean,
})

const modal = reactive({
  visible: false,
  title: '编辑聚垚规则',
  type: 'add',
  data: new Map(),
})

const modalDate = reactive({
  visible: false,
  title: '修改截止时间',
  data: new Map(),
})

const rejectModal = reactive({
  visible: false,
  title: '驳回',
  data: {
    id: null,
    version: 0,
  },
})

// scroll高度
const height = ref(0)

const { checkStatusEnum, commissionType } = useRuleEnum()
const { messageBox } = useMessage()

const handleChangeRadio = () => {
  companyRuleStore.getRuleList()
}

/**
 * @description: 审核
 * @return {*}
 */
const handleCheck = (row) => {
  // messageBox(
  //   '审核',
  //   () =>
  //     checkARules({
  //       id: row.id,
  //       version: row.version,
  //     }),
  //   'warning'
  // ).then(() => {
  //   companyRuleStore.getPartyARule()
  //   merchantRuleStore.getMerchantRulesList()
  // })
}

/**
 * @description: 驳回
 * @return {*}
 */
const handleReject = (form) => {
  // rejectARules({
  //   id: rejectModal.data.id,
  //   version: rejectModal.data.version,
  //   rejectReason: form.rejectReason,
  // }).then((res) => {
  //   if (res.code === 200) {
  //     ElMessage({
  //       type: 'success',
  //       message: '通过成功!',
  //     })
  //     rejectModal.visible = false
  //     companyRuleStore.getPartyARule()
  //     merchantRuleStore.getMerchantRulesList()
  //   }
  // })
}

/**
 * @description: 删除
 * @return {*}
 */
const handleDelete = (row) => {
  messageBox(
    '删除',
    () =>
      deleteRule({
        id: row.id,
        version: row.version,
      }),
    'warning'
  ).then(() => {
    companyRuleStore.getRuleList()
  })
}

/**
 * @description:修改截止时间
 * @return {*}
 */
const handleChangeEndDate = (row) => {
  modalDate.data.set('endDate', row.endDate)
  modalDate.data.set('id', row.id)
  modalDate.data.set('version', row.version)
  modalDate.visible = true
}

/**
 * @description:编辑
 * @param {*} row
 * @return {*}
 */
const handleEdit = (row) => {
  for (const key in row) {
    if (Object.prototype.hasOwnProperty.call(row, key)) {
      const element = row[key]
      modal.data.set(key, element)
    }
  }
  modal.type = 'edit'
  modal.visible = true
  modal.title = '编辑佣金规则'
}

/**
 * @description:新增
 * @param {*}
 * @return {*}
 */
const handleAdd = () => {
  modal.data.clear()
  modal.type = 'add'
  modal.title = '新增佣金规则'
  modal.visible = true
}
onMounted(() => {
  const clientHeight = document.documentElement.clientHeight
  const navBarHeight = 48 + 38 + 150 + 41 + 15 + 40 + 15 + 32 + 12
  height.value = clientHeight - navBarHeight

  companyRuleStore.houseId = props.id
  companyRuleStore.getRuleList()
})
</script>

<template>
  <div>
    <div style="display: flex; justify-content: space-between">
      <el-radio-group v-model="companyRuleStore.expiryStatus" @change="handleChangeRadio">
        <el-radio :label="1">全部</el-radio>
        <el-radio :label="2">未到期</el-radio>
        <el-radio :label="3">已过期</el-radio>
      </el-radio-group>
      <el-button v-if="!hideEditBtn" type="primary" @click="handleAdd">新增规则</el-button>
    </div>
    <el-table :data="companyRuleStore.list" :max-height="height">
      <el-table-column prop="number" label="规则序号" :width="80" />
      <el-table-column prop="platformName" label="合作方" />
      <el-table-column prop="platformTypeName" label="平台类型" />
      <el-table-column prop="commissionTypeName" label="佣金类型" :width="150" />
      <el-table-column prop="commissionAmount" label="总佣金" :width="100">
        <template #default="{ row }"> {{ row.commissionAmount }} </template>
      </el-table-column>
      <el-table-column prop="commissionTaxPoint" label="总税点">
        <template #default="{ row }"> {{ row.commissionTaxPoint }}</template>
      </el-table-column>
      <el-table-column prop="firmCommissionAmount" label="公司佣金" :width="100">
        <template #default="{ row }"> {{ row.firmCommissionAmount }} </template>
      </el-table-column>
      <!-- <el-table-column prop="firmCommissionTaxPoint" label="公司税点">
        <template #default="{ row }"> {{ row.firmCommissionTaxPoint }}%</template>
      </el-table-column> -->
      <el-table-column prop="invoiceTypeName" label="发票类型" />
      <el-table-column prop="settlementModeName" label="结佣方式" />
      <el-table-column prop="startDate" label="开始时间" :width="100" />
      <el-table-column prop="endDate" label="截止时间" :width="100" />
      <el-table-column prop="remarks" label="备注" show-overflow-tooltip />
      <el-table-column prop="checkStatus" label="审核状态">
        <template #default="{ row }">
          <DotStatus :status="row.checkStatus">
            {{ checkStatusEnum[row.checkStatus] }}
          </DotStatus>
        </template>
      </el-table-column>
      <el-table-column v-if="!hideEditBtn" label="操作" width="200px" fixed="right">
        <template #default="{ row }">
          <div class="jy-table-operator-box">
            <el-link v-auth="[row.butPcPerm, PERM.edit]" type="primary" @click="handleEdit(row)">修改</el-link>
            <el-link v-auth="[row.butPcPerm, PERM.delete]" type="primary" @click="handleDelete(row)">删除</el-link>
            <el-link v-auth="[row.btnPcPerm, PERM.edit_end_time]" type="primary" @click="handleChangeEndDate(row)"
              >修改截止时间</el-link
            >
          </div>
        </template>
      </el-table-column>
    </el-table>

    <EditARulesModalVue
      :visible="modal.visible"
      :title="modal.title"
      :data="modal.data"
      :type="modal.type"
      :house-info="infoStore.houseInfo"
      @close="modal.visible = false"
      @after-modal-submit="
        () => {
          modal.visible = false
          companyRuleStore.getRuleList()
        }
      "
    />

    <EditDateModalVue
      :visible="modalDate.visible"
      :title="modalDate.title"
      :data="modalDate.data"
      @close="modalDate.visible = false"
      @after-modal-submit="
        () => {
          modalDate.visible = false
          companyRuleStore.getRuleList()
        }
      "
    />

    <RejectModalVue
      :visible="rejectModal.visible"
      :title="rejectModal.title"
      @close="rejectModal.visible = false"
      @reject="handleReject"
    />
  </div>
</template>

<style lang="scss" scoped></style>
