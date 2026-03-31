<!--
 * @Description: 数据权限：新房平台
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-31 19:24:06
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-31 20:20:34
-->
<script setup lang="ts">
import useNinthStyle from '@/views/backmanagement/perm/hook/useNinthStyle'

const emits = defineEmits(['change'])
const props = defineProps({
  // 当前选择的节点数据
  activeNode: {
    type: Object,
    required: true,
  },
})
const collapseActive = ref('')
const companyFilterText = ref('')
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
  requestCompanyList,
  requestBuildingTree,
  handleChangeAll,
  handleClickBuildingCheckbox,
  handleBuildingTreeChecked,
  handleClickCompanyCheckbox,
  handleCompanyChange,
} = useNinthStyle(props, buildingTreeRef, emits)

// 存在勾选商户时，自动展开商户列表
watch(
  () => styleState.customCompany,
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
  // 获取商户列表
  await requestCompanyList()
  // 获取楼盘树
  await requestBuildingTree()
  initCheckedTree()
}

init()
</script>

<template>
  <div class="ninth-style-content">
    <el-collapse v-model="collapseActive" accordion>
      <el-collapse-item name="1" disabled>
        <template #title>
          <el-checkbox v-model="styleState.all" label="所有" @change="handleChangeAll" />
        </template>
      </el-collapse-item>
      <el-collapse-item name="4" label="商户">
        <template #title>
          <div @click.stop.prevent>
            <el-checkbox v-model="styleState.customCompany" label="商户" @click="handleClickCompanyCheckbox" />
          </div>
        </template>
        <el-input v-model="companyFilterText" placeholder="商户名称模糊搜索" />
        <!-- <div class="checkbox-group-wrap"> -->
        <el-checkbox-group
          v-model="styleState.permCompanyCodes"
          class="checkbox-group-wrap"
          @change="handleCompanyChange"
        >
          <el-checkbox v-for="item in styleState.companyList" :key="item.companyCode" :label="item.companyCode">{{
            item.companyName
          }}</el-checkbox>
        </el-checkbox-group>
        <!-- </div> -->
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
.ninth-style-content {
  .select-padding {
    padding-left: 24px;
  }
  .checkbox-group-wrap {
    display: flex;
    flex-wrap: no-wrap;
    flex-direction: column;
    flex-wrap: nowrap;
    overflow-y: auto;
    max-height: 300px;
    :deep(.el-checkbox) {
      line-height: 32px;
      display: inline-block;
      padding-left: 10px;
    }
  }
}
</style>
