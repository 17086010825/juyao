<!--
 * @Path src\views\backstage\systemManagement\config\components\Config.vue
 * @Description 选项配置-客户来源
 * @verson: 1.0
 * @Author: wudongyu
 * @LastDate: 2022-12-07  16:05
 * @LastEditors: dongyu.wu
 * @Date:  2022-12-07  16:05
-->
<template>
  <div class="flex gap-10px">
    <el-input v-model="remark" placeholder="编辑备注" />
    <el-button @click="saveRemark">保存备注</el-button>
    <el-button type="primary" @click="openDialog('add'), (isAdd = true)">新增选项</el-button>
  </div>
  <el-table :data="list">
    <el-table-column label="排序" prop="ord" />
    <el-table-column label="字典码" prop="code" />
    <el-table-column label="选项" prop="name" />
    <el-table-column label="特殊标记" prop="flagSpecial">
      <template #default="{ row }">
        {{ enumMap['SpecialEnum'].find((e) => e.code === row.flagSpecial)?.label }}
      </template>
    </el-table-column>
    <el-table-column label="状态" prop="status">
      <template #default="{ row }">
        <dot-status :status="row.status" :options="{ 0: 'fail', 1: 'complete' }">{{
          row.status ? '启用' : '禁用'
        }}</dot-status>
      </template>
    </el-table-column>
    <el-table-column label="操作" prop="" width="180px" fixed="right">
      <template #default="{ row }">
        <el-link class="ml-6px" type="primary" @click="onEdit(row)">编辑</el-link>
        <el-link v-if="row.status === 0" class="ml-6px" type="primary" @click="onEnAble(row)">启用</el-link>
        <el-link v-else class="ml-6px" type="primary" @click="onDisAble(row)">禁用</el-link>
        <el-link class="ml-6px" type="primary" @click="onDel(row)">删除</el-link>
      </template>
    </el-table-column>
  </el-table>

  <EditDialogBox
    v-if="dialog['add']"
    :width="400"
    title="编辑选项"
    :visible="dialog['add']"
    @close="onAddClose"
    @confirm="addSubmit"
  >
    <el-form :model="formData" label-width="100px">
      <!--      <el-form-item label="排序">-->
      <!--        <el-input :model-value="formData.ord" />-->
      <!--      </el-form-item>-->
      <el-form-item label="选项名">
        <el-input v-model="formData.name" />
      </el-form-item>
      <el-form-item label="字典码">
        <el-input v-model="formData.code" />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="formData.status" class="w-100">
          <el-option label="启用" :value="1" />
          <el-option label="禁用" :value="0" />
        </el-select>
      </el-form-item>
      <el-form-item label="特殊标记">
        <el-select v-model="formData.flagSpecial" style="width: 100%">
          <el-option v-for="item in enumMap['SpecialEnum']" :key="item.code" :value="item.code" :label="item.label" />
        </el-select>
      </el-form-item>
    </el-form>
  </EditDialogBox>
</template>
<script lang="ts" setup>
import EditDialogBox from '@/components/EditDialogBox/index.vue'
import {
  systemOptionDetailDel,
  systemOptionDetailDisEnable,
  systemOptionDetailEnable,
  systemOptionDetailGet,
  systemOptionDetailList,
  systemOptionDetailSave,
  systemOptionDetailSaveRemark,
  systemOptionDetailUpdate,
} from '@/api/backstage'
import useDialog from '@/hook/useDialog'
import { successMessage } from '@/utils/message'
import useEnum from '@/hook/useEnum'
const { dialog, openDialog, closeDialog } = useDialog()
const emits = defineEmits(['refresh'])
// import EditDialogBox from ''
const props = defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const list = ref([])
const formData = reactive({
  name: '',
  flagSpecial: '',
  status: 1,
  code: '',
  ord: 0,
})
const isAdd = ref(false)
const remark = ref(props.row.remarks)
const { enumMap, initEnum } = useEnum()

const getList = async () => {
  const res = await systemOptionDetailList(props.row)
  list.value = res.data
}

const onSearch = () => {
  getList()
}

const onAddClose = () => {
  closeDialog('add')
  formData.name = ''
  formData.flagSpecial = ''
  formData.status = 1
  formData.code = ''
  formData.ord = 0
}

const addSubmit = async () => {
  isAdd.value
    ? await systemOptionDetailSave({ ...formData, version: 0, optionId: props.row.id, ord: list.value.length })
    : await systemOptionDetailUpdate({ ...formData, optionId: props.row.id })
  onSearch()
  onAddClose()
  successMessage('操作成功')
}
const onEdit = async (row) => {
  isAdd.value = false
  openDialog('add', row)
  let res = await systemOptionDetailGet(row)
  res = res.data
  Object.assign(formData, res)
  // formData.name = res.name
  // formData.flagSpecial = res.flagSpecial
  // formData.status = res.status
  // formData.code = res.code
  // formData.ord = res.ord
}
const onDel = async (row) => {
  await systemOptionDetailDel(row)
  onSearch()
  successMessage('删除成功')
}
const onDisAble = async (row) => {
  await systemOptionDetailDisEnable(row)
  onSearch()
  successMessage('禁用成功')
}
const onEnAble = async (row) => {
  await systemOptionDetailEnable(row)
  onSearch()
  successMessage('启用成功')
}

const saveRemark = async () => {
  await systemOptionDetailSaveRemark({ version: props.row.version, id: props.row.id, remarks: remark.value })
  emits('refresh')
  onSearch()
  successMessage('保存成功')
}
onMounted(() => {
  onSearch()
  initEnum()
})
</script>

<style lang="scss" scoped></style>
