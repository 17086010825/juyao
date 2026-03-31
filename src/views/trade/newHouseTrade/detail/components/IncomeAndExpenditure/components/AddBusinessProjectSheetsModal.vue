<!--
 * @Author: bowen
 * @Date: 2023-02-08 19:21:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-24 08:31:56
 * @Description: 业务项目单
-->
<script setup lang="ts">
import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'
import { checkNumber } from '@/utils/form/index'
import * as api from '@/api/trade/newHouse/detail/incomeAndExpenditure/businessProject'
import { ElMessage } from 'element-plus'
import { useIAEStore } from '@/views/trade/newHouseTrade/detail/store/useIAEStore'

const IAEStore = useIAEStore()

const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit' | 'discharge'>,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close', 'refresh'])

const activeTab = ref('rule')

const modalFormRef = ref(null)
const submitLoading = ref(false)
// 选择的佣金id
const selectedId = ref(null)
// 列表过期状态2=未过期
const overdue = ref(2)
// 金额用
const form = reactive({
  /** 金额 */
  amount: null,
  /** 税点 */
  taxPoint: null,
})

/** 佣金规则列表 */
const ruleList = ref([])

/**
 * @description: 表格行选中
 * @param {*} e
 * @return {*}
 */
const handleRowClick = (e) => {
  selectedId.value = e.id
}

/**
 * @description: 选中className
 * @param {*} row
 * @param {*} rowIndex
 * @return {*}
 */
const handleRowClassName = ({ row, rowIndex }) => {
  return selectedId.value === row.id ? 'el-table-selected' : ''
}

/**
 * @description: 提交
 * @return {*}
 */
const handleSubmit = async () => {
  if (activeTab.value === 'amount') {
    modalFormRef.value.validate(async (valid) => {
      if (valid) {
        submitLoading.value = true
        try {
          await api.saveBusinessProjectListWithAmount({
            ...form,
            dealId: infoStore.primaryId,
          })

          ElMessage.success('提交成功!')
          emits('close')
          // 刷新列表
          IAEStore.getBusinessProjectList()
        } catch (error) {
          // handle error
        } finally {
          submitLoading.value = false
        }
      }
    })
  } else {
    submitLoading.value = true
    try {
      await api.saveBusinessProjectListWithRule({
        ruleId: selectedId.value,
        dealId: infoStore.primaryId,
      })

      ElMessage.success('提交成功!')
      emits('close')
      // 刷新列表
      IAEStore.getBusinessProjectList()
    } catch (error) {
      // handle error
    } finally {
      submitLoading.value = false
    }
  }
}

/**
 * @description: 获取佣金规则列表
 * @return {*}
 */
const getRulesList = async () => {
  const { data } = await api.businessProjectListWithRuleList({
    overdue: overdue.value,
    houseId: infoStore.primaryInfo.houseId,
  })
  ruleList.value = data
}

/**
 * @description:dialog展示时
 * @return {*}
 */
watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      getRulesList()
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    width="1000px"
    destroy-on-close
    @close="
      () => {
        emits('close')
      }
    "
  >
    <el-tabs v-model="activeTab">
      <el-tab-pane label="选择佣金金额" name="rule">
        <div>
          <el-radio-group v-model="overdue" @change="getRulesList()">
            <el-radio
              v-for="item in infoStore.enumMap['OverdueEnum']"
              :key="item.code"
              :label="item.code"
              :disabled="item.code === 3"
            >
              {{ item.label }}
            </el-radio>
          </el-radio-group>
        </div>
        <el-table
          :data="ruleList"
          :row-class-name="handleRowClassName"
          @row-click="handleRowClick"
        >
          <el-table-column type="index" width="80" label="序号" />
          <el-table-column prop="platformName" label="合作方" />
          <el-table-column prop="platformTypeName" label="平台类型" />
          <el-table-column prop="shopCommissionAmount" label="门店佣金" />
          <el-table-column prop="commissionTaxPoint" label="税点" />
          <el-table-column prop="settlementModeName" label="结佣方式" />
          <el-table-column prop="startDate" label="开始时间" />
          <el-table-column prop="endDate" label="截止时间" />
          <el-table-column prop="remarks" label="备注" />
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="选择金额" name="amount">
        <el-form ref="modalFormRef" :model="form" label-width="120px">
          <el-form-item
            prop="amount"
            label="佣金金额"
            v-number="2"
            :rules="[
              { required: true, message: '请填写佣金金额', trigger: 'blur' },
            ]"
          >
            <el-input v-model="form.amount" placeholder="请填写佣金金额" />
          </el-form-item>
          <el-form-item
            prop="taxPoint"
            label="税点"
            v-number="2"
            :rules="[
              { required: true, message: '请填写税点', trigger: 'blur' },
              {
                min: 0,
                max: 100,
                validator: checkNumber,
                message: '请正确填写税点，限制：0~100',
                trigger: 'blur',
              },
            ]"
          >
            <el-input v-model="form.taxPoint" placeholder="请填写税点">
              <template #append>%</template>
            </el-input>
          </el-form-item>
        </el-form>
      </el-tab-pane>
    </el-tabs>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
:deep(.el-input-group) {
  width: 300px;
}
</style>
<style>
.el-table-selected {
  background: var(--el-color-primary-light-9) !important;
}
</style>
