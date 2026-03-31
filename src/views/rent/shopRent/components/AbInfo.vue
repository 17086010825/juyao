<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-21 09:11:29
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2023-01-02 10:19:43
 * @FilePath: \juyao-platform\src\views\rent\shopRent\components\abc.vue
 * @Description: 门店租赁合同-新增-甲乙信息
-->
<script lang="ts" setup>
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import TitleBar from '@/components/TitleBar/blue.vue'

const props = defineProps({
  state: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['handleTree', 'updateModelValue'])
const obj = ref(props.state)
const deptSearchRef = ref<any>(null)

const handleTreeReady = () => {
  emit('handleTree', deptSearchRef.value.tree)
}
const updateModelValue = (e) => {
  emit('updateModelValue')
}
</script>
<template>
  <TitleBar :top-border="false" :bottom-border="false">
    <template #title>
      <div class="titleBar">甲乙方信息</div>
    </template>
  </TitleBar>
  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="甲方姓名:" prop="firstParty" label-width="120px">
        <el-input v-model="obj.form.firstParty" placeholder="请输入" />
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="乙方所属门店:" prop="userIds" label-width="120px">
        <DeptSearch
          ref="deptSearchRef"
          v-model="obj.form.userIds"
          @ready="handleTreeReady"
          @update:modelValue="updateModelValue"
        />
      </el-form-item>
    </el-col>
  </el-row>
  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="甲方电话:" prop="atelephone" label-width="120px">
        <el-input v-model="obj.form.atelephone" v-number placeholder="请输入" />
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="门店店长:" prop="storeManager" label-width="120px">
        <el-input :value="obj.form.storeManager" disabled />
      </el-form-item>
    </el-col>
  </el-row>
  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="甲方身份证号:" prop="firstPartyIdCard" label-width="120px">
        <el-input v-model="obj.form.firstPartyIdCard" placeholder="请输入" />
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="联系电话:" prop="btelephone" label-width="120px">
        <el-input :value="obj.form.btelephone" disabled />
      </el-form-item>
    </el-col>
  </el-row>
  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="甲方收款账号:" prop="accountNumber" label-width="120px">
        <el-input v-model="obj.form.accountNumber" v-number placeholder="请输入" />
      </el-form-item>
    </el-col>
  </el-row>
  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="开户行:" prop="bankOfDeposit" label-width="120px">
        <el-input v-model="obj.form.bankOfDeposit" />
      </el-form-item>
    </el-col>
  </el-row>
</template>
