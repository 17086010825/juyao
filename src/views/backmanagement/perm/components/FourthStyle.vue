<!--
 * @Description: 数据权限：二手房源-状态分页无人员
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-30 18:20:37
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-30 20:14:58
-->
<script setup lang="ts">
import useFourthStyle from '@/views/backmanagement/perm/hook/useFourthStyle'

const props = defineProps({
  // 当前选择的节点数据
  activeNode: {
    type: Object,
    required: true,
  },
})
const areaTreeRef = ref(null)
const collapseActive = ref('')
const filterText = ref('')
const emits = defineEmits(['change'])
const deptTreeProps = {
  value: 'code',
  label: 'name',
  children: 'children',
}
const {
  styleState,
  initCheckedTree,
  requestAreaTree,
  handleChangeAll,
  handleSelfStoreChecked,
  handleOtherClick,
  handleTabClick,
  handleCheckedAreaTree,
} = useFourthStyle(props, areaTreeRef, emits)

// 存在勾选的其它商圈时，自动展开商圈树
watch(
  () => styleState.customStoreArea,
  (nVal) => {
    collapseActive.value = nVal ? '4' : ''
  }
)

// 商圈树模糊搜索
watch(
  () => filterText.value,
  (val) => {
    areaTreeRef.value!.filter(val)
  }
)

// 商圈树模糊搜索
const filterNode = (value: string, data: any) => {
  if (!value) return true
  return data.name.includes(value)
}

const init = async () => {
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
      <el-collapse-item name="3" disabled>
        <template #title>
          <el-checkbox v-model="styleState.ourStoreArea" label="本部门主营商圈" @change="handleSelfStoreChecked" />
        </template>
      </el-collapse-item>
      <el-collapse-item name="4" label="其它商圈">
        <template #title>
          <div @click.stop.prevent>
            <el-checkbox v-model="styleState.customStoreArea" label="其它商圈" @click="handleOtherClick" />
          </div>
        </template>
        <el-input v-model="filterText" placeholder="商圈名称模糊搜索" />
        <el-tree-v2
          v-if="styleState.customStoreArea"
          ref="areaTreeRef"
          :data="styleState.areaTree"
          :props="deptTreeProps"
          show-checkbox
          :expand-on-click-node="false"
          :height="300"
          :default-checked-keys="styleState.defaultAreaChecked"
          :filter-method="filterNode"
          @check-change="handleCheckedAreaTree"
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
