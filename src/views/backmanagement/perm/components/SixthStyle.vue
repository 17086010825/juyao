<!--
 * @Description: 数据权限：新房-仅楼盘
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-31 15:22:34
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-31 16:17:19
-->
<script setup lang="ts">
import useSixthStyle from '@/views/backmanagement/perm/hook/useSixthStyle'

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

const buildingTreeProps = {
  value: 'code',
  label: 'name',
  children: 'children',
}

const {
  styleState,
  initCheckedTree,
  requestBuildingTree,
  handleChangeAll,
  handleClickBuildingCheckbox,
  handleBuildingTreeChecked,
} = useSixthStyle(props, buildingTreeRef, emits)

// 存在勾选其它楼盘时，自动展开楼盘树
watch(
  () => styleState.customNewHouse,
  (nVal) => {
    collapseActive.value = nVal ? '4' : ''
  }
)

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
  // 获取楼盘树
  await requestBuildingTree()
  initCheckedTree()
}

init()
</script>

<template>
  <div class="sixth-style-content">
    <el-collapse v-model="collapseActive" accordion>
      <el-collapse-item name="1" disabled>
        <template #title>
          <el-checkbox v-model="styleState.all" label="所有" @change="handleChangeAll" />
        </template>
      </el-collapse-item>
      <el-collapse-item name="4" label="其它楼盘">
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
.sixth-style-content {
  .select-padding {
    padding-left: 24px;
  }
}
</style>
