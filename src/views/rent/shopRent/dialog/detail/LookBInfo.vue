<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 09:54:16
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-25 16:46:00
 * @FilePath: \juyao-platform\src\views\rent\shopRent\dialog\detail\LookBInfo.vue
 * @Description: 租赁合同-详情-合同详情-查看乙方信息
-->
<script lang="ts" setup>
import moment from 'moment'
defineProps({
  partyBHistory: {
    type: Array,
    default: () => {
      return []
    },
  },
})
const emit = defineEmits(['onClose'])

const visible = ref(true)
const onClose = () => {
  emit('onClose')
}
</script>
<template>
  <el-dialog v-model="visible" :before-close="onClose" title="查看历史" width="700px">
    <el-table :data="partyBHistory" height="500">
      <el-table-column prop="editTime" min-width="100" label="修改时间">
        <template #default="{ row }">
          {{ moment(row.editTime, 'YYYYMMDDhhmmss').format('YYYY-MM-DD hh:mm:ss') }}
        </template>
      </el-table-column>
      <el-table-column prop="btelephone" min-width="100" label="乙方联系方式" />
      <el-table-column prop="storeManager" min-width="100" label="乙方店长" />
      <el-table-column prop="store" min-width="100" label="乙方门店" />
    </el-table>
    <template #footer>
      <el-button type="primary" @click="onClose">确定</el-button>
    </template>
  </el-dialog>
</template>
