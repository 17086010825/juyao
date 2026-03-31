<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-21 14:14:10
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-30 16:43:20
 * @FilePath: \juyao-platform\src\views\rent\shopRent\components\Renting.vue
 * @Description: 门店分租合同-新增-租赁期间
-->
<script lang="ts" setup>
import TitleBar from '@/components/TitleBar/blue.vue'
import { dialogStore } from '@/views/rent/subleaseOrder/store/dialog'
const { handlePaste } = dialogStore()
defineProps({
  state: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['deleteRent', 'addLeasePeriod'])
</script>
<template>
  <TitleBar :top-border="false" :bottom-border="false">
    <template #title>
      <div class="titleBar">租赁期间</div>
    </template>
  </TitleBar>
  <div v-for="(item, i) in state.form.leaseTerm" :key="i" class="box">
    <el-row :gutter="60">
      <el-col :span="12">
        <el-form-item
          label="开始日期"
          :prop="`leaseTerm[${i}].startDate`"
          :rules="[
            { trigger: 'blur', message: '请选择开始日期', required: true },
          ]"
          label-width="120px"
        >
          <el-date-picker
            v-model="item.startDate"
            placeholder="请选择"
            style="width: 100%"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="结束日期"
          :prop="`leaseTerm[${i}].endDate`"
          :rules="[
            { trigger: 'blur', message: '请选择结束日期', required: true },
          ]"
          label-width="120px"
        >
          <el-date-picker
            v-model="item.endDate"
            placeholder="请选择"
            style="width: 100%"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="60">
      <el-col :span="12">
        <el-form-item
          label="租赁金额:"
          :prop="`leaseTerm[${i}].leaseAmount`"
          :rules="[
            { trigger: 'blur', message: '请输入租赁金额', required: true },
          ]"
          label-width="120px"
        >
          <el-input
            v-model="item.leaseAmount"
            v-number="2"
            placeholder="请输入"
            @paste.capture.prevent="handlePaste"
          >
            <template #append>元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <div style="text-align: right; margin-right: 30px">
        <el-button type="danger" @click="emit('deleteRent', i)">删除</el-button>
      </div>
    </el-row>
    <div class="dashed" />
  </div>
  <div style="text-align: center">
    <el-button
      style="color: #3370ff !important; border-color: #3370ff !important"
      @click="emit('addLeasePeriod')"
      >添加租赁期间</el-button
    >
  </div>
</template>
<style lang="scss" scoped>
.dashed {
  border-bottom: 1px dashed #dadee9;
  margin-bottom: 20px;
}
:deep(.el-row) {
  justify-content: space-between;
}
:deep(.el-input__wrapper) {
  width: 100%;
}
</style>
