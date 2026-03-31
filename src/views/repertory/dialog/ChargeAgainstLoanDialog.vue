<!--
 * @Description 冲借款弹窗
 * @verson: 1.0
 * @Author: 吴东宇
 * @Date: 2022-10-10 07:53:10
 * @LastEditors: wudongyu
  * @Date: 2022-10-10 07:53:10
-->

<template>
  <div>
    <!--  冲借款弹窗  -->
    <el-dialog
      :model-value="true"
      width="500px"
      title="冲借款单"
      :before-close="onClose"
    >
      <el-form>
        <el-form-item label-width="100px" label="还款日期">
          <el-input
            :value="
              '' +
              new Date().getFullYear() +
              '-' +
              (new Date().getMonth() + 1).toString().padStart(2, '0') +
              '-' +
              new Date().getDate().toString().padStart(2, '0')
            "
          />
        </el-form-item>
        <el-form-item label-width="100px" label="借款人">
          <el-row class="w-100" gutter="20">
            <el-col :span="16">
              <el-input :value="formData.loanUserName" disabled />
            </el-col>
            <el-col :span="8">
              <el-link
                type="primary"
                :underline="false"
                @click="state.billVisible = true"
                >选择单据</el-link
              >
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label-width="100px" label="选择银行">
          <el-select v-model="formData.cardCode">
            <el-option
              v-for="item in bankEnum"
              :key="item.id"
              :value="item.cardCode"
              :label="item.bankMsg"
            />
          </el-select>
        </el-form-item>
        <el-form-item label-width="100px" label="借款金额">
          <el-input :value="formData.loanAmount" disabled />
        </el-form-item>
        <el-form-item label-width="100px" label="冲款金额">
          <el-input v-model="formData.unpaidAmount" />
        </el-form-item>
        <el-form-item label-width="100px" label="备注">
          <el-input v-model="formData.remark" />
        </el-form-item>
      </el-form>

      <footer class="flex justify-end">
        <el-button @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onSubmit">确 定</el-button>
      </footer>
    </el-dialog>
    <!--  选择单据 -->
    <el-dialog
      v-model="state.billVisible"
      width="1000px"
      title="选择单据"
      append-to-body
      destroy-on-close
      @close="closeBill"
    >
      <el-alert
        class="mb10"
        title="单击表格项，可选中单据，选中单据后点击确定即可提交！"
        type="success"
      />
      <Borrowing :selected="true" @handle-row-click="handleRowClick" />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="closeBill">取 消</el-button>
          <el-button type="primary" @click="submitSelect">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { deepClone } from '@hz_org/utils'
import Borrowing from '@/views/finance/borrowingManagement/borrowing/index.vue'
import { getBankList } from '@/api/bond'

const emits = defineEmits(['close', 'submit'])
const state = reactive({
  billVisible: false,
  selectedRow: {
    selected: false,
  },
})
const formData = reactive({
  cardCode: '',
  bankMsg: '',
  loanId: '',
  loanAmount: '',
  unpaidAmount: '',
  remark: '',
})
const bankEnum = ref([])
const data = inject('data')
const closeBill = () => {
  state.billVisible = false
}
const handleRowClick = (row) => {
  state.selectedRow = row
  state.selectedRow.selected = true
}
const submitSelect = () => {
  if (!state.selectedRow.selected) {
    return ElMessage({
      type: 'error',
      message: '请选择要还款的单据！',
    })
  }
  const row = deepClone(state.selectedRow) as any
  formData.loanId = row.id
  formData.loanAmount = row.owedAmount
  formData.loanUserName = row.loanUserName

  formData.unpaidAmount = unref(data).unpaidAmount
  formData.id = unref(data).id
  formData.version = unref(data).version
  state.billVisible = false
}

watch(
  () => formData.unpaidAmount,
  () => {
    if (formData.unpaidAmount > formData.loanAmount) {
      formData.unpaidAmount = formData.loanAmount
    }
  },
  {
    deep: true,
    immediate: true,
  },
)
const onSubmit = () => {
  emits('submit', formData)
}
const onClose = () => {
  emits('close')
}
getBankList().then((res) => {
  bankEnum.value = res.data
})
watchEffect(() => {
  formData.bankMsg = unref(bankEnum).find(
    (e) => e.cardCode == formData.cardCode,
  )?.bankMsg
})
</script>

<style lang="scss" scoped></style>
