<!--
 * @Author: bowen
 * @Date: 2022-10-17 15:29:02
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-11 08:33:13
 * @Description: 门店规则
-->
<script setup lang="ts">
import useRuleEnum from '../../hooks/useRuleEnum'
import { useShopRuleStore } from './store/useShopRuleStore'

const shopRuleStore = useShopRuleStore()
const props = defineProps({
  id: { type: String },
})

// scroll高度
const height = ref(0)

const { commissionType } = useRuleEnum()

const handleChangeRadio = () => {
  shopRuleStore.getRuleList()
}

onMounted(() => {
  const clientHeight = document.documentElement.clientHeight
  const navBarHeight = 48 + 38 + 150 + 41 + 15 + 40 + 15 + 32 + 12
  height.value = clientHeight - navBarHeight

  shopRuleStore.houseId = props.id
  shopRuleStore.getRuleList()
})
</script>

<template>
  <div>
    <div style="display: flex; justify-content: space-between">
      <el-radio-group v-model="shopRuleStore.expiryStatus" @change="handleChangeRadio">
        <el-radio :label="0">全部</el-radio>
        <el-radio :label="1">未到期</el-radio>
        <el-radio :label="2">已过期</el-radio>
      </el-radio-group>
    </div>
    <el-table :data="shopRuleStore.list" :max-height="height">
      <el-table-column prop="number" label="规则序号" :width="80" />
      <el-table-column prop="platformName" label="合作方" />
      <el-table-column prop="commissionTypeName" label="佣金类型" :width="150" />
      <el-table-column prop="commissionTaxPoint" label="总税点">
        <template #default="{ row }"> {{ row.commissionTaxPoint }}</template>
      </el-table-column>
      <el-table-column prop="shopCommissionAmount" label="门店佣金" :width="100">
        <template #default="{ row }"> {{ row.shopCommissionAmount }}</template>
      </el-table-column>
      <el-table-column prop="settlementModeName" label="结佣方式" />
      <el-table-column prop="startDate" label="开始时间" :width="100" />
      <el-table-column prop="endDate" label="截止时间" :width="100" />
      <el-table-column prop="remarks" label="备注" show-overflow-tooltip />
    </el-table>
  </div>
</template>

<style lang="scss" scoped></style>
