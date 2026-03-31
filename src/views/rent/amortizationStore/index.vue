<!--
 * @Description: 摊销门店管理
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-01 16:08:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-23 14:25:35
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import ShopDialog from './dialog/ShopDialog.vue'
import Dialog from './dialog/Dialog.vue'
import CloseShop from './dialog/CloseShop.vue'
import AllBtn from '@/components/ExportBtn/AllBtn.vue'
import ProportionDialog from './dialog/ProportionDialog.vue'
import { useAmorStore } from './store/index'
const {
  amorState,
  columnList,
  loadFun,
  initColumns,
  requestColumnsChange,
  handleCurrentChange,
  search,
  resetFun,
  getList,
  dialogChange,
  openCloseShop,
  shopChange,
  sizeChange,
  delFun,
} = useAmorStore()

// 悬停显示门店名称
const isShowTooltip = ref(false)
const tooltipEnter = (e) => {
  const ev = e.target
  const evWeight = ev.scrollWidth
  const contentWeight = ev.clientWidth
  if (evWeight > contentWeight) {
    // 实际宽度 > 可视宽度  文字溢出
    isShowTooltip.value = true
  } else {
    // 否则为不溢出
    isShowTooltip.value = false
  }
}

getList()
initColumns()
</script>
<template>
  <div>
    <TableBox
      :columns="columnList"
      :loading="amorState.loading"
      :total="amorState.total"
      :show-toolbar="true"
      :show-export-all="true"
      :all-btn-prop="{
        fileName: '摊销门店',
        search: amorState.listQuery,
        type: 'amortizationExport',
      }"
      :current="amorState.listQuery.current"
      :size="amorState.size"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
      @columns-change="requestColumnsChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-perm-name="storeAmortization:addRootShop"
          @add="dialogChange(true, 0, {})"
          @search="search"
          @reset="resetFun"
        >
          <template #show>
            <QueryItem label="合同编号">
              <el-input
                v-model="amorState.listQuery.contractCode"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="门店名称">
              <el-input
                v-model="amorState.listQuery.storeName"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="店长姓名">
              <el-input
                v-model="amorState.listQuery.storeManagerName"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="开店时间">
              <el-date-picker
                v-model="amorState.listQuery.openingTime"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="截止日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarRight>
        <el-button
          class="export-button"
          @click="amorState.proportionDialog = true"
          >日摊比例导出</el-button
        >
      </template>
      <template #default="{ maxHeight }">
        <el-table
          :tree-props="{
            children: 'storeLeasingAmortizationList',
            hasChildren: 'hasChildren',
          }"
          :load="loadFun"
          row-key="id"
          lazy
          :data="amorState.tableData"
          :style="{ height: maxHeight + 'px' }"
        >
          <el-table-column width="55" label="序号" type="index" />
          <el-table-column
            v-for="item in columnList.filter((v) => v.flagShow === 1)"
            :key="item.fieldName"
            :prop="item.fieldName"
            :label="item.fieldValue"
            :min-width="item.width"
          >
            <template v-if="item.fieldName === 'storeName'" #default="{ row }">
              <el-tooltip
                :content="row.storeName"
                placement="bottom"
                effect="dark"
                :disabled="!isShowTooltip"
              >
                <span
                  ref="storeNameRef"
                  :class="['text', row.isClose === 1 ? 'close-store' : '']"
                  @mouseenter="tooltipEnter"
                  >{{ row.storeName || '- ' }}</span
                >
              </el-tooltip>

              <el-tag
                size="small"
                :type="
                  row.status === 1
                    ? 'success'
                    : row.status === 2
                    ? 'danger'
                    : row.status === 3
                    ? 'warning'
                    : row.status === 4
                    ? 'info'
                    : ''
                "
                effect="dark"
                >{{
                  row.status === 1
                    ? '正'
                    : row.status === 2
                    ? '闭'
                    : row.status === 3
                    ? '待'
                    : row.status === 4
                    ? '待'
                    : ''
                }}</el-tag
              >
            </template>
            <template v-else #default="{ row }">{{
              row[item.fieldName] || '-'
            }}</template>
          </el-table-column>
          <el-table-column
            min-width="320"
            label="操作"
            fixed="right"
            align="left"
          >
            <template #default="{ row }">
              <el-button
                v-auth="[row.butPcPerm, PERM.add]"
                link
                type="success"
                @click="dialogChange(true, 2, row)"
                >新增</el-button
              >
              <el-button
                v-auth="[row.butPcPerm, PERM.exchange_shop]"
                link
                type="primary"
                @click="shopChange(row)"
                >调店</el-button
              >
              <el-button
                v-auth="[row.butPcPerm, PERM.close_shop]"
                link
                type="primary"
                @click="openCloseShop(row, 0)"
                >闭店</el-button
              >
              <el-button
                v-auth="[row.butPcPerm, PERM.revocation_close]"
                link
                type="primary"
                @click="openCloseShop(row, 1)"
                >撤销闭店</el-button
              >
              <el-button
                v-auth="[row.butPcPerm, PERM.edit]"
                link
                type="primary"
                @click="dialogChange(true, 1, row)"
                >修改</el-button
              >
              <el-button
                v-auth="[row.butPcPerm, PERM.delete]"
                link
                type="danger"
                @click="delFun(row.id)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template #footer />
    </TableBox>
    <!--  弹窗(新增/修改)  -->
    <Dialog
      v-if="amorState.showDialog"
      :type="amorState.dialogType"
      width="900px"
      :current-row="amorState.currentRow"
      @closeDialog="amorState.showDialog = false"
      @search="search"
    />
    <!-- 闭店 -->
    <CloseShop
      v-if="amorState.closeShopDialog"
      :change-shop="amorState.changeShop"
      @on-cancel="amorState.closeShopDialog = false"
      @getList="getList"
    />
    <!-- 调店 -->
    <ShopDialog
      v-if="amorState.shopDialog"
      :change-shop="amorState.changeShop"
      @close="amorState.shopDialog = false"
      @getList="getList"
    />
    <!-- 摊销比例导出 -->
    <ProportionDialog
      v-if="amorState.proportionDialog"
      @onCancel="amorState.proportionDialog = false"
    />
  </div>
</template>
<style lang="scss" scoped>
.el-tag--wait-open {
  background: #01d675;
  border: #01d675;
}
.text {
  margin-right: 10px;
  display: inline-block;
  width: 30%;
  overflow: hidden;
  line-height: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.close-store {
  color: #f44336;
  font-weight: bold;
  text-decoration: line-through;
}
:deep(.toolbar-setting) {
  margin-top: 9px;
}
</style>
