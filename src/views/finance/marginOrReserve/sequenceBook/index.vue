<script setup lang="ts">
import { useState, useTable } from './hooks'

const { searchParams } = useState()
const { tableData, tableTotal, listParams, isLoading, getTableList } =
  useTable()
const clearDepartment = ref(false)
const clearPeople = ref(false)
/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  getTableList(searchParams)
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  clearDepartment.value = !clearDepartment.value
  clearPeople.value = !clearPeople.value
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = null
    }
  }
  getTableList()
}

const handleCurrentChange = (current) => {
  listParams.current = current
  getTableList()
}

getTableList()

watch(
  () => searchParams.userIds,
  (nVal) => {
    searchParams.userId = nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  },
)
watch(
  () => searchParams.deptIds,
  (nVal) => {
    searchParams.deptId = nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  },
)
</script>

<template>
  <div>
    <TableBox
      :loading="isLoading"
      :total="tableTotal"
      :show-add="false"
      :show-setting="false"
      :show-export="true"
      :show-export-all="true"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="用户部门">
              <DeptSearch ref="deptSearchRef" v-model="searchParams.deptIds" />
            </QueryItem>
            <QueryItem label="用户姓名"
              ><PeopleSearch
                ref="peopleSearchRef"
                v-model="searchParams.userIds"
                style="width: 100%"
            /></QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column
            label="用户编号"
            min-width="120"
            prop="userName"
            align="center"
          />
          <el-table-column
            label="用户姓名"
            min-width="90"
            prop="userRealName"
            align="center"
          />
          <el-table-column
            label="区域"
            min-width="90"
            prop="depParentName"
            align="center"
          />
          <el-table-column
            label="门店"
            min-width="120"
            show-overflow-tooltip
            prop="departmentName"
            align="center"
          />
          <el-table-column label="期初" min-width="120" align="center">
            <el-table-column
              label="保证金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="beginningSecurityBond"
            />
            <el-table-column
              label="储备金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="beginningReserveBond"
            />
          </el-table-column>
          <el-table-column label="缴纳" align="center">
            <el-table-column
              label="保证金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="happenSecurityBond"
            />
            <el-table-column
              label="储备金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="happenReserveBond"
            />
          </el-table-column>
          <el-table-column label="支出" align="center">
            <el-table-column
              label="保证金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="paySecurityBond"
            />
            <el-table-column
              label="储备金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="payReserveBond"
            />
          </el-table-column>
          <el-table-column label="提取" align="center">
            <el-table-column
              label="保证金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="relationSecurityBond"
            />
            <el-table-column
              label="储备金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="relationReserveBond"
            />
          </el-table-column>
          <el-table-column label="退还" align="center">
            <el-table-column
              label="保证金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="returnSecurityBond"
            />
            <el-table-column
              label="储备金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="returnReserveBond"
            />
          </el-table-column>
          <el-table-column label="期末" align="center">
            <el-table-column
              label="保证金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="finalSecurityBond"
            />
            <el-table-column
              label="储备金(元)"
              min-width="120"
              align="center"
              show-overflow-tooltip
              prop="finalReserveBond"
            />
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
