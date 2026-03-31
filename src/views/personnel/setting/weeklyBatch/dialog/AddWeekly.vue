<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-12-08 09:39:42
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-12 09:01:51
 * @FilePath: \juyao-platform\src\views\personnel\setting\weeklyBatch\dialog\AddWeekly.vue
 * @Description: 周批次设置
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { wageBatchConfigsAdd } from '@/api/personnel'
import useInitEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useInitEnum()

const emit = defineEmits(['onCancel', 'getList'])

const form = ref(null)
const state = reactive({
  visible: true,
  form: {
    typeCode: '',
    batchDays: '',
    calcDays: '',
    issueDays: '',
    version: 0,
  },
})
const rules = reactive({
  typeCode: [{ required: true, message: '请选择周批次类型', trigger: 'change' }],
  batchDays: [{ required: true, message: '请输入周期天数', trigger: 'blur' }],
  calcDays: [{ required: true, message: '请输入核算天数', trigger: 'blur' }],
  issueDays: [{ required: true, message: '请选择核发天数', trigger: 'blur' }],
})

const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (form) => {
  form.validate((valid, fields) => {
    if (valid) {
      wageBatchConfigsAdd(state.form).then((res) => {
        ElMessage.success('新增成功')
        emit('onCancel')
        emit('getList')
      })
    }
  })
}
initEnum()
</script>
<template>
  <el-dialog v-model="state.visible" title="周批次设置" width="30%" :before-close="onCancel">
    <el-form ref="form" :model="state.form" :rules="rules" label-width="120px">
      <el-form-item label="周批次类型" prop="typeCode">
        <el-select v-model="state.form.typeCode" placeholder="请选择">
          <el-option
            v-for="item in enumMap['WageBatchTypeEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="周期天数" prop="batchDays">
        <el-input v-model="state.form.batchDays" v-number placeholder="请输入周期天数" />
      </el-form-item>
      <el-form-item label="核算天数" prop="calcDays">
        <el-input v-model="state.form.calcDays" v-number placeholder="请输入核算天数" />
      </el-form-item>
      <el-form-item label="核发天数" prop="issueDays">
        <el-input v-model="state.form.issueDays" v-number placeholder="请输入核发天数" />
      </el-form-item>
      <div class="text-box">
        <div class="text">即刻生成:</div>
        <div>以MAX(周期批次最大截止日期||当前日期)+1为起始日期,立即生成一个批次</div>
      </div>
      <div style="margin-top: 10px">
        <span class="text"> 期末生成:</span>
        周期批次截止日期生成下一周期批次
      </div>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit(form)"> 确定 </el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.text {
  font-weight: bold;
  width: 100px;
}
.text-box {
  display: flex;
}
</style>
