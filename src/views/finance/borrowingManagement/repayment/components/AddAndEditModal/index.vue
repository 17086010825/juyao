<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-27 08:49:09
 * @Description: 新增或编辑modal
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import moment from 'moment'
import { loanSave, loanUpdate, paymentSave, paymentUpdate } from '@/api/borrow'
import useBank from '@/hook/useBank'
import { deepClone } from '@hz_org/utils'
import Borrowing from '../../../borrowing/index.vue'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  type: {
    type: String,
    required: true,
    default() {
      return 'add'
    },
  },
  data: {
    type: Object,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive({
  repaymentDate: moment(moment().startOf('day').valueOf()).format('YYYY-MM-DD'),
  repaymentAmount: '',
  remarks: '',
  loanId: '',
  cardCode: '',
  bankInfo: [],
})

const addInnerVisible = ref(false)

const docView = ref<any>({
  loanUserName: null,
  loanUserIdCard: null,
  selected: null,
  loanUserCardId: null,
  loanDept: null,
  loanAmount: null,
  paymentAmount: null,
  loanDate: null,
  paymentMethodName: null,
})
const validateRepaymentAmount = (rule, value, callback) => {
  const num =
    Number(docView.value.loanAmount) - Number(docView.value.paymentAmount)
  const num2 = num.toFixed(2)
  if (Number(value) > Number(num2)) {
    callback(new Error(`剩余可还款金额为${num2}元!`))
  } else {
    callback()
  }
}
const rules = reactive({
  loanId: [
    { required: true, message: '请选择要还款的单据', trigger: 'change' },
  ],
  repaymentAmount: [
    { required: true, message: '请输入还款金额', trigger: 'blur' },
    { validator: validateRepaymentAmount, trigger: 'blur' },
  ],
  cardCode: [{ required: true, message: '请选择收款银行', trigger: 'change' }],
})

const selectedRow = ref<any>({
  selected: false,
})

const { bankCardInfo: bankList, getBankCardInfo: getBankList } = useBank()

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      const findItem = unref(bankList).find(
        (item) => item.cardCode === form.cardCode,
      )
      form.bankInfo = findItem.bankInfo
      const func = props.type === 'add' ? paymentSave : paymentUpdate
      func(form)
        .then((res) => {
          submitLoading.value = false
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: props.type === 'add' ? '还款成功！' : '修改成功！',
            })
            emits('after-modal-submit')
          }
        })
        .catch(() => {
          submitLoading.value = false
        })
    }
  })
}

const handleRowClick = (row) => {
  selectedRow.value = row
  selectedRow.value.selected = true
}
const submitSelect = () => {
  if (!selectedRow.value.selected) {
    return ElMessage({
      type: 'error',
      message: '请选择要还款的单据！',
    })
  }
  docView.value = deepClone(selectedRow.value)
  form.loanId = selectedRow.value.id
  addInnerVisible.value = false
}

// data有值时 赋值form
watch(
  () => props.data,
  () => {
    if (props.data) {
      Object.assign(form, props.data)
      docView.value = props.data
      docView.value.selected = true
    }
  },
  {
    immediate: true,
  },
)
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      // visible true 时 获取收款银行相关信息
    } else {
      // visible 为false 时清空modal数据
      for (const key in form) {
        if (Object.prototype.hasOwnProperty.call(form, key)) {
          if (key === 'repaymentDate') {
            form[key] = moment(moment().startOf('day').valueOf()).format(
              'YYYY-MM-DD',
            )
          } else {
            form[key] = null
          }
        }
      }
      docView.value = {}
    }
  },
)

function bankChange() {
  form.bankInfo = unref(bankList).find(
    (e) => e.cardCode === form.cardCode,
  )?.bankMsg
  form.bankMsg = unref(bankList).find(
    (e) => e.cardCode === form.cardCode,
  )?.bankMsg
}

onMounted(() => {
  getBankList()
})
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    @close="emits('close')"
  >
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="96px">
      <el-form-item label="还款日期">
        {{ form.repaymentDate }}
      </el-form-item>
      <el-form-item label="借款人" prop="loanId">
        <el-input
          v-model="docView.loanUserName"
          type="text"
          :style="type !== 'detail' ? { width: '260px' } : { width: '334px' }"
          placeholder="请选择单据"
          readonly
        />
        <el-link
          v-if="type !== 'detail'"
          type="primary"
          style="margin-left: 12px"
          @click="addInnerVisible = true"
        >
          选择单据
        </el-link>
      </el-form-item>
      <template v-if="type === 'edit' && docView.loanUserName">
        <el-form-item label="身份证号">
          <template v-if="docView.loanUserIdCard">
            <el-input v-model="docView.loanUserIdCard" type="text" disabled />
          </template>
          <template v-else>
            <el-input v-model="docView.loanUserCardId" type="text" disabled />
          </template>
        </el-form-item>
      </template>
      <template v-if="type === 'add' && docView.loanUserName">
        <el-form-item label="身份证号">
          <el-input v-model="docView.loanUserCardId" type="text" disabled />
        </el-form-item>
      </template>
      <el-form-item label="收款银行" prop="cardCode">
        <el-select
          v-model="form.cardCode"
          placeholder="请选择"
          style="width: 100%"
          filterable
          :disabled="type === 'detail'"
          @change="bankChange"
        >
          <el-option
            v-for="(item, index) in bankList"
            :key="index"
            :label="item.bankMsg"
            :value="item.cardCode"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="还款(元)" prop="repaymentAmount">
        <el-input
          v-model="form.repaymentAmount"
          placeholder=" "
          :readonly="type === 'detail'"
        />
      </el-form-item>
      <el-form-item label="备注" prop="remarks">
        <el-input
          v-model="form.remarks"
          type="textarea"
          rows="4"
          resize="none"
          :readonly="type === 'detail'"
        />
      </el-form-item>
      <div v-show="docView.selected" class="preview-box">
        <div class="preview-title">借款单据预览</div>
        <el-row>
          <el-col :span="24">所属门店:{{ docView.loanDept }}</el-col>
          <el-col :span="24">借款金额:{{ docView.loanAmount }}元</el-col>
          <el-col :span="24">已还款金额:{{ docView.paymentAmount }}元</el-col>
          <el-col :span="24">借款时间:{{ docView.loanDate }}</el-col>
          <el-col :span="24">还款方式:{{ docView.paymentMethodName }}</el-col>
        </el-row>
      </div>
    </el-form>

    <template v-if="type !== 'detail'" #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
  <el-dialog
    v-model="addInnerVisible"
    width="1000px"
    title="选择单据"
    append-to-body
    destroy-on-close
    @close="addInnerVisible = false"
  >
    <el-alert
      class="mb10"
      title="单击表格项，可选中单据，选中单据后点击确定即可提交！"
      type="success"
    />
    <Borrowing
      v-if="visible"
      :has-add="false"
      selected
      @handle-row-click="handleRowClick"
    />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="addInnerVisible = false">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submitSelect"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
