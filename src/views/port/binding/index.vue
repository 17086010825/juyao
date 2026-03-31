<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-14 08:36:40
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-19 14:22:13
 * @FilePath: \juyao-platform\src\views\port\binding\BillsConfig.vue
 * @Description: 绑定合同
-->
<script lang="ts" setup>
import { watch } from 'vue'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import moment from 'moment'
import { binStore } from './store/index'
const { binState, resetFun, search, getList, handleTableBoxMounted, handleCurrentChange, handleSizeChange, unbound } =
  binStore()
getList()
watch(
  binState.listQuery.userIdList,
  (newVal, oldVal) => {
    if (newVal.length === 3) {
      binState.listQuery.userId = newVal[2]
      return
    }
    binState.listQuery.userId = ''
  },
  { immediate: true }
)
</script>
<template>
  <div>
    <TableBox
      :total="binState.total"
      :current="binState.listQuery.current"
      :size="binState.listQuery.size"
      :show-add="false"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
      @ready="handleTableBoxMounted"
    >
      <template #header>
        <QueryBox :has-more="false" @reset="resetFun" @search="search">
          <template #show>
            <!-- <QueryItem label="是否解绑">
                     <el-select v-model="listQuery.bindStatus" class="hz-w100p">
                       <el-option :value="0" label="否" />
                       <el-option :value="1" label="是" />
                     </el-select>
                   </QueryItem> -->
            <QueryItem label="绑定类型">
              <el-select v-model="binState.listQuery.bindType" class="hz-w100p">
                <el-option
                  v-for="item in binState.bindTypeEnum"
                  :key="item.code"
                  :value="item.code"
                  :label="item.name"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="用户姓名">
              <!--          <el-input v-model="listQuery.userId" placeholder="请输入" />-->
              <PeopleSearch ref="peopleSearchRef" v-model="binState.listQuery.userIdList" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #tableHeader>
        <el-radio-group v-model="binState.bindStatus" @change="search">
          <el-radio-button :label="''">全部</el-radio-button>
          <el-radio-button :label="0">未解绑</el-radio-button>
          <el-radio-button :label="1">已解绑</el-radio-button>
        </el-radio-group>
      </template>
      <el-table :max-height="binState.maxHeight" border :data="binState.tableData" :v-loading="binState.loading">
        <el-table-column prop="applyDate" min-width="120" label="端口申请时间">
          <template #default="{ row }">
            {{ moment(row.applyDate, 'YYYY-MM-DD hh:mm:ss').format('YYYY-MM-DD') }}
          </template>
        </el-table-column>
        <el-table-column prop="bindType" min-width="100" label="绑定类型" />

        <el-table-column prop="dealCode" min-width="160" show-overflow-tooltip label="绑定编号" />
        <el-table-column prop="deductionDeptName" min-width="120" show-overflow-tooltip label="扣款人部门" />
        <el-table-column prop="deductionType" min-width="100" label="扣款类型" />

        <el-table-column prop="deductionUserName" min-width="100" label="扣款人名称">
          <template #default="scope">
            {{ scope.row.deductionUserName || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="deptName" min-width="130" show-overflow-tooltip label="申请人部门" />
        <el-table-column prop="fractureRemind" min-width="90" label="折单提醒">
          <template #default="scope">
            <dot-status :options="{ 0: 'fail', 1: 'complete' }" :status="scope.row.fractureRemind">
              <span v-if="scope.row.fractureRemind === 0">否</span>
              <span v-if="scope.row.fractureRemind === 1">是</span>
            </dot-status>
          </template>
        </el-table-column>
        <!--          <el-table-column prop="bingStatus" min-width="90" label="是否解绑">-->
        <!--            <template v-slot="scope">-->
        <!--              <dot-status :options="{0:'fail',1:'complete'}" :status="scope.row.bingStatus">-->
        <!--                <span v-if="scope.row.bingStatus===0">否</span>-->
        <!--                <span v-if="scope.row.bingStatus===1">是</span>-->
        <!--              </dot-status>-->
        <!--            </template>-->
        <!--          </el-table-column>-->
        <el-table-column prop="portName" min-width="200" show-overflow-tooltip label="端口名称" />
        <el-table-column prop="userIdCard" min-width="180" label="申请人身份证号" />
        <el-table-column prop="userName" min-width="100" show-overflow-tooltip label="申请人名称" />

        <el-table-column
          v-if="binState.showButton"
          prop="test"
          min-width="100"
          label="操作"
          align="right"
          fixed="right"
        >
          <template #default="scope">
            <div class="editBtn">
              <el-link v-if="scope.row.bingStatus === 0" type="primary" @click="unbound(scope.row)">解绑合同</el-link>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </TableBox>
  </div>
</template>
