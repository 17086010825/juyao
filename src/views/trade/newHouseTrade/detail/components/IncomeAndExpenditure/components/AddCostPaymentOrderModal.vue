<!--
 * @Author: bowen
 * @Date: 2023-02-09 16:37:17
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-26 10:03:37
 * @Description: 新增成本付款单
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import FileUploadVue from '@/components/ReUpload/FileUpload.vue'
import * as api from '@/api/trade/newHouse/detail/incomeAndExpenditure/costPayment'
import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'
import { useIAEStore } from '@/views/trade/newHouseTrade/detail/store/useIAEStore'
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
const emits = defineEmits(['close', 'refresh'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const staticList = ref([])
const form = reactive({
  name: '',
  bankId: null,
  bankCardNum: null,
  remark: '',
  details: [],
  fileUrls: [],
})

/**
 * @description: 格式化从后端请求回来的数据
 * @param {*} arr
 * @return {*}
 */
const formatArray = (arr) => {
  return arr.flatMap(({ voucherCode, detailDetails }) => {
    return detailDetails.map((item) => ({
      voucherCode,
      ...item,
    }))
  })
}

/**
 * @description: 格式化数据准备传给后端
 * @param {*} arr
 * @return {*}
 */
const reversalFormatArray = (arr) => {
  return arr.reduce((acc, { voucherCode, ...item }) => {
    const index = acc.findIndex((obj) => obj.voucherCode === voucherCode)
    if (index === -1) {
      acc.push({ voucherCode, detailDetails: [{ ...item }] })
    } else {
      acc[index].detailDetails.push({ ...item })
    }
    return acc
  }, [])
}

/**
 * @description: 合并单元格
 * @param {*} row
 * @param {*} column
 * @param {*} rowIndex
 * @param {*} columnIndex
 * @return {*}
 */
const handleSpanMethod = ({ rowIndex, columnIndex }) => {
  if (columnIndex === 0) {
    if (rowIndex % 2 === 0) {
      return {
        rowspan: 2,
        colspan: 1,
      }
    } else {
      return {
        rowspan: 0,
        colspan: 0,
      }
    }
  }
}
const handleUpload = (e) => {
  form.fileUrls = e.map((i) => i.url)
}
/**
 * @description: 提交
 * @return {*}
 */
const handleSubmit = () => {
  const params = { ...form }
  params.details = reversalFormatArray(staticList.value)
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (props.type === 'edit') {
          await api.updateCostPaymentList({
            ...params,
            dealId: infoStore.primaryId,
            id: props.data.id,
            version: props.data.version,
          })
          ElMessage.success('修改成功!')
          emits('close')
          emits('refresh')
          return
        }
        await api.saveCostPaymentList({
          ...params,
          dealId: infoStore.primaryId,
          businessId: IAEStore.businessId,
        })
        ElMessage.success('新增成功!')
        emits('close')
        emits('refresh')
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
      const { data: _staticList } = await api.staticList({
        businessId: IAEStore.businessId,
      })

      staticList.value = formatArray(_staticList)
      // 走编辑
      if (props.type === 'edit' && props.data.id) {
        const { data } = await api.beforeEditPreviewCostPaymentList(props.data)
        staticList.value = formatArray(data.details)
        Object.assign(form, data)
      }
      getBankList()
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    width="800px"
    destroy-on-close
    @close="emits('close')"
  >
    <el-form
      ref="modalFormRef"
      :model="form"
      label-width="150px"
      label-suffix=":"
      style="margin-top: 24px"
    >
      <el-table
        :data="staticList"
        empty-text="无项目"
        :span-method="handleSpanMethod"
      >
        <el-table-column prop="voucherCode" label="成本项目单号" />
        <el-table-column prop="expendTypeName" label="支出类型" />
        <el-table-column prop="projectDetailName" label="支出明细" />
        <el-table-column prop="repayPayAmount" label="待付金额(元)" />
        <el-table-column prop="amount" label="付款金额(元)">
          <template #default="{ row }">
            <el-input v-model="row.amount" placeholder="请填写金额" />
          </template>
        </el-table-column>
      </el-table>

      <el-divider content-position="center">银行信息</el-divider>

      <el-form-item
        prop="name"
        label="收款人姓名"
        :rules="[
          { required: true, message: '请填写收款人姓名', trigger: 'blur' },
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input v-model="form.name" placeholder="请填写收款人姓名" />
      </el-form-item>
      <el-form-item
        prop="bankId"
        label="收款银行"
        :rules="[{ required: true, message: '请选择银行', trigger: 'change' }]"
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
          { required: true, message: '请填写银行卡号', trigger: 'blur' },
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input v-model="form.bankCardNum" placeholder="请填写银行卡号" />
      </el-form-item>
      <el-form-item prop="remark" label="备注">
        <el-input
          v-model="form.remark"
          type="textarea"
          placeholder="请填写备注"
        />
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

<style lang="scss" scoped></style>
