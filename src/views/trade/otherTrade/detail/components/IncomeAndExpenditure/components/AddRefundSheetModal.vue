<!--
 * @Author: bowen
 * @Date: 2023-02-09 13:50:54
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 17:57:37
 * @Description: 退款单
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import FileUploadVue from '@/components/ReUpload/FileUpload.vue'
import * as api from '@/api/trade/other/detail/incomeAndExpenditure/refund'
import * as publicApi from '@/api/trade/other/detail/incomeAndExpenditure/public'
import { useInfoStore } from '@/views/trade/otherTrade/detail/store/useInfoStore'
import { useIAEStore } from '@/views/trade/otherTrade/detail/store/useIAEStore'
import useBank from '@/hook/useBank'

const IAEStore = useIAEStore()
const infoStore = useInfoStore()
const { bankList, getBankList } = useBank()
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
const costData = ref({
  unCollectedIntermediaryCostAmount: 0,
  unCollectedFinanceCostAmount: 0,
  collectedIntermediaryCostAmount: 0,
  collectedFinanceCostAmount: 0,
})

const defaultForm = () => ({
  bankId: '',
  bankCardNum: null,
  name: '',
  remark: '',
  fileUrls: [],
  details: [],
})

const form = reactive(defaultForm())

const handleUpload = (e) => {
  form.fileUrls = e.map((i) => i.url)
}

/**
 * @description: 提交
 * @return {*}
 */
const handleSubmit = () => {
  const params = { ...form }
  params.details = staticList.value
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (props.type === 'edit') {
          await api.updateBusinessReceiptList({
            ...params,
            dealId: infoStore.primaryId,
            id: props.data.id,
            version: props.data.version,
          })
          ElMessage.success('修改成功!')
          IAEStore.getBusinessProjectList()
          emits('close')
          return
        }
        await api.saveBusinessReceiptList({
          ...params,
          dealId: infoStore.primaryId,
          businessId: IAEStore.businessId,
        })
        ElMessage.success('提交成功!')
        IAEStore.getBusinessProjectList()
        emits('close')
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
      const { data: _costData } = await publicApi.previewCost({
        businessId: IAEStore.businessId,
      })
      costData.value = _costData
      getBankList()

      // 走编辑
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
      Object.assign(form,defaultForm())
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    width="1200px"
    destroy-on-close
    @close="emits('close')"
  >
    <el-alert type="warning" show-icon :closable="false">
      <template #title>
        <div>
          <span>未收款退款:</span>
          <span style="margin-left: 40px"
            >中介可控成本{{
              costData.unCollectedIntermediaryCostAmount
            }}元</span
          >
          <span style="margin-left: 40px"
            >金融可控成本{{ costData.unCollectedFinanceCostAmount }}元</span
          >
        </div>
        <div>
          <span>已收款退款:</span>
          <span style="margin-left: 40px"
            >中介可控成本{{ costData.collectedIntermediaryCostAmount }}元</span
          >
          <span style="margin-left: 40px"
            >金融可控成本{{ costData.collectedFinanceCostAmount }}元</span
          >
        </div>
      </template>
    </el-alert>
    <el-form
      ref="modalFormRef"
      :model="form"
      label-width="150px"
      label-suffix=":"
      style="margin-top: 24px"
    >
      <el-table :data="staticList" empty-text="无项目">
        <el-table-column prop="projectTypeName" label="项目类型" />
        <el-table-column prop="projectDetailName" label="项目明细" />
        <el-table-column prop="receivable" label="应收金额(元)" />
        <el-table-column prop="received" label="已收金额(元)" />
        <el-table-column prop="noReceivedRefund" label="未收退款(元)" />
        <el-table-column prop="receivedRefund" label="已收退款(元)" />
        <el-table-column prop="arrears" label="欠款(元)" />
        <el-table-column prop="noReceivedAmount" label="未收退款金额(元)">
          <template #default="{ row }">
            <el-input v-model="row.noReceivedAmount" placeholder="请填写金额" />
          </template>
        </el-table-column>
        <el-table-column prop="receivedAmount" label="已收退款金额(元)">
          <template #default="{ row }">
            <el-input v-model="row.receivedAmount" placeholder="请填写金额" />
          </template>
        </el-table-column>
      </el-table>
      <el-form-item
        prop="remark"
        label="退款原因"
        style="margin: 24px 0"
        label-width="100px"
        :rules="[
          {
            required: true,
            message: '请填写退款原因',
            trigger: 'blur',
          },
        ]"
      >
        <el-input
          v-model="form.remark"
          placeholder="请填写退款原因"
          maxlength="50"
          show-word-limit
        />
      </el-form-item>
      <el-divider content-position="center">银行信息</el-divider>
      <el-form-item
        prop="name"
        label="收款人姓名"
        :rules="[
          {
            required: true,
            message: '请填写收款人姓名',
            trigger: 'blur',
          },
        ]"
      >
        <el-input v-model="form.name" placeholder="请填写收款人姓名" />
      </el-form-item>
      <el-form-item
        prop="bankId"
        label="收款银行"
        :rules="[
          {
            required: true,
            message: '请选择收款银行',
            trigger: 'change',
          },
        ]"
      >
        <el-select v-model="form.bankId" placeholder="请选择银行">
          <el-option
            v-for="item in bankList"
            :key="item.id"
            :value="item.id"
            :label="item.bankName"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        prop="bankCardNum"
        label="银行卡号"
        :rules="[
          {
            required: true,
            message: '请填写银行卡号',
            trigger: 'blur',
          },
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input v-model="form.bankCardNum" placeholder="请填写银行卡号" />
      </el-form-item>
      <el-form-item prop="fileUrls" label="证明材料">
        <FileUploadVue
          file-type="voucher_deal"
          accept="image/png,image/jpeg"
          tip="不超过20张,格式jpg,png,jpeg"
          @upload="handleUpload"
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
