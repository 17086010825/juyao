<!--
 * @Description name
 * @verson: 1.0
 * @Author: 吴东宇
 * @Date: 2022-10-10 07:53:10
 * @LastEditors: zengxianghui
  * @Date: 2022-10-10 07:53:10
-->

<script lang="ts" setup>
import TableBox from '@/components/TableBox/index.vue'
import QueryBox from '@/components/QueryBox/index.vue'
import QueryItem from '@/components/QueryBox/QueryItem.vue'
import { storeToRefs } from 'pinia'
import SettingsDialog from './components/SettingsDialog.vue'
import PerSettingsDialog from '@/views/backmanagement/config/process/components/PerSettingsDialog.vue'
import useTableColumns from '../../../../hook/useTableColumns'
import { useList } from './hook/useList'
import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'
import useEnum from '@/hook/useEnum'
import { WorkflowConfigsEnum } from '@/api/process'
import { useExamine } from '@/views/backmanagement/config/process/store/examineStore'
import { http } from '@/utils/http'
// todo 后期要删除
const initData = () => {
  http.request('get', '/WorkflowConfigs/init')
}

const { initEnum, enumMap } = useEnum()
const { columnList, initTableColumns } = useTableColumns()
const {
  getList,
  onSearch,
  onReset,
  currentChange,
  sizeChange,
  onEnable,
  onDisable,
} = useList()
const { list, listQuery, total } = storeToRefs(useList())
const { dialogStore, dialogChange, getDialogData } = useDialogStore()
const { id } = storeToRefs(useExamine())
const { previewData } = useExamine()

provide('enumMap', enumMap)

const firstEnum = ref([])
const currentIndex = ref(null)
const secondEnum = computed(
  () => firstEnum.value[currentIndex.value]?.child ?? [],
)
const maxHeight = ref(0)

const onCreated = async () => {
  initTableColumns('workflow_info')
  getList()
  initEnum()
  const res = await WorkflowConfigsEnum(0)
  firstEnum.value = res.data
}

const setMaxHeight = (data) => {
  maxHeight.value = unref(data)
}

const setConfig = (index) => {
  previewData(index)
  dialogChange(0, true)
}

onCreated()

watch(
  () => listQuery.value.configItemType,
  async () => {
    if (!listQuery.value.configItemType) {
      currentIndex.value = null
      return
    }
    listQuery.value.configItemChildType = ''
    // const res = await WorkflowConfigsEnum(listQuery.value.configItemType)
    currentIndex.value = firstEnum.value.findIndex(
      (e) => e.code === listQuery.value.configItemType,
    )
  },
)
</script>

<template>
  <div>
    <el-button type="danger" @click="initData">初始化(后期删除)</el-button>
    <TableBox
      :columns="columnList"
      :show-add="false"
      :total="total"
      :current="listQuery.current"
      :size="listQuery.size"
      @ready="setMaxHeight"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="false" @reset="onReset" @search="onSearch">
          <template #show>
            <QueryItem label="审批事项">
              <el-select v-model="listQuery.configItemType" class="w-100px">
                <el-option
                  v-for="item in firstEnum"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
              <el-select
                v-model="listQuery.configItemChildType"
                class="ml-10px w-120px"
              >
                <el-option
                  v-for="item in secondEnum"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="状态">
              <el-select v-model="listQuery.configStatus" class="w-100px">
                <el-option
                  v-for="item in enumMap['EnableDisableEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table :data="list" :height="maxHeight">
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        >
          <template #default="{ row }">
            {{ row[item.fieldName] ?? '-' }}
          </template>
        </el-table-column>
        <el-table-column fixed="right" width="100px">
          <template #default="{ row }">
            <el-link type="primary" @click="setConfig(row.id)">设置</el-link>
            |
            <el-link
              v-if="row.configStatus"
              type="primary"
              @click="onDisable(row)"
              >禁用</el-link
            >
            <el-link v-else type="primary" @click="onEnable(row)">启用</el-link>
          </template>
        </el-table-column>
      </el-table>
    </TableBox>
    <SettingsDialog v-if="getDialogData(0).visible" />
    <PerSettingsDialog v-if="getDialogData(1).visible" />
  </div>
</template>

<style lang="scss" scoped></style>
