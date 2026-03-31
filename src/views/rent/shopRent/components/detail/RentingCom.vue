<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-22 16:10:57
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-25 16:00:53
 * @FilePath: \juyao-platform\src\views\rent\shopRent\components\detail\Renting.vue
 * @Description: 租赁合同-详情-租赁期间
-->
<script lang="ts" setup>
import { storeLeasingDetailEStoreLeaseTerm } from '@/api/shopRent'
import { ElMessage } from 'element-plus'
import TitleBar from '@/components/TitleBar/blue.vue'
import RentingComDialog from '../../dialog/detail/RentingComDialog.vue'
const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
  toExamine: [Number, String],
  tableData: {
    type: Array,
    default: () => {
      return []
    },
  },
  contractId: [Number, String],
})
watchEffect(() => {
  console.log('🚀 ~ file: RentingCom.vue ~ line 33 ~ watchEffect ~ contractId', props.contractId)
})
const emit = defineEmits(['getDetails'])
const state = reactive({
  dialog: false,
  rowInfo: {},
  dialogType: null,
})
// 新增编辑
const onAddClick = (type, row) => {
  state.dialog = true
  state.dialogType = type
  if (row) {
    state.rowInfo = row
  }
}
// 关闭dialog
const onDelete = (row) => {
  storeLeasingDetailEStoreLeaseTerm(row.id, row.version).then((res) => {
    if (res.code === 200) {
      state.dialog = false
      ElMessage.success('删除成功')
      emit('getDetails')
    }
  })
}
</script>
<template>
  <TitleBar>
    <template #title>租赁期间</template>
    <template #right>
      <div style="text-align: right">
        <el-button v-if="toExamine === 1" type="success" @click="onAddClick(1, {})">新增</el-button>
      </div>
    </template>
  </TitleBar>
  <div class="table-box">
    <el-table :data="tableData" border>
      <el-table-column label="开始时间" prop="startDate" />
      <el-table-column label="结束时间" prop="endDate" />
      <el-table-column label="租赁金额" prop="leaseAmount" align="right">
        <template #default="{ row }">
          {{ row.leaseAmount ? row.leaseAmount : '-' }}
        </template>
      </el-table-column>
      <el-table-column align="right" fixed="right" min-width="120">
        <template #default="{ row }">
          <el-button v-if="toExamine === 1 && row.flagEditAndDelete" plain @click="onAddClick(2, row)">修改</el-button>
          <el-button v-if="toExamine === 1 && row.flagEditAndDelete" type="danger" @click="onDelete(row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>
  </div>
  <RentingComDialog
    v-if="state.dialog"
    :type="state.dialogType"
    :row-info="state.rowInfo"
    :contract-id="contractId"
    @on-close="state.dialog = false"
    @getDetails="emit('getDetails')"
  />
</template>
<style lang="scss" scoped>
@import '../../style/index.scss';
.table-box {
  padding: 0 16px;
}
</style>
