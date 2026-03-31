<!--
 * @Description: 数据权限：二手房源-状态分页
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-31 11:16:17
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-31 15:13:48
-->
<script setup lang="ts">
import useFifthStyle from '@/views/backmanagement/perm/hook/useFifthStyle'

const emits = defineEmits(['change'])
const props = defineProps({
  // 当前选择的节点数据
  activeNode: {
    type: Object,
    required: true,
  },
})
const collapseActive = ref('')
const deptTreeRef = ref(null)
const areaTreeRef = ref(null)
const deptFilterText = ref('')
const areaFilterText = ref('')

const deptTreeProps = {
  value: 'id',
  label: 'deptName',
  children: 'children',
}

const areaTreeProps = {
  value: 'code',
  label: 'name',
  children: 'children',
}

const {
  styleState,
  initCheckedTree,
  requestAreaTree,
  requestDeptTree,
  handleChangeAll,
  handleChangeOneself,
  handleSelfStoreChecked,
  handleAreaOtherClick,
  handleTabClick,
  handleDeptOtherClick,
  checkedOurStoreArea,
  handleAreaTreeChecked,
  handleDeptTreeChecked,
  handleSelfStoreSelectedChange,
} = useFifthStyle(props, areaTreeRef, deptTreeRef, emits)

// 存在勾选其它部门时，自动展开部门树
watch(
  () => styleState.customDept,
  (nVal) => {
    collapseActive.value = nVal ? '4' : ''
  }
)

// 存在勾选其它商圈时，自动展开商圈树
watch(
  () => styleState.customStoreArea,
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

// 商圈树模糊搜索
watch(
  () => areaFilterText.value,
  (val) => {
    areaTreeRef.value!.filter(val)
  }
)

// 商树模糊搜索
const areaFilterNode = (value: string, data: any) => {
  if (!value) return true
  return data.name.includes(value)
}

const init = async () => {
  // 获取部门树
  await requestDeptTree()
  // 获取商圈树
  await requestAreaTree()
  initCheckedTree()
}

init()
</script>

<template>
  <div class="fourth-style-content">
    <el-tabs v-model="styleState.activeTab" @tab-click="handleTabClick">
      <el-tab-pane label="公盘" name="1" />
      <el-tab-pane label="私盘" name="2" />
      <el-tab-pane label="我售" name="3" />
      <el-tab-pane label="他售/暂缓/撤单" name="4" />
    </el-tabs>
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
            <el-checkbox v-model="styleState.customDept" label="其它部门数据" @click="handleDeptOtherClick" />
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
      <el-collapse-item name="5" disabled>
        <template #title>
          <el-checkbox v-model="styleState.ourStoreArea" label="本部门主营商圈" @change="checkedOurStoreArea" />
        </template>
      </el-collapse-item>
      <el-collapse-item name="6" label="其它商圈">
        <template #title>
          <div @click.stop.prevent>
            <el-checkbox v-model="styleState.customStoreArea" label="其它商圈" @click="handleAreaOtherClick" />
          </div>
        </template>
        <el-input v-model="areaFilterText" placeholder="商圈名称模糊搜索" />
        <el-tree-v2
          v-if="styleState.customStoreArea"
          ref="areaTreeRef"
          :data="styleState.areaTree"
          :props="areaTreeProps"
          show-checkbox
          :expand-on-click-node="false"
          :height="300"
          :filter-method="areaFilterNode"
          :default-checked-keys="styleState.defaultAreaChecked"
          @check-change="handleAreaTreeChecked"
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
.fourth-style-content {
  .select-padding {
    padding-left: 24px;
  }
}
</style>
