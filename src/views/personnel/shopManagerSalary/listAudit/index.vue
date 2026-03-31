<!--
 * @Author: bowen
 * @Date: 2023-04-21 09:26:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 15:24:01
 * @Description: 清单审核
-->
<script setup lang="ts">
import TableVue from '@/views/personnel/shopManagerSalary/listAudit/components/Table.vue'
import useMessage from '@/hook/useMessage'
import { useInfoStore } from '@/views/personnel/shopManagerSalary/listAudit/store/useInfoStore'

const infoStore = useInfoStore()
const { messageDiyBox } = useMessage()
</script>
<template>
  <div>
    <TableBox :loading="infoStore.listLoadingStatus" :show-setting="false">
      <template #default="{ maxHeight }">
        <TableVue
          :max-height="maxHeight"
          :data="infoStore.list"
          @refresh="infoStore.getList()"
        />
      </template>
    </TableBox>
  </div>
</template>
<style lang="scss" scoped></style>
