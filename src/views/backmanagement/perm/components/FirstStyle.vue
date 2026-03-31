<!--
 * @Description: 数据权限：常规样式
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-29 18:56:31
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-01 18:31:32
-->
<script setup lang="ts">
import useFirstStyle from '@/views/backmanagement/perm/hook/useFirstStyle'

const emits = defineEmits(['change'])
const props = defineProps({
  // 当前选择的节点
  activeNode: {
    type: Object,
    required: true,
  },
})
const collapseActive = ref('')
const deptTreeRef = ref(null)
const filterText = ref('')
const deptTreeProps = {
  value: 'id',
  label: 'deptName',
  children: 'children',
}
const {
  styleState,
  initCheckedTree,
  requestDeptTree,
  handleChangeAll,
  handleChangeOneself,
  handleSelfStoreChecked,
  handleSelfStoreSelectedChange,
  handleCustomDeptClick,
  handleDeptCheckChange,
} = useFirstStyle(props, deptTreeRef, emits)

// 存在勾选的其它部门时，自动展开部门树
watch(
  () => styleState.customDept,
  (nVal) => {
    collapseActive.value = nVal ? '4' : ''
  }
)

// 部门树模糊搜索
watch(
  () => filterText.value,
  (val) => {
    deptTreeRef.value!.filter(val)
  }
)

// 部门树模糊搜搜
const filterNode = (value: string, data: any) => {
  if (!value) return true
  return data.deptName.includes(value)
}

const init = async () => {
  // 获取部门树
  await requestDeptTree()
  initCheckedTree()
}

init()
</script>

<template>
  <div class="first-style-content">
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
            <el-checkbox v-model="styleState.customDept" label="其它部门数据" @click="handleCustomDeptClick" />
          </div>
        </template>
        <el-input v-model="filterText" placeholder="部门名称模糊搜索" />
        <el-tree-v2
          v-if="styleState.customDept"
          ref="deptTreeRef"
          :data="styleState.deptTree"
          :props="deptTreeProps"
          show-checkbox
          :expand-on-click-node="false"
          :height="300"
          :default-checked-keys="styleState.deptDefaultCheckedKeys"
          :filter-method="filterNode"
          @check-change="handleDeptCheckChange"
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
.first-style-content {
  .select-padding {
    padding-left: 24px;
  }
}
</style>
