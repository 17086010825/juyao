<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-21 09:58:43
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2023-01-04 11:07:31
 * @FilePath: \juyao-platform\src\views\rent\shopRent\components\ShopInfo.vue
 * @Description: 门店分租合同-新增-门店信息
-->
<script lang="ts" setup>
import TitleBar from '@/components/TitleBar/blue.vue'
import { dialogStore } from '@/views/rent/subleaseOrder/store/dialog'
const { handlePaste } = dialogStore()
const props = defineProps({
  state: {
    type: Object,
    default: () => {
      return {}
    },
  },
  houseEnum: {
    type: Object,
    default: () => {
      return []
    },
  },
})
const obj = ref(props.state)
const handleChange = (val) => {
  obj.value.form.leaseArea = val
}
</script>
<template>
  <TitleBar :top-border="false" :bottom-border="false">
    <template #title>
      <div class="titleBar">店面信息</div>
    </template>
  </TitleBar>
  <el-form-item label="租赁地址:" prop="storeId" label-width="120px">
    <el-select v-model="obj.form.storeId" style="width: 280px">
      <el-option
        v-for="item in houseEnum"
        :key="item.storeId"
        :value="item.storeId"
        :label="item.houseAddress"
      />
    </el-select>
  </el-form-item>
  <el-row :gutter="60">
    <el-col :span="12">
      <el-form-item label="租赁面积:" prop="leaseArea" label-width="120px">
        <el-input
          v-model="obj.form.leaseArea"
          v-number="2"
          placeholder="请输入"
          @paste.capture.prevent="handlePaste"
          @change="handleChange"
        >
          <template #append> m² </template>
        </el-input>
      </el-form-item>
    </el-col>
  </el-row>
</template>
