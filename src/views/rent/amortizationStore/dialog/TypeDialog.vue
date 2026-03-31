<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-29 08:32:15
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 15:00:47
 * @FilePath: \juyao-platform\src\views\rent\amortizationStore\dialog\TypeDialog.vue
 * @Description: 摊销门店管理-调店
-->
<script lang="ts" setup>
import { getValidContract, getValidShop } from '@/api/shopRent'
import { useTyDiaStore } from '../store/typeDialog'
const { tyDiaState, getList, onSearch, handleCurrentChange } = useTyDiaStore()
const props = defineProps({
  type: {
    type: String,
    default: '',
  },
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['onClose', 'getTypeName'])
const listTable = ref()
onMounted(() => {
  tyDiaState.faType = props.type
  tyDiaState.faData = props.data
  getList()
})
const typeClose = () => {
  emit('onClose')
}
const commit = () => {
  typeClose()
  emit('getTypeName', tyDiaState.subList)
}
// 选择合同编号
const selectstation = (val) => {
  tyDiaState.subList = val[0]
  if (val.length > 1) {
    listTable.value.clearSelection()
    listTable.value.toggleRowSelection(val.pop())
    return
  }
}
</script>
<template>
  <el-dialog
    v-model="tyDiaState.visible"
    title="选择"
    :before-close="typeClose"
    width="800px"
  >
    <div class="search-box">
      <div class="title">
        选择{{ type === '门店信息' ? '门店' : '合同编号' }}:
      </div>
      <el-input
        v-model="tyDiaState.input"
        style="width: 150px"
        placeholder="请输入"
      />
      <el-button class="button" type="primary" @click="onSearch"
        >搜索</el-button
      >
    </div>

    <TableBox
      :show-add="false"
      :loading="tyDiaState.loading"
      :total="tyDiaState.total"
      @currentChange="handleCurrentChange"
    >
      <div ref="tableRef">
        <el-table
          v-if="type === '门店信息'"
          ref="listTable"
          :data="tyDiaState.tableData"
          :tree-props="{
            children: 'list',
            hasChildren: 'hasChildren',
          }"
          border
          row-key="targetId"
          lazy
          @selection-change="selectstation"
        >
          <el-table-column type="selection" width="60" />
          <el-table-column
            prop="storeName"
            min-width="110"
            show-overflow-tooltip
            label="门店名称"
          />
          <el-table-column
            prop="contractCode"
            min-width="170"
            label="合同编号"
          />

          <el-table-column
            prop="houseAddress"
            min-width="150"
            show-overflow-tooltip
            label="门店地址"
          />
        </el-table>
        <el-table
          v-if="type === '合同编号'"
          ref="listTable"
          v-loading="tyDiaState.loading"
          class="hz-house-table"
          :data="tyDiaState.tableData"
          border
          row-key="id"
          lazy
          @selection-change="selectstation"
        >
          <el-table-column type="selection" min-width="90" />
          <el-table-column
            prop="contractCode"
            min-width="170"
            label="合同编号"
          />
          <el-table-column
            prop="exchangeTime"
            min-width="150"
            show-overflow-tooltip
            label="签订日期"
          >
            <template #default="{ row }">
              {{ row.exchangeTime || '-' }}
            </template>
          </el-table-column>
          <el-table-column
            prop="houseAddress"
            min-width="110"
            show-overflow-tooltip
            label="门店地址"
          >
            <template #default="{ row }">
              {{ row.houseAddress || '-' }}
            </template>
          </el-table-column>
        </el-table>
      </div>
    </TableBox>
    <template #footer>
      <el-button @click="typeClose">取消</el-button>
      <el-button type="primary" @click="commit">确定 </el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" setup>
.toolbar-setting {
  // display: none !important;
}
.search-box {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  justify-content: flex-start;
  .title {
    width: 100px;
    text-align: center;
  }
  .button {
    margin-left: 15px;
  }
}
</style>
