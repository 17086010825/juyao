<!--
 * @Description: 部门选择主营商圈
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-21 16:28:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 11:26:00
-->
<script setup lang="ts">
import { useDepartmentStore } from '@/views/backmanagement/department/store/departmentStore'
import { getArea, putArea } from '@/api/backmanagement'
import { getRegionList } from '@/api/common'

const { closeDialog, businessState, business } = useDepartmentStore()
const props = defineProps({
  row: Object,
})
const dataEnum = ref([])
const selectArr = ref([])
async function onCreated() {
  const res: any = await getRegionList()
  dataEnum.value = res.data || []
  const area = await getArea(props.row?.id)
  selectArr.value = area.data?.map((e) => [e.regionCode, e.areaCode]) || []
}
async function submitForm() {
  const data = unref(selectArr).map((e) => {
    const region = unref(dataEnum).find((v) => v.code === e[0])
    return {
      regionCode: e[0],
      regionName: region?.name,
      areaCode: e[1],
      areaName: region?.children?.find((v) => v.code === e[1])?.name,
    }
  })

  await putArea(props.row.id, {
    areas: data,
    id: props.row.id,
  })
  onClose()
}
const handleChange = (arr: any) => {
  selectArr.value = arr.filter((e) => e[1])
}

function transform(e) {
  if (e[1]) {
    const firstData = unref(dataEnum).find((v) => v.code === e[0])
    const data = firstData.children.find((v) => v.code === e[1])
    return data
  } else {
    return {}
  }
}

function onClose() {
  closeDialog(businessState)
}
const title = computed(() => {
  return `【${businessState.row?.deptName}】的主营商圈`
})

onCreated()
</script>

<template>
  <el-dialog
    :model-value="true"
    draggable
    width="460px"
    :title="title"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :before-close="onClose"
  >
    <div class="title mb-10px">选择商圈:</div>
    <el-row>
      <el-cascader
        v-model="selectArr"
        collapse-tags-tooltip
        collapse-tags
        :options="dataEnum"
        :props="{
          expandTrigger: 'click',
          multiple: true,
          label: 'name',
          value: 'code',
        }"
        clearable
        filterable
        placeholder="请选择商圈"
        style="width: 100%"
        @change="handleChange"
      />
    </el-row>
    <div class="title mt-20px">已选商圈:</div>
    <el-row class="tag mt-10px">
      <el-tag
        v-for="(item, i) in selectArr"
        :key="item"
        closable
        type="info"
        @close="selectArr.splice(i, 1)"
      >
        {{ transform(item)?.name }}
      </el-tag>
    </el-row>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onClose">取消</el-button>
        <el-button type="primary" @click="submitForm">保存</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.deptName {
  display: flex;
  justify-content: flex-end;
  font-size: 16px;
  color: #000;
}
.title {
  font-weight: bold;
}
.tag {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
}
</style>
