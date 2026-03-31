<!--

 * @Author: bowen
 * @Date: 2023-04-16 09:10:34
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 11:08:36
 * @Description: file content
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import useDialog from '@/hook/useDialog'
import useEnum from '@/hook/useEnum'
import { objArrUnique } from '@/utils/utils'
import * as api from '@/api/auxiliaryModules/appBanner'
import * as newHouseApi from '@/api/house/newHouse/list'

const { dialog, openDialog, closeDialog } = useDialog()
const { enumMap, initEnum } = useEnum()
const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  row: {
    type: Object as PropType<any>,
    required: false,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'refresh'])

const submitLoading = ref(false)
const form = reactive({})

const submit = async () => {
  submitLoading.value = true
  if (form.link === 3) {
    form.houseId = houseList.value[0].id
  }
  console.log(form)
  if (props.row.type === 'edit') {
    await api.editBanner({ id: props.row.data.id, ...form })
    ElMessage.success({
      message: '编辑成功！',
    })
  } else {
    await api.createBanner(form)
    ElMessage.success({
      message: '新增成功！',
    })
  }
  submitLoading.value = false
  emits('close')
}

watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      initEnum()
      if (props.row.type === 'edit') {
        console.log(props.row.data)
        Object.assign(form, props.row.data)
      }
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="row.title"
    destroy-on-close
    @close="
      () => {
        emits('close')
        emits('refresh')
      }
    "
  >
    <el-form :model="form" label-width="120px" label-suffix=":">
      <el-form-item
        label="部门名称"
        prop="title"
        :rules="[
          {
            required: true,
            message: '请选择部门',
            trigger: 'change',
          },
        ]"
      >
        <el-input
          v-model="form.title"
          placeholder="请输入标题,不超过100个字符"
        />
      </el-form-item>
      <el-form-item label="后勤人员的工资" prop="wage2">
        <el-input
          v-model="form.wage2"
          v-number="6"
          placeholder="请输入后勤人员的工资"
          clearable
        />
      </el-form-item>
      <el-form-item label="办公用品费" prop="wage4">
        <el-input
          v-model="form.wage4"
          v-number="6"
          placeholder="请输入后勤人员的工资"
          clearable
        />
      </el-form-item>
      <el-form-item label="门店房租" prop="wage6">
        <el-input
          v-model="form.wage6"
          v-number="6"
          placeholder="请输入门店房租"
          clearable
        />
      </el-form-item>
      <el-form-item label="兑费" prop="wage7">
        <el-input
          v-model="form.wage7"
          v-number="6"
          placeholder="请输入兑费"
          clearable
        />
      </el-form-item>
      <el-form-item label="装修费" prop="wage8">
        <el-input
          v-model="form.wage8"
          v-number="6"
          placeholder="请输入装修费"
          clearable
        />
      </el-form-item>
      <el-form-item label="五险一金" prop="wage9">
        <el-input
          v-model="form.wage9"
          v-number="6"
          placeholder="请输入五险一金"
          clearable
        />
      </el-form-item>
      <el-form-item label="公司扣除" prop="wage1">
        <el-input
          v-model="form.wage1"
          v-number="6"
          placeholder="请输入公司扣除"
          clearable
          style="width: 215px"
        >
          <template slot="prepend">-</template>
        </el-input>
      </el-form-item>
      <el-form-item label="调店业绩提成" prop="wage11">
        <el-input
          v-model="form.wage11"
          v-number="6"
          placeholder="经纪人调店管理业绩提成"
          clearable
          style="width: 215px"
        >
          <template slot="prepend">-</template>
        </el-input>
      </el-form-item>
      <el-form-item label="PK扣款未交" prop="wage10">
        <el-input
          v-model="form.wage10"
          v-number="6"
          placeholder="本月份PK扣款经纪人未交扣店长"
          clearable
          style="width: 215px"
        >
          <template slot="prepend">-</template>
        </el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style scoped></style>
