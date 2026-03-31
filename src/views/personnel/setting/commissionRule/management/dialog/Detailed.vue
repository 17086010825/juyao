<!--
 * @Author: bowen
 * @Date: 2022-11-24 09:34:40
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-09 08:37:48
 * @Description: 提成规则明细
-->
<script lang="ts" setup>
import * as api from '@/api/personnel'
import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()
const props = defineProps({
  ruleId: String,
})
const emit = defineEmits(['onCancel'])
const dataDefault = () => {
  return {
    days: '',
    integral: '',
    education: '',
    perRange: '',
    certificate: '',
    salary: '',
    certificateInter: '',
    salaryInter: [],
    size: 20,
    current: 1,
  }
}
const state = reactive({
  visible: true,
  loading: false,
  total: 0,
  listQuery: dataDefault(),
  tableData: [],
})
const daysList = ref([])
const integralList = ref([])
const educationList = ref([])
const perRangeList = ref([])

/* 获取初始化列表 */
const getList = async () => {
  const res = await api.pageDataDetail(props.ruleId, state.listQuery)
  state.loading = true
  state.tableData = res.data
  state.total = res.total
  state.loading = false
  state.tableData.forEach((i) => {
    console.log(i)
  })
}
/* 获取搜索项 */
const getCondition = async () => {
  const res = await api.condition(props.ruleId)
  daysList.value = res.data.days
  integralList.value = res.data.integrals
  educationList.value = res.data.education
  perRangeList.value = res.data.perRange
}
/* 搜索 */
const search = () => {
  state.listQuery.certificate = state.listQuery.certificateInter ? '2' : null
  state.listQuery.current = 1
  getList()
}
/* 重置 */
const resetFun = () => {
  state.listQuery = dataDefault()
  getList()
}
/* 分页 */
const handleCurrentChange = (current) => {
  state.listQuery.current = current
  getList()
}
const sizeChange = (size) => {
  state.listQuery.current = 1
  state.listQuery.size = size
  getList()
}
/* 关闭 */
const onCancel = () => {
  emit('onCancel')
}

/* 遍历table反显 */
const getInversion = (code, type) => {
  const arr = enumMap.value as EnumType
  const obj = arr[type]?.find((i) => i.code === code)
  const stringify = JSON.stringify(obj)
  const text = stringify && JSON.parse(stringify).label
  return text
}

getList()
getCondition()
initEnum()
</script>
<template>
  <el-dialog v-model="state.visible" class="dialog" :fullscreen="true" title="提成规则明细" :before-close="onCancel">
    <TableBox
      :show-setting="false"
      :loading="state.loading"
      :total="state.total"
      :show-toolbar="true"
      :current="state.listQuery.current"
      :size="state.listQuery.size"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="true" @search="search" @reset="resetFun">
          <template #show>
            <QueryItem label="工龄">
              <el-select v-model="state.listQuery.days" placeholder="请选择">
                <el-option v-for="item in daysList" :key="item.code" :label="item.label" :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="积分">
              <el-select v-model="state.listQuery.integral" placeholder="请选择">
                <el-option v-for="item in integralList" :key="item.code" :label="item.label" :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="学历">
              <el-select v-model="state.listQuery.education" placeholder="请选择">
                <el-option v-for="item in educationList" :key="item.code" :label="item.label" :value="item.code" />
              </el-select>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="业绩区间(元)">
              <el-select v-model="state.listQuery.perRange" placeholder="请选择">
                <el-option v-for="item in perRangeList" :key="item.code" :label="item.label" :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="证书">
              <el-checkbox v-model="state.listQuery.certificateInter" label="经纪人证" />
            </QueryItem>
            <QueryItem label="底薪">
              <el-radio-group v-model="state.listQuery.salaryInter">
                <el-radio :label="1">有</el-radio>
                <el-radio :label="0">无</el-radio>
              </el-radio-group>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="state.tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column prop="days" align="center" label="工龄" min-width="100" />
          <el-table-column prop="integral" align="center" label="经纪人积分" min-width="100" />
          <el-table-column prop="education" align="center" label="学历" min-width="100">
            <template #default="{ row }">
              {{ getInversion(row.education, 'education_type') }}
            </template>
          </el-table-column>
          <el-table-column prop="certificate" align="center" label="经济人证" min-width="100">
            <template #default="{ row }">
              {{ getInversion(row.certificate, 'StaffScienceTypeEnum') }}
            </template>
          </el-table-column>
          <el-table-column prop="salary" align="center" label="底薪" min-width="100">
            <template #default="{ row }">
              {{ row.salary ? '有' : '无' }}
            </template>
          </el-table-column>
          <el-table-column prop="perRange" align="center" label="业绩区间(元)" min-width="100" />
          <el-table-column prop="agencyFee" align="center" label="中介费" min-width="100">
            <template #default="{ row }">
              {{ row.agencyFee + '%' || '-' }}
            </template>
          </el-table-column>
          <el-table-column prop="agentFee" align="center" label="代办费" min-width="100">
            <template #default="{ row }">
              {{ row.agentFee + '%' || '-' }}
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
  </el-dialog>
</template>
<style lang="scss" scoped>
.dialog .el-dialog__body {
  background: #f0f2f5;
}
:deep(.el-dialog__body) {
  background: #f0f2f5;
}
</style>
