<!--
 * @Description: 新增收料单-选择监理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-26 09:35:34
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-27 21:50:09
-->
<template>
  <el-dialog title="提交" :model-value="visible" :before-close="onCancel" width="450px">
    <div v-loading="loading">
      <el-form ref="formRef" :model="form" label-width="100px">
        <el-form-item
          label="审核人"
          prop="examineId"
          :rules="[{ required: true, message: '请选择审核人', trigger: 'change' }]"
        >
          <el-select v-model="form.examineId" placeholder="请选择审核人" filterable>
            <el-option v-for="item in managerList" :key="item.userId" :label="item.userName" :value="item.userId" />
          </el-select>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import * as api from '@/api/renovation'
import { successMessage } from '@/utils/message'
import { isLoading as loading } from '@/utils/http'
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  dealType: {
    type: Number,
    required: true,
  },
  dealCode: {
    type: String,
    required: true,
  },
  otherCode: {
    type: String,
    required: true,
  },
  managerList: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref()

const data = reactive({
  visible: true,
  form: {
    type: props.dealType,
    dealCode: props.dealCode,
    otherCode: props.otherCode, // 单据编号
    examineStatus: 1, // 1:审核通过
    examineId: '',
    examineName: '',
  },
  clerkCheckList: [],
})
const { visible, form, clerkCheckList } = toRefs(data)
watch(
  () => data.form.examineId,
  (val) => {
    if (val) {
      const findObj: any = props.managerList.find((v: any) => v.userId === val)
      data.form.examineName = findObj.userName
    }
  }
)

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const res = await api.lightReceiptChangeSystemStatus(data.form)
      if (res.code === 200) {
        successMessage('操作成功!')
        emit('determine')
      }
    }
  })
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped></style>
