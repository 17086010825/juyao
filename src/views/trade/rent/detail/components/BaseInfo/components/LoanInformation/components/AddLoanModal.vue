<!--
 * @Author: bowen
 * @Date: 2023-02-06 13:56:19
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-17 19:43:19
 * @Description: 新增贷款
-->
<script setup lang="ts">
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
const infoStore = useInfoStore()
defineProps({
  visible: Boolean,
  title: String,
  type: String,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  name: '',
  loanType: '',
  loanAmount: null,
  loanBank: null,
})
const handleSubmit = () => {
  // modalFormRef.value.validate(async (valid) => {
  //   if (valid) {
  //   }
  // })
}
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" label-width="100px">
      <el-form-item
        label="主贷人姓名"
        prop="name"
        :rules="[
          {
            required: true,
            message: '请输入主贷人姓名',
            trigger: 'blur',
          },
        ]"
      >
        <el-input v-model="form.name" placeholder="请输入主贷人姓名" style="width: 250px" />
      </el-form-item>
      <el-form-item
        label="贷款类型"
        prop="loanType"
        :rules="[
          {
            required: true,
            message: '请选择贷款类型',
            trigger: 'change',
          },
        ]"
      >
        <el-select v-model="form.loanType" placeholder="请选择贷款类型" />
      </el-form-item>
      <el-form-item
        label="贷款银行"
        prop="loanBank"
        :rules="[
          {
            required: true,
            message: '请选择贷款银行',
            trigger: 'change',
          },
        ]"
      >
        <el-select v-model="form.loanBank" placeholder="请选择贷款银行">
          <el-option
            v-for="item in infoStore.enumMap['DealSecondLoanBankEnum']"
            :key="item.code"
            :value="item.code"
            :label="item.label"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        label="贷款总额"
        prop="loanAmount"
        :rules="[
          {
            required: true,
            message: '请输入贷款总额',
            trigger: 'blur',
          },
        ]"
      >
        <el-input v-model="form.loanAmount" placeholder="请输入贷款总额" style="width: 250px">
          <template>万元</template>
        </el-input>
      </el-form-item>
      <el-form-item
        label="贷款年限"
        prop="loanYear"
        :rules="[
          {
            required: true,
            message: '请输入贷款年限',
            trigger: 'blur',
          },
        ]"
      >
        <el-input v-model="form.loanYear" placeholder="请输入贷款年限" style="width: 250px">
          <template>年</template>
        </el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
