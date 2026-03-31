<!--
 * @Description: 周期业绩工资明细
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-04 16:47:08
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-23 16:09:08
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useList from '@/views/personnel/salary/cycle/hook/useList'

const {
  init,
  enumMap,
  refresh,
  listState,
  setMaxHeight,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
} = useList()

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="listState.total"
    :current="listState.search.current"
    :size="listState.search.size"
    show-toolbar
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <div class="header-wrap">
        <div class="header-left">
          <div class="user-box">
            <span class="title">曾祥辉</span>
            <span class="sub-title">北湖新区-奥体店</span>
          </div>
          <div class="select-box">
            <span class="text">业绩周期</span>
            <el-select
              v-model="listState.search.date"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['PaymentEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
              <el-option label="202301" :value="1" />
              <el-option label="202302" :value="1" />
            </el-select>
          </div>
        </div>
        <div class="header-right">
          <div class="right-item">
            <div class="green-block">当 前</div>
            <span class="item-num">总业绩：82933元</span>
            <span class="item-num">本周期业绩：82933元</span>
            <span class="item-num">中介类：82933元</span>
            <span class="item-num">金融类：82933元</span>
          </div>
          <div class="right-item">
            <div class="blue-block">业绩周期结束</div>
            <span class="item-num">总业绩：82933元</span>
            <span class="item-num">本周期业绩：82933元</span>
            <span class="item-num">中介类：82933元</span>
            <span class="item-num">金融类：82933元</span>
          </div>
        </div>
      </div>
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="listState.tableData"
      :max-height="listState.maxHeight"
    >
      <el-table-column label="业务项目单号" prop="AAAAA" min-width="100" />
      <el-table-column label="所属交易编号" prop="AAAAA" min-width="100" />
      <el-table-column label="交易类型" prop="AAAAA" min-width="100" />
      <el-table-column
        label="业务项目单创建时间"
        prop="AAAAA"
        min-width="160"
      />
      <el-table-column label="业绩(元)" prop="AAAAA" min-width="100" />
      <el-table-column label="提点" prop="AAAAA" min-width="100" />
      <el-table-column label="工资(元)" prop="AAAAA" min-width="100" />
      <el-table-column label="是否符合发放" prop="AAAAA" min-width="100">
        <template #default="{ row }">
          <el-popover placement="bottom" :width="200" trigger="click">
            <template #reference>
              <div class="popover-panel-title">
                <span>不符合</span>
                <IconifyIconOffline
                  icon="question-filled"
                  :style="{ color: '#ff5722' }"
                />
              </div>
            </template>
            <div class="popover-panel-box">
              <div class="popover-panel-item">
                <span>办件进度</span>
                <IconifyIconOffline v-if="1 === 1" icon="select" />
                <IconifyIconOffline v-else icon="close-bold" />
              </div>
              <div class="popover-panel-item">
                <span>是否欠款</span>
                <IconifyIconOffline v-if="1 === 1" icon="select" />
                <IconifyIconOffline v-else icon="close-bold" />
              </div>
            </div>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="是否结算" prop="AAAAA" min-width="100" />
      <el-table-column label="是否发放" prop="AAAAA" min-width="100" />
    </el-table>
  </TableBox>
</template>

<style lang="scss" scoped>
.header-wrap {
  padding: 10px;
  display: flex;
  justify-content: space-between;
  .header-left {
    // display: ;
    .user-box {
      padding-bottom: 6px;
      .title {
        font-weight: bold;
        font-size: 16px;
      }
      .sub-title {
        padding-left: 10px;
        color: #607d8b;
      }
    }
    .select-box {
      display: flex;
      .text {
        display: inline-block;
        width: 100px;
        border: 1px solid #ccc;
        line-height: 10px;
        padding: 10px;
      }
    }
  }
  .header-right {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;
    justify-content: center;
    .right-item {
      display: flex;
      gap: 20px;
      align-items: center;
      .green-block {
        background: #8bc34a;
        color: #fff;
        width: 104px;
        padding: 2px 10px;
        text-align: center;
      }
      .blue-block {
        background: #2196f3;
        color: #fff;
        padding: 2px 10px;
        text-align: center;
      }
    }
  }
}
</style>
