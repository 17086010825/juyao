<!--
 * @Description: 装修 工程清单列表
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-08 15:07:07
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-14 16:13:48
-->
<template>
  <div v-loading="loading">
    <TableBox
      :total="total"
      :size="listQuery.size"
      :current="listQuery.current"
      @current-change="pageChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox @search="onSearch" @reset="resetFun">
          <template #show>
            <QueryItem label="合同编号">
              <el-input v-model.trim="listQuery.dealCode" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="工程地址">
              <el-input v-model.trim="listQuery.address" placeholder="请输入" />
            </QueryItem>
          </template>

          <template #hide>
            <QueryItem label="单据类型">
              <el-select v-model="listQuery.type" class="hz-w100p">
                <el-option
                  v-for="item in [
                    { code: 1, name: '限时' },
                    { code: 2, name: '闪卖' },
                  ]"
                  :key="item.code"
                  :value="item.code"
                  :label="item.name"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="制单人">
              <el-input v-model.trim="listQuery.stylistName" placeholder="请输入" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #footer>
        <div class="footer-left">
          <DownExcel :is-all="false" filename="工程清单" table-id="xls-table" col="9" />
          <!--          <SingleBtn-->
          <!--            table-name="AAAAA"-->
          <!--            button-type="default"-->
          <!--            :len="29"-->
          <!--            @changeFixed="showButton = !showButton"-->
          <!--          />-->
          <!--          <AllBtn-->
          <!--            file-name="AAAAA"-->
          <!--            button-type="default"-->
          <!--            type-->
          <!--            :search="listQuery"-->
          <!--          />-->
        </div>
      </template>
      <template #default="{ maxHeight }">
        <div id="xls-table" ref="tableRef">
          <el-table :max-height="maxHeight" border :data="tableData">
            <el-table-column type="index" width="70" label="序号" />
            <el-table-column prop="type" min-width="70" label="类型">
              <template #default="{ row }">
                <span v-if="row.type === 1">限时</span>
                <span v-if="row.type === 2">闪卖</span>
              </template>
            </el-table-column>
            <el-table-column prop="dealCode" min-width="130" label="合同编号">
              <template #default="{ row }">
                <el-link type="primary" @click="jumpMaterialDetail(row)">{{ row.dealCode }} </el-link>
              </template>
            </el-table-column>
            <el-table-column prop="address" min-width="160" show-overflow-tooltip label="工程地址" />
            <el-table-column prop="buildArea" min-width="80" label="建筑面积" />
            <el-table-column prop="decorationStyle" min-width="100" label="装修风格">
              <template #default="{ row }">
                {{ (enums.decorationStyleList.find((e) => e.code === row.decorationStyle) || {}).name || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="shopManagerName" min-width="160" show-overflow-tooltip label="签约店长" />
            <el-table-column prop="limitFlashMajordomo" min-width="130" label="限时闪卖总监">
              <template #default="{ row }">
                {{
                  (enums.limitFlashMajordomoList.find((v) => v.userId === row.limitFlashMajordomo) || {}).userName ||
                  '-'
                }}
              </template>
            </el-table-column>
            <el-table-column prop="stylistName" min-width="100" label="制单人">
              <template #default="{ row }">
                {{ row.stylistName || '-' }}
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </TableBox>
  </div>
</template>

<script lang="ts" setup>
import { DownExcel } from '@hz_org/hz-library'
import usePageList from './hooks/usePageList'
import { isLoading as loading } from '@/utils/http'
import { useJump } from '@/hook'
const {
  tableData,
  total,
  listQuery,
  enums,

  getList,
  onSearch,
  getEnums,
  pageChange,
  sizeChange,
  onReset: resetFun,
} = new usePageList()
const { jumpMaterialDetail } = useJump()
getEnums()
onSearch()
</script>
<style scoped lang="scss">
//@import '~@/styles/tableBox.scss';
</style>
