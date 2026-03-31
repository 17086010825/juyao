<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-20 09:30:16
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-11 08:53:34
 * @FilePath: \juyao-platform\src\views\port\charge\dialog\ChargDialog.vue
 * @Description: 收费管理-收费dialog
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { useDialog } from '../hooks'
import { portCharge } from '@/api/port'
const props = defineProps({
  visible: Boolean, // 控制弹窗的显示隐藏
  id: {
    type: [Number, String],
    default: '',
  },
  version: Number,
  dialogTitle: {
    type: String,
    default: '付款',
  },
  labelText: {
    type: String,
    default: '付款账户',
  },
})
const emit = defineEmits(['cancel', 'getList'])
const { state, getBankList } = useDialog()
getBankList()
// 关闭弹窗
const cancel = () => {
  emit('cancel')
}
// 提交
const submit = (formRul) => {
  formRul.validate((valid) => {
    if (valid) {
      const cardCode = state.form.cardCode
      const bankItem = state.bankList.find((item) => item.cardCode === cardCode)
      state.loading = true
      portCharge(props.id, props.version, {
        bankInfo: bankItem.bankInfo,
        cardCode: bankItem.cardCode,
      })
        .then((res) => {
          if (res.code === 200) {
            ElMessage.success('收费成功！')
            state.loading = false
            emit('cancel')
            emit('getList')
          }
        })
        .catch()
    }
  })
}

const visible = ref(true)
const formRul = ref()
</script>
<template>
  <el-dialog v-model="visible" :title="dialogTitle" width="300px" :before-close="cancel">
    <el-form ref="formRul" :model="state.form" :rules="state.rules" label-width="80px">
      <el-form-item :label="labelText" prop="cardCode">
        <el-select v-model="state.form.cardCode" filterable :loading="state.selectLoading">
          <el-option
            v-for="(item, index) in state.bankList"
            :key="index"
            :value="item.cardCode"
            :label="item.bankMsg"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="cancel">取 消</el-button>
      <el-button type="primary" :loading="state.loading" @click="submit(formRul)">确 定</el-button>
    </template>
  </el-dialog>
</template>
