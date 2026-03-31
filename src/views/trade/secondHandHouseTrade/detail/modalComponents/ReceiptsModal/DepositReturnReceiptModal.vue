<!--
 * @Author: bowen
 * @Date: 2023-02-07 18:17:00
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-22 18:32:41
 * @Description: 定金返还单 TODO: 需要定金保管单审核才能走这一步
-->
<script setup lang="ts">
import * as api from '@/api/trade/secondHand/detail/deposit'
import FileUploadVue from '@/components/ReUpload/FileUpload.vue'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import useBank from '@/hook/useBank'
import { ElMessage } from 'element-plus'

const infoStore = useInfoStore()
const { bankList, getBankList } = useBank()

const props = defineProps({
  visible: Boolean,
  type: String,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const rules = {
  a: [{ required: true, message: '请填写定金收款金额', trigger: 'blur' }],
}
const form = reactive({
  returnSquare: '',
  name: '',
  bankCardNum: '',
  bankId: '',
  remark: '',
  fileUrls: [],
  details: [],
})

const staticList = ref([])

const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        form.details = staticList.value
        if (props.type === 'edit') {
          await api.updateDepositReceipts({
            ...form,
            dealId: infoStore.primaryId,
            id: props.data.id,
            version: props.data.version,
          })
          ElMessage.success('修改成功!')
          emits('close')
          return
        }
        await api.createDepositReceipts({
          dealId: infoStore.primaryId,
          ...form,
        })
        ElMessage.success('新增成功!')
        emits('close')
      } catch (error) {
      } finally {
        submitLoading.value = false
      }
    }
  })
}

watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      // 获取定金保管单
      const res = await api.searchHoldingDataBeforeCreateDepositReceipts({
        dealId: infoStore.primaryId,
      })
      staticList.value = res.data
      getBankList()
      if (props.type === 'edit' && props.data.id) {
        // TODO: 需要验证
        const { data } = await api.previewDepositReceipts(props.data)
        Object.assign(form, data)
      }
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    title="定金返还单"
    width="1200px"
    destroy-on-close
    @close="emits('close')"
  >
    <el-table :data="staticList">
      <el-table-column prop="voucherCode" label="定金保管单号" />
      <el-table-column prop="depositAmount" label="定金总计(元)" />
      <el-table-column prop="returnedAmount" label="已返定金(元)" />
      <el-table-column prop="tobeReturnedAmount" label="待返定金(元)" />
      <el-table-column prop="amount" label="返还金额(元)">
        <template #default="{ row }">
          <el-input v-model="row.amount" v-number="2" placeholder="请填写金额">
            <template #append> 元</template>
          </el-input>
        </template>
      </el-table-column>
    </el-table>
    <el-divider content-position="center">银行信息</el-divider>
    <el-form
      ref="modalFormRef"
      :model="form"
      :rules="rules"
      label-width="120px"
    >
      <el-form-item
        prop="returnSquare"
        label="返还方"
        :rules="[
          { required: true, message: '请选择返还方', trigger: 'change' },
        ]"
      >
        <el-radio-group v-model="form.returnSquare">
          <el-radio
            v-for="item in infoStore.enumMap['ReturnSquareEnum']"
            :label="item.code"
            >{{ item.label }}</el-radio
          >
        </el-radio-group>
      </el-form-item>

      <el-form-item
        prop="name"
        label="收款人姓名"
        :rules="[
          { required: true, message: '请填写收款人姓名', trigger: 'blur' },
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input
          v-model="form.name"
          placeholder="请填写收款人姓名"
          max-length="50"
        />
      </el-form-item>
      <el-form-item
        prop="bankId"
        label="收款银行"
        :rules="[
          { required: true, message: '请选择收款银行', trigger: 'change' },
        ]"
      >
        <el-select v-model="form.bankId" placeholder="请选择收款银行">
          <el-option
            v-for="item in bankList"
            :label="item.bankName"
            :value="item.id"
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
        <el-input v-model="form.bankCardNum" placeholder="请填写银行卡号"
      /></el-form-item>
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
      <el-form-item prop="fileUrls" label="证明材料">
        <FileUploadVue
          file-type="second_deal"
          :file-list="form.fileUrls"
          accept="image/jpeg,image/png,image/gif"
          :limit="20"
          tip="不超过20M,格式:jpg,png,jpeg,gif"
        />
      </el-form-item>
    </el-form>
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

<style lang="scss" scoped></style>
