<!--
 * @Author: bowen
 * @Date: 2022-09-21 14:18:40
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 20:11:20
 * @Description: 分成比例modal
-->
<script setup lang="ts">
import { newBondList } from '@/api/bond'

defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
})

const emits = defineEmits(['close', 'handleClickRow'])

const data = ref([])
const total = ref(0)

const pageParams = reactive({
  size: 20,
  current: 1,
  type: 0,
})
const searchParams = reactive({
  userIds: [],
  userId: null,
  deptIds: [],
  deptId: null,
})

const clearDep = ref(false) // 清除部门筛选
const clearPeople = ref(false) // 清除人员

const getTableList = async (_searchParams?: any) => {
  const res: any = await newBondList({ ...pageParams, ..._searchParams })
  if (res.code === 200) {
    data.value = res.data
    total.value = res.total
  }
}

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
  clearDep.value = !clearDep.value
  clearPeople.value = !clearPeople.value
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
  <el-dialog
    :model-value="visible"
    title=""
    :modal="false"
    width="860px"
    @close="emits('close')"
  >
    <TableBox :total="total">
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="用户姓名">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="searchParams.userIds"
              />
            </QueryItem>
            <QueryItem label="用户部门">
              <DeptSearch
                ref="deptSearchRef"
                check-strictly
                v-model="searchParams.deptIds"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table
        :data="data"
        :style="{ height: 300 + 'px' }"
        @current-change="(row) => emits('handleClickRow', row)"
      >
        <el-table-column
          label="用户编号"
          min-width="90"
          prop="userName"
          fixed="left"
        />
        <el-table-column
          label="用户姓名"
          min-width="90"
          prop="userRealName"
          fixed="left"
        />
        <el-table-column label="区域" min-width="90" prop="depParentName" />
        <el-table-column
          label="门店"
          min-width="90"
          show-overflow-tooltip
          prop="departmentName"
        />
        <el-table-column
          label="期初保证金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="beginningSecurityBond"
        />
        <el-table-column
          label="期初储备金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="beginningReserveBond"
        />
        <el-table-column
          label="缴纳保证金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="happenSecurityBond"
        />
        <el-table-column
          label="缴纳储备金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="happenReserveBond"
        />
        <el-table-column
          label="支出保证金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="paySecurityBond"
        />
        <el-table-column
          label="支出储备金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="payReserveBond"
        />
        <el-table-column
          label="提取保证金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="relationSecurityBond"
        />
        <el-table-column
          label="提取储备金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="relationReserveBond"
        />
        <el-table-column
          label="退还保证金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="returnSecurityBond"
        />
        <el-table-column
          label="退还储备金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="returnReserveBond"
        />
        <el-table-column
          label="期末保证金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="finalSecurityBond"
        />
        <el-table-column
          label="期末储备金(元)"
          min-width="120"
          show-overflow-tooltip
          prop="finalReserveBond"
        />
      </el-table>
    </TableBox>
  </el-dialog>
</template>

<style lang="scss" scoped>
.amount-info {
  margin-left: 12px;
}
</style>
