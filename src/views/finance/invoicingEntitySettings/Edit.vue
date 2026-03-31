<script lang="ts" setup>
import {
  dealNewsInvoiceSubjectsAdd,
  dealNewsInvoiceSubjectsDetail,
  dealNewsInvoiceSubjectsUpdate,
} from '@/api/finance/dealNewsInvoiceSubjects'
import useBank from '@/hook/useBank'
import { successMessage } from '@/utils/message'
const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])
const formData = reactive({
  subjectType: '',
  subjectName: '',
  codeSubject: '',
  openBankId: '',
  bankId: '',
  bankCardNum: '',
  contactTel: '',
  contactAddress: '',
})
const formRef = ref()
const { bankList, bankCardInfo, getBankCardInfo, getBankList } = useBank()
function onClose() {
  emits('close')
}
function onComplete() {
  unref(formRef).validate((flag) => {
    if (!flag) return
    if (props.type === 'new') {
      dealNewsInvoiceSubjectsAdd(formData).then(() => {
        emits('complete')
        successMessage('保存成功')
      })
    } else {
      dealNewsInvoiceSubjectsUpdate(formData).then(() => {
        emits('complete')
        successMessage('保存成功')
      })
    }
  })
}
getBankList()
getBankCardInfo()

~(async () => {
  if (props.type === 'edit') {
    const res: any = await dealNewsInvoiceSubjectsDetail(props.row)
    Object.assign(formData, res.data)
  }
})()
</script>
<template>
  <div>
    <el-dialog :model-value="true" :before-close="onClose" width="600px" title="新增主体" center>
      <el-form :model="formData" ref="formRef" label-width="100px">
        <el-form-item
          label="开票主体"
          prop="subjectType"
          :rules="[{ message: '请选择开票主体', required: true, trigger: 'change' }]"
        >
          <el-select v-model="formData.subjectType" placeholder="开票主体" class="w-full">
            <el-option
              v-for="item in [
                { code: 0, label: '我方' },
                { code: 1, label: '对方' },
              ]"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="主体名称"
          prop="subjectName"
          :rules="[{ message: '请输入', required: true, trigger: 'blur' }]"
        >
          <el-input v-model="formData.subjectName" placeholder="主体名称" />
        </el-form-item>
        <el-form-item label="主体编号" prop="codeSubject">
          <el-input v-model="formData.codeSubject" placeholder="主体编号" />
        </el-form-item>
        <el-form-item label="银行" prop="bankId" :rules="[{ message: '请选择银行', required: true, trigger: 'blur' }]">
          <el-select class="w-full" v-model="formData.bankId">
            <el-option v-for="item in bankCardInfo" :key="item.id" :label="item.bankMsg" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item
          label="开户行"
          prop="openBankId"
          :rules="[{ message: '请选择开户行', required: true, trigger: 'blur' }]"
        >
          <el-select class="w-full" v-model="formData.openBankId">
            <el-option v-for="item in bankList" :key="item.id" :label="item.bankName" :value="item.id" />
          </el-select>
        </el-form-item>

        <el-form-item
          label="银行卡号"
          prop="bankCardNum"
          :rules="[{ message: '请输入', required: true, trigger: 'blur' }]"
        >
          <el-input v-model="formData.bankCardNum" placeholder="银行卡号" />
        </el-form-item>
        <el-form-item label="联系电话">
          <el-input v-number v-model="formData.contactTel" placeholder="联系电话" />
        </el-form-item>
        <el-form-item label="联系地址">
          <el-input type="textarea" v-model="formData.contactAddress" placeholder="联系地址" />
        </el-form-item>
      </el-form>
      <footer class="flex gap-20px justify-center">
        <el-button type="" @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 认</el-button>
      </footer>
    </el-dialog>
  </div>
</template>
