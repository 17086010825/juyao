<!--
 * @Description: 编辑跟进记录跟进人
 * @Date: 2023-01-18 08:41:33
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-07 20:00:24
 * @FilePath: \juyao-platform\src\views\house\second\detail\dialog\FollowDialog.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { editFollowUp } from '@/api/house/second/detail'
import useEnum from '@/hook/useEnum'
const props = defineProps({
  id: String,
  followId: String,
})
const emit = defineEmits(['onCancel', 'refresh'])
const { enumMap, initEnum } = useEnum()
const state = reactive({
  visible: true,
  form: {
    followWay: '',
    followResult: '',
    secondId: props.id,
  },
})
const form = ref()

const onSubmit = (form) => {
  form.validate((valid) => {
    if (valid) {
      console.log('提交')
      editFollowUp(props.followId, state.form).then((res) => {
        ElMessage.success('提交成功')
        emit('refresh')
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
  <el-dialog v-model="state.visible" width="600px" title="编辑跟进" :before-close="onCancel">
    <div>
      <el-form ref="form" :model="state.form" label-width="100px" class="form-container">
        <el-form-item
          label="跟进方式"
          prop="followWay"
          :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
        >
          <el-select v-model="state.form.followWay" placeholder="请选择跟进方式">
            <el-option v-for="item in enumMap['follow_type']" :key="item.code" :label="item.label" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item
          label="跟进结果"
          prop="followResult"
          :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
        >
          <el-select v-model="state.form.followResult" placeholder="请选择跟进方式">
            <el-option
              v-for="item in enumMap['follow_result']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" @click="onSubmit(form)">保存</el-button>
    </template>
  </el-dialog>
</template>
