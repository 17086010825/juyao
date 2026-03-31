<!--
 * @Description: 写跟进
 * @Date: 2023-01-10 13:47:54
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-09 19:38:28
 * @FilePath: \juyao-platform\src\views\house\second\detail\dialog\OperateBarDialog\FollowUp.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import useEnum from '@/hook/useEnum'
import { saveFollow } from '@/api/house/second/operate'
const { initEnum, enumMap } = useEnum()
const props = defineProps({
  id: String, //房源id
  code: String, //房源codeDeal
})
const emit = defineEmits(['onCancel', 'refresh'])
const state = reactive({
  visible: true,
  form: {
    followWay: '',
    followResult: '',
    describeDetails: '',
    codeDeal: props.code,
    secondId: props.id,
  },
})
const form = ref()

const onSubmit = (form) => {
  form.validate((valid) => {
    if (valid) {
      saveFollow(state.form).then((res) => {
        ElMessage.success('操作成功')
        emit('refresh')
        emit('onCancel')
      })
    }
  })
}
const onCancel = () => {
  emit('onCancel')
}
initEnum()
</script>
<template>
  <el-dialog v-model="state.visible" width="600px" title="写跟进" :before-close="onCancel">
    <div>
      <el-form ref="form" :model="state.form" label-width="100px" class="form-container">
        <el-form-item
          label="跟进方式"
          prop="followWay"
          :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
        >
          <el-radio-group v-model="state.form.followWay">
            <el-radio v-for="item in enumMap['follow_type']" :key="item.code" :label="item.code">{{
              item.label
            }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          label="跟进结果"
          prop="followResult"
          :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
        >
          <el-radio-group v-model="state.form.followResult">
            <el-radio v-for="item in enumMap['follow_result']" :key="item.code" :label="item.code">{{
              item.label
            }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          label="详情描述"
          prop="describeDetails"
          :rules="[{ required: true, message: '请填写', trigger: 'blur' }]"
        >
          <el-input v-model="state.form.describeDetails" type="textarea" rows="6" placeholder clearable />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" @click="onSubmit(form)">保存</el-button>
    </template>
  </el-dialog>
</template>
