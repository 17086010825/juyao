<!--
 * @Description: 表单配置项
 * @Version: 1.0
 * @Author: bowen
 * @Date: 2023-01-18 10:53:41
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 15:01:46
-->
<script setup lang="ts">
import TableVue from './components/Table.vue'
import SetModalVue from '@/views/backmanagement/config/formConfig/components/SetModal/SetModal.vue'
import { formConfigInitData } from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'
import { useFormConfigStore } from './store/useFormConfigStore'

const { enumMap, initEnum } = useEnum()

// 新房列表store
const formConfigStore = useFormConfigStore()

const setModal = reactive({
  visible: false,
  title: '表单配置',
  data: {},
})

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  formConfigStore.getList()
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  formConfigStore.listParamsReset()
  formConfigStore.getList()
}

/**
 * @description: 初始化(上线删除)
 * @return {*}
 */
const onInit = () => {
  formConfigInitData()
}

/**
 * @description:当前页发生变化
 * @param {*} current
 * @return {*}
 */
const handleCurrentChange = (current) => {
  formConfigStore.listParams.current = current
  formConfigStore.getList()
}

/**
 * @description: 当前页数量发生变化
 * @param {*} size
 * @return {*}
 */
const handleSizeChange = (size) => {
  formConfigStore.listParams.size = size
  formConfigStore.getList()
}

const handleConfiguration = (row) => {
  setModal.data = row
  setModal.title = `表单配置-${row.formName}`
  setModal.visible = true
}

onMounted(() => {
  formConfigStore.getList()
  initEnum()
})
</script>

<template>
  <div>
    <TableBox
      :loading="formConfigStore.listLoadingStatus"
      :current="formConfigStore.listParams.current"
      :size="formConfigStore.listParams.size"
      :total="formConfigStore.listTotal"
      :show-setting="false"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-name="初始化"
          add-perm-name="unlimited"
          @search="onSearch"
          @reset="onReset"
          @add="onInit"
        >
          <template #show>
            <QueryItem label="模块">
              <el-select v-model="formConfigStore.listParams.module">
                <el-option
                  v-for="item in enumMap['BusinessModuleEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="表单名称">
              <el-input
                v-model="formConfigStore.listParams.formName"
                placeholder="请输入表单名称"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :data="formConfigStore.list"
          :max-height="maxHeight"
          @handle-configuration="handleConfiguration"
        />
      </template>
    </TableBox>
    <SetModalVue
      :visible="setModal.visible"
      :title="setModal.title"
      :data="setModal.data"
      @close="setModal.visible = false"
      @after-modal-submit="
        () => {
          setModal.visible = false
          formConfigStore.getList()
        }
      "
    />
  </div>
</template>

<style lang="scss" scoped></style>
