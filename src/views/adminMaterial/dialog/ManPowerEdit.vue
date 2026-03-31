<!--
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-07 08:11:20
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-07 09:19:24
-->
<template>
  <div>
    <el-dialog v-model="data.visible" title="操作" :before-close="onClose" width="500px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="发生金额" prop="happenAmount">
          <el-input v-model="form.happenAmount" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" placeholder="请输入" clearable />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="onClose">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, toRefs } from 'vue'
import { isLoading as loading } from '@/utils/http'
import {
  decorationManpowerBeginningById,
  decorationManpowerExpenditureById,
  decorationManpowerSurrenderById,
} from '@/api/renovation'
const emits = defineEmits(['cancel', 'determine'])
const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const state = reactive({
  form: {
    remark: '',
    happenAmount: '' as any,
    surplusAmount: '' as any,
  },
  rules: {
    happenAmount: {
      trigger: 'blur',
      message: '请输入发生金额',
      required: true,
    },
    remark: {
      trigger: 'blur',
      validator: (rule, value, next) => {
        if (props.data.type === 4 && !value && value !== 0) {
          next(new Error('请输入备注'))
        } else {
          next()
        }
      },
    },
  },
})
const [{ form, rules }, { data }] = [toRefs(state), toRefs(props)]
const formRef = ref()
function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const [row, type] = [props.data.details || {}, props.data.type]
      const params = {
        ...state.form,
        manpowerId: row.id,
        type,
      }
      let request
      // 1-期初；2-现金缴纳；3-工程人工费扣除；4-支出
      if (type === 1) {
        params.surplusAmount = row.bondAlready - -state.form.happenAmount
        request = decorationManpowerBeginningById
      }
      if (type === 2) {
        params.surplusAmount = row.bondAlready - -state.form.happenAmount
        request = decorationManpowerSurrenderById
      }
      if (type === 4) {
        request = decorationManpowerExpenditureById
        params.surplusAmount = row.bondAlready - state.form.happenAmount
      }
      const res = await request(params)
      if (res.code === 200) {
        emits('determine')
      }
    }
  })
}
function onClose() {
  emits('cancel')
}
</script>
<style lang="scss" scoped></style>
