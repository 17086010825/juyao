<!--
 * @Author: bowen
 * @Date: 2023-02-06 20:00:55
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-11 14:22:25
 * @Description: 贷款申请
-->
<script setup lang="ts">
import NongYeBankVue from './BankTabPanes/NongYeBank.vue'
import GongShangBankVue from './BankTabPanes/GongShangBank.vue'
import XingYeBankVue from './BankTabPanes/XingYeBank.vue'
defineProps({
  visible: Boolean,
  title: String,
  type: String,
})
const emits = defineEmits(['close'])

const activeName = ref('nongye')

const bankList = markRaw([
  {
    label: '农业银行',
    name: 'nongye',
    component: NongYeBankVue,
  },
  {
    label: '工商银行',
    name: 'gongshang',
    component: GongShangBankVue,
  },
  {
    label: '兴业银行',
    name: 'xingye',
    component: XingYeBankVue,
  },
])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const handleChange = () => {
  emits('close')
}

const handleSubmit = () => {
  // modalFormRef.value.validate(async (valid) => {
  //   if (valid) {
  //   }
  // })
  emits('close')
}
</script>

<template>
  <el-dialog :model-value="visible" :title="title" fullscreen @close="emits('close')">
    <el-tabs v-model="activeName" type="card" class="demo-tabs" @tab-change="handleChange">
      <el-tab-pane v-for="bank in bankList" :key="bank.name" :label="bank.label" :name="bank.name">
        <component :is="bank.component" @close="emits('close')" />
      </el-tab-pane>
    </el-tabs>
    <!-- <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确 定</el-button>
      </div>
    </template> -->
  </el-dialog>
</template>

<style lang="scss" scoped></style>
