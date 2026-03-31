<!--
 * @Description:运费付款单-抹零扣款
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-26 17:30:36
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-07 15:54:18
-->
<template>
  <el-dialog
    title="抹零金额"
    :model-value="visible"
    :before-close="onCancel"
    width="450px"
    :append-to-body="true"
    :modal-append-to-body="true"
  >
    <div v-loading="loading">
      <el-alert :title="`最大抹零金额:${maxAmount}`" type="warning" show-icon />
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="抹零" prop="changeAmount">
          <el-input v-model="form.changeAmount" placeholder="抹零金额">
            <template #append>元</template>
          </el-input>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'

const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()

const useData = () => data

const props = defineProps({
  maxAmount: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref()

const data = reactive({
  visible: true,
  form: {
    type,
    dealCode,
    // otherCode: this.otherCode, // 单据编号
    examineStatus: 1, // 1:审核通过
    maxAmount: '',
    changeAmount: '',
  } as any,
  rules: {
    changeAmount: [
      { required: true, message: '请输入抹零金额', trigger: 'blur' },
      {
        validator: (rule, value, callback) => {
          if (value > +data.form.maxAmount) {
            return callback(new Error('抹零金额不能大于最大金额'))
          } else {
            callback()
          }
        },
        trigger: 'change',
      },
    ],
  },
})
const { visible, rules, form } = toRefs(data)

function onCreated() {
  data.form.maxAmount = props.maxAmount
}
onCreated()

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      emit('determine', data.form.changeAmount)
    }
  })
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped>
:deep() {
  .el-alert {
    margin-bottom: 15px;
  }
}
</style>
