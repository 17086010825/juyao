<!--
 * @Author: dongyu
 * @Date: 2023-03-01 16:10:23
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-28 09:24:22
 * @Description: 选择客源
-->

<script lang="ts" setup>
import { reactive } from 'vue'
import { useList } from '@/hook/useTable/useList'
import { guestInfosPage } from '@/api/trade/secondTrade'
const props = defineProps({
  needType: {
    type: Number,
    default: 2,
  },
})
const emits = defineEmits(['close', 'complete'])
const listQuery = reactive({
  guestName: '',
  guestTel: '',
  needType: props.needType,
})
const detailId = ref('')
const { total, list, pageQuery, onSearch, onReset, currentChange, sizeChange } =
  useList(guestInfosPage, listQuery, undefined, false)

function onClose() {
  emits('close')
}
function onComplete(row) {
  emits('complete', {
    ...row,
    guestId: row.guestId,
    guestDetailId: row.id,
    guestName: row.guestName,
  })
  emits('close')
}
onSearch()
</script>
<template>
  <el-dialog
    width="800px"
    title="选择客源"
    :model-value="true"
    :before-close="onClose"
  >
    <TableBox
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem>
              <el-input
                v-model="listQuery.guestName"
                placeholder="客源姓名或编号"
              />
            </QueryItem>
            <QueryItem>
              <el-input v-model="listQuery.guestTel" placeholder="客服电话" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-radio-group v-model="detailId" class="w-full" @change="onComplete">
          <el-table default-expand-all :data="list">
            <el-table-column type="expand">
              <template #default="props">
                <div
                  style="padding-left: 40px"
                  v-for="item in props.row.detailList.map((e) => ({
                    ...e,
                    guestId: props.row.id,
                    guestTel: props.row.guestTel,
                  }))"
                  :key="item.id"
                >
                  <div>
                    <el-radio :label="item">{{
                      item.guestInfoDetail
                    }}</el-radio>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="客源姓名" prop="guestName" />
            <el-table-column label="联系电话" prop="guestTel" />
          </el-table>
        </el-radio-group>
      </template>
    </TableBox>
  </el-dialog>
</template>

<style lang="scss" scoped>
:deep(.show-operation-box) {
  width: 25% !important;
  > div {
    padding: 0 !important;
    display: flex;
    justify-content: flex-end;
  }
}
:deep(.query-item) {
  padding-left: 24px;
  &:nth-of-type(4n + 1) {
    padding-left: 0;
  }
}
</style>
