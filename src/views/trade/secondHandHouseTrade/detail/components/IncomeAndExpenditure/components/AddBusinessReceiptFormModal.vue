<!--
 * @Author: bowen
 * @Date: 2023-02-08 19:52:33
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 17:54:37
 * @Description: 业务收款单
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import * as api from '@/api/trade/secondHand/detail/incomeAndExpenditure/businessReceipt'
import * as depositApi from '@/api/trade/secondHand/detail/deposit'

import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import { useIAEStore } from '@/views/trade/secondHandHouseTrade/detail/store/useIAEStore'

const IAEStore = useIAEStore()
const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit' | 'discharge'>,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const staticList = ref([])
const depositHoldList = ref([])
const form = reactive({
  collectPayMethod: null,
  name: '',
  voucherWater: '',
  remark: '',
  depositIds: [],
})

const handleChangePayMethod = async (e) => {
  if (e === 4) {
    const { data } =
      await depositApi.searchHoldingDataBeforeCreateDepositReceipts({
        dealId: infoStore.primaryId,
      })
    depositHoldList.value = data
  }
}

const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (props.type === 'edit') {
          await api.updateBusinessReceiptList({
            ...form,
            dealId: infoStore.primaryId,
            id: props.data.id,
            version: props.data.version,
          })
          ElMessage.success('修改成功!')
          emits('close')
          IAEStore.getBusinessProjectList()
          return
        }
        await api.saveBusinessReceiptList({
          ...form,
          dealId: infoStore.primaryId,
          businessId: IAEStore.businessId,
        })
        ElMessage.success('提交成功!')
        emits('close')
        IAEStore.getBusinessProjectList()
      } catch (error) {
      } finally {
        submitLoading.value = false
      }
    }
  })
}

/**
 * @description:dialog展示时
 * @return {*}
 */
watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      //  编辑
      if (props.type === 'edit' && props.data.id) {
        const { data } = await api.beforeEditPreviewBusinessReceiptList(
          props.data,
        )
        staticList.value = data.details
        Object.assign(form, data)
        return
      }
      const { data: _staticList } = await api.staticList({
        businessId: IAEStore.businessId,
      })

      staticList.value = _staticList
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    @close="emits('close')"
  >
    <el-form ref="modalFormRef" :model="form" label-width="150px">
      <el-table :data="staticList" empty-text="无项目">
        <el-table-column prop="projectTypeName" label="项目类型" />
        <el-table-column prop="projectDetailName" label="项目明细" />
        <el-table-column prop="collectionAmount" label="待收金额(元)" />
        <el-table-column prop="amount" label="收款金额(元)">
          <template #default="{ row }">
            <el-input
              v-model="row.amount"
              v-number="2"
              placeholder="请填写金额"
            />
          </template>
        </el-table-column>
      </el-table>

      <el-divider content-position="center">银行信息</el-divider>

      <el-form-item label="结算方式">
        <el-select
          v-model="form.collectPayMethod"
          @change="handleChangePayMethod"
        >
          <el-option
            v-for="item in infoStore.enumMap['CollectPayMethodSpecialEnum']"
            :key="item.code"
            :value="item.code"
            :label="item.label"
          />
        </el-select>
        <div v-if="form.collectPayMethod === 4" style="width: 100%">
          <div class="block">
            <template v-if="depositHoldList.length">
              <el-checkbox-group
                v-model="form.depositIds"
                v-for="item in depositHoldList"
                :key="item.id"
                class="jy-align-center"
              >
                <el-checkbox :label="item.id">{{
                  item.voucherCode
                }}</el-checkbox>
                <div style="margin-left: 76px">
                  可用余额:{{ item.tobeReturnedAmount }}元
                </div>
              </el-checkbox-group>
            </template>
            <div
              v-else
              class="el-table__empty-text"
              style="width: 100%; text-align: center"
            >
              无可用定金
            </div>
          </div>
        </div>
      </el-form-item>
      <template v-if="form.collectPayMethod && form.collectPayMethod !== 4">
        <el-form-item prop="name" label="交款人姓名">
          <el-input v-model="form.name" placeholder="请填写交款人姓名" />
        </el-form-item>
        <el-form-item
          label="流水号"
          prop="voucherWater"
          :rules="[
            { required: true, message: '请填写流水号', trigger: 'blur' },
            { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
          ]"
        >
          <el-input v-model="form.voucherWater" placeholder="请填写流水号" />
        </el-form-item>
      </template>

      <el-form-item
        prop="remark"
        label="备注"
        :rules="[
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input
          v-model="form.remark"
          type="textarea"
          placeholder="请填写备注"
          maxlength="50"
          show-word-limit
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >提 交</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.block {
  width: 532px;
  background: #f0f1f2;
  border: 1px solid #e4e7ec;
  margin-top: 17px;
  padding: 12px;
}
</style>
