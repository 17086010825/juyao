<!--
 * @Description: 数据权限：新房样式
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-31 16:44:45
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-31 18:20:13
-->
<script setup lang="ts">
import useSeventhStyle from '@/views/backmanagement/perm/hook/useSeventhStyle'

const emits = defineEmits(['change'])
const props = defineProps({
  // 当前选择的节点数据
  activeNode: {
    type: Object,
    required: true,
  },
})
const collapseActive = ref('')
const buildingTreeRef = ref(null)
const buildingFilterText = ref('')
const deptTreeRef = ref(null)
const deptFilterText = ref('')

const deptTreeProps = {
  value: 'id',
  label: 'deptName',
  children: 'children',
}

const buildingTreeProps = {
  value: 'code',
  label: 'name',
  children: 'children',
}

const {
  styleState,
  initCheckedTree,
  requestDeptTree,
  requestBuildingTree,
  handleChangeAll,
  handleClickBuildingCheckbox,
  handleBuildingTreeChecked,
  handleChangeOneself,
  handleSelfStoreChecked,
  handleClickDeptCheckbox,
  handleDeptTreeChecked,
  handleSelfStoreSelectedChange,
} = useSeventhStyle(props, deptTreeRef, buildingTreeRef, emits)

// 存在勾选其它部门时，自动展开部门树
watch(
  () => styleState.customDept,
  (nVal) => {
    collapseActive.value = nVal ? '4' : ''
  }
)

// 存在勾选其它楼盘时，自动展开楼盘树
watch(
  () => styleState.customNewHouse,
  (nVal) => {
    collapseActive.value = nVal ? '6' : ''
  }
)

// 部门树模糊搜索
watch(
  () => deptFilterText.value,
  (val) => {
    deptTreeRef.value!.filter(val)
  }
)

// 部门树模糊搜索
const deptFilterNode = (value: string, data: any) => {
  if (!value) return true
  return data.deptName.includes(value)
}

// 楼盘树模糊搜索
watch(
  () => buildingFilterText.value,
  (val) => {
    buildingTreeRef.value!.filter(val)
  }
)

// 楼盘树模糊搜索
const buildingFilterNode = (value: string, data: any) => {
  if (!value) return true
  return data.name.includes(value)
}

const init = async () => {
  // 获取部门树
  await requestDeptTree()
  // 获取楼盘树
  await requestBuildingTree()
  initCheckedTree()
}

init()
</script>

<template>
  <div class="seven-style-content">
    <el-collapse v-model="collapseActive" accordion>
      <el-collapse-item name="1" disabled>
        <template #title>
          <el-checkbox v-model="styleState.all" label="所有" @change="handleChangeAll" />
        </template>
      </el-collapse-item>
      <el-collapse-item name="2" disabled>
        <template #title>
          <el-checkbox v-model="styleState.oneself" label="本人数据" @change="handleChangeOneself" />
        </template>
      </el-collapse-item>
      <el-collapse-item name="3" disabled>
        <template #title>
          <el-checkbox v-model="styleState.selfStore" label="本部门数据" @change="handleSelfStoreChecked" />
          <div v-if="styleState.selfStore">
            <el-select
              v-model="styleState.selfStoreSelected"
              placeholder="请选择"
              class="select-padding"
              @change="handleSelfStoreSelectedChange"
            >
              <el-option label="仅本部门" value="our_store" />
              <el-option label="本部门及一下" value="our_store_follow" />
            </el-select>
          </div>
        </template>
      </el-collapse-item>
      <el-collapse-item name="4" label="其它部门数据">
        <template #title>
          <div @click.stop.prevent>
            <el-checkbox v-model="styleState.customDept" label="其它部门数据" @click="handleClickDeptCheckbox" />
          </div>
        </template>
        <el-input v-model="deptFilterText" placeholder="部门名称模糊搜索" />
        <el-tree-v2
          v-if="styleState.customDept"
          ref="deptTreeRef"
          :data="styleState.deptTree"
          :props="deptTreeProps"
          show-checkbox
          :expand-on-click-node="false"
          :height="300"
          :filter-method="deptFilterNode"
          :default-checked-keys="styleState.defaultCustomDept"
          @check-change="handleDeptTreeChecked"
        >
          <template #default="{ node }">
            <div class="custom-tree-node">
              <div class="tree-name">{{ node.label }}</div>
            </div>
          </template>
        </el-tree-v2>
      </el-collapse-item>
      <el-collapse-item name="6" label="其它楼盘">
        <template #title>
          <div @click.stop.prevent>
            <el-checkbox v-model="styleState.customNewHouse" label="其它楼盘" @click="handleClickBuildingCheckbox" />
          </div>
        </template>
        <el-input v-model="buildingFilterText" placeholder="楼盘名称" />
        <el-tree-v2
          v-if="styleState.customNewHouse"
          ref="buildingTreeRef"
          :data="styleState.buildingTree"
          :props="buildingTreeProps"
          show-checkbox
          :expand-on-click-node="false"
          :height="300"
          :filter-method="buildingFilterNode"
          :default-checked-keys="styleState.defaultBuildingChecked"
          @check-change="handleBuildingTreeChecked"
        >
          <template #default="{ node }">
            <div class="custom-tree-node">
              <div class="tree-name">{{ node.label }}</div>
            </div>
          </template>
        </el-tree-v2>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<style lang="scss" scoped>
.seven-style-content {
  .select-padding {
    padding-left: 24px;
  }
}
</style>
