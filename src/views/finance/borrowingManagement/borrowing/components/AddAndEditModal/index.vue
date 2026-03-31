<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-28 08:40:06
 * @Description: 新增或编辑modal
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import moment from 'moment'
import { loanSave, loanSee, loanUpdate } from '@/api/borrow'
import { getTreeNodePath } from '@/utils/utils'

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

const peopleSearchRef = ref()

const emits = defineEmits(['close', 'after-modal-submit'])

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive({
  loanDate: moment(moment().startOf('day').valueOf()).format('YYYY-MM-DD'),
  loanUserId: '',
  loanAmount: '',
  loanReason: '',
  remarks: '',
  paymentMethod: '',
  userIdList: [],
  loanBankInfo: '',
  loanCardCode: '',
  loanDept: null,
  loanUserName: '',
  loanType: null,
})

const rules = reactive({
  userIdList: [{ required: true, message: '请选择借款人', trigger: 'change' }],
  loanAmount: [{ required: true, message: '请输入借款金额', trigger: 'blur' }],
  paymentMethod: [
    { required: true, message: '请选择还款方式', trigger: 'change' },
  ],
  loanType: [{ required: true, message: '请选择借款类型', trigger: 'change' }],
  loanCardCode: [
    { required: true, message: '请输入银行卡号', trigger: 'change' },
  ],
  loanBankInfo: [
    { required: true, message: '请选择开户行', trigger: 'change' },
  ],
})
const checkedUserRecord = ref({
  idCard: null,
})

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      form.loanUserId = form.userIdList[form.userIdList.length - 1]
      submitLoading.value = true
      const func = props.type === 'add' ? loanSave : loanUpdate
      func(form)
        .then((res) => {
          submitLoading.value = false
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: props.type === 'add' ? '新增成功！' : '修改成功！',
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

// 人员回显
const handlePeopleSearchReady = (tree) => {
  const path = getTreeNodePath(tree, props.data.userId, 'id')
  form.userIdList = path
}

const handleFillCard = (result) => {
  checkedUserRecord.value.idCard = result.idCard
}

// data有值时 赋值form
watch(
  () => props.data,
  async () => {
    if (props.data) {
      const res = await loanSee({ id: props.data.id })
      Object.assign(form, res.data)
    }
  },
)

onMounted(async () => {
  if (props.data.id) {
    const res: any = await loanSee({ id: props.data.id })
    Object.assign(form, res.data)
    const tree = peopleSearchRef.value?.tree
    const ids = getTreeNodePath(tree, form.loanUserId, 'id')
    form.userIdList = ids
    checkedUserRecord.value.idCard = res.data?.loanUserCardId
  }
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
      <el-form-item label="借款日期">
        {{ form.loanDate }}
      </el-form-item>
      <el-form-item label="借款人" prop="userIdList">
        <PeopleSearch
          v-if="type !== 'detail'"
          has-format
          ref="peopleSearchRef"
          v-model="form.userIdList"
          @update:modelValue="(data) => (form.userIdList = data)"
          @ready="handlePeopleSearchReady"
          @format="handleFillCard"
        />
      </el-form-item>
      <el-form-item v-if="form.userIdList.length > 0" label="身份证号">
        <el-input v-model="checkedUserRecord.idCard" type="text" disabled />
      </el-form-item>
      <el-form-item label="借款(元)" prop="loanAmount">
        <el-input
          v-model="form.loanAmount"
          placeholder=" "
          :readonly="type === 'detail'"
        />
      </el-form-item>
      <el-form-item label="借款类型" prop="loanType">
        <el-select
          v-model="form.loanType"
          :disabled="type === 'detail'"
          placeholder=""
          clearable
          style="width: 100%"
          @change="form.paymentMethod = ''"
        >
          <el-option label="员工借支" :value="1" />
          <el-option label="个人借款" :value="2" />
        </el-select>
      </el-form-item>
      <el-form-item label="还款方式" prop="paymentMethod">
        <el-select
          v-model="form.paymentMethod"
          :disabled="type === 'detail'"
          style="width: 100%"
          placeholder=""
        >
          <el-option label="银行转账" :value="2" />
          <el-option v-show="form.loanType !== 2" label="扣工资" :value="1" />
          <el-option v-if="form.loanType === 2" label="报销费用" :value="3" />
        </el-select>
      </el-form-item>
      <el-form-item label="银行卡号" prop="loanCardCode">
        <el-input v-model="form.loanCardCode" :readonly="type === 'detail'" />
      </el-form-item>
      <el-form-item label="开户银行" prop="loanBankInfo">
        <el-input v-model="form.loanBankInfo" :readonly="type === 'detail'" />
      </el-form-item>
      <el-form-item label="借款原因" prop="loanReason">
        <el-input
          v-model="form.loanReason"
          type="textarea"
          rows="4"
          resize="none"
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
</template>

<style lang="scss" scoped></style>
