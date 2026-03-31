<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 15:03:43
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 20:43:57
 * @FilePath: \juyao-platform\src\views\rent\subleaseOrder\components\AbInfo.vue
 * @Description: 门店分租合同-新增-甲乙信息
-->
<script lang="ts" setup>
// import DeptSearch from '@/components/linkage/DeptSearch.vue'
import TitleBar from '@/components/TitleBar/blue.vue'
const props = defineProps({
  state: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['handleTree', 'change'])
const deptSearchRef = ref()
const obj = ref(props.state)

const handleTreeReady = (tree) => {
  emit('handleTree', tree)
}

const handleFormatDept = (result) => {
  emit('change', result)
}

onMounted(() => {
  console.log(props.state.form)
})
</script>
<template>
  <TitleBar :top-border="false" :bottom-border="false">
    <template #title>
      <div class="titleBar">甲乙方信息</div>
    </template>
  </TitleBar>
  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="甲方所属门店:" prop="depIds" label-width="120px">
        <DeptSearch
          has-format
          ref="deptSearchRef"
          v-model="obj.form.depIds"
          @ready="handleTreeReady"
          @format="handleFormatDept"
        />
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="乙方姓名:" prop="firstParty" label-width="120px">
        <el-input v-model="obj.form.partyB" placeholder="请输入" />
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item
        label="甲方代表人:"
        prop="forAndOnBehalfOf"
        label-width="120px"
      >
        <el-input
          v-model="obj.form.forAndOnBehalfOf"
          disabled
          placeholder="请输入"
        />
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item
        label="乙方身份证号:"
        prop="firstPartyIdCard"
        label-width="120px"
      >
        <el-input v-model="obj.form.firstPartyIdCard" placeholder="请输入" />
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="甲方电话:" prop="atelephone" label-width="120px">
        <el-input
          v-model="obj.form.atelephone"
          v-number
          type="number"
          placeholder="请输入"
        />
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="乙方电话:" prop="btelephone" label-width="120px">
        <el-input v-model="obj.form.btelephone" v-number />
      </el-form-item>
    </el-col>
  </el-row>
  <el-row>
    <el-col :span="12">
      <el-form-item
        label="甲方收款账号:"
        prop="accountNumber"
        label-width="120px"
      >
        <el-input
          v-model="obj.form.accountNumber"
          type="number"
          placeholder="请输入"
        />
      </el-form-item>
    </el-col>
  </el-row>
  <el-row>
    <el-col :span="12">
      <el-form-item
        label="甲方收款银行:"
        prop="abankOfDeposit"
        label-width="120px"
      >
        <el-input v-model="obj.form.abankOfDeposit" />
      </el-form-item>
    </el-col>
  </el-row>
</template>
