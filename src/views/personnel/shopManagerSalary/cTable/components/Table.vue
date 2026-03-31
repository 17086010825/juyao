<!--
 * @Author: bowen
 * @Date: 2023-04-21 14:05:45
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 14:11:32
 * @Description: file content
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/auxiliaryModules/appBanner'

defineProps({
  data: {
    type: Object as PropType<any>,
    required: true,
  },
  maxHeight: {
    type: Number,
    required: true,
  },
})
const emits = defineEmits(['refresh'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column label="门店名称" />
    <el-table-column label="店长姓名" />
    <el-table-column label="发放状态" />
    <el-table-column label="发放时间" />
    <el-table-column label="实发发工资" />
    <el-table-column label="实收业绩" />
    <el-table-column label="经纪人实收工资" />
    <el-table-column label="提成比例(%)" />
    <el-table-column label="总部费用" />
    <el-table-column label="总部活动费用" />
    <el-table-column label="后勤工资" />
    <el-table-column label="门店费用" />
    <el-table-column label="办公用品费" />
    <el-table-column label="转介绍费用" />
    <el-table-column label="房租" />
    <el-table-column label="兑费" />
    <el-table-column label="装修费用" />
    <el-table-column label="老店长工资" />
    <el-table-column label="总监工资" />
    <el-table-column label="储备金扣除" />
    <el-table-column label="门店净利润" />
    <el-table-column label="培养店长提成" />
    <el-table-column label="大股东(店中店)提成" />
    <el-table-column label="本人五险一金" />
    <el-table-column label="店长管理工资" />
    <el-table-column label="本人经纪人工资" />
    <el-table-column label="月度活动扣款项" />
    <el-table-column label="经纪人调店管理业绩提成" />
    <el-table-column label="底薪" />
    <el-table-column label="大股东保证金" />
    <el-table-column label="其他扣除" />
    <el-table-column label="开户行" />
    <el-table-column label="银行卡号" />
    <el-table-column label="持卡人" />
    <el-table-column label="备注信息" />
    <el-table-column label="操作">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link v-if="row.turnCardType" type="primary">转卡申请</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
