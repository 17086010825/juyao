<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-22 13:16:00
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-11 09:37:01
 * @FilePath: \juyao-platform\src\views\rent\subleaseOrder\dialog\detail\AddRentContractImgDialog.vue
 * @Description: 租赁合同-详情-合同详情-追加合同图片
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { addToLeaseContractImg } from '@/api/shopRent'
const props = defineProps({
  // 合同id
  contractId: {
    type: Number,
    required: true,
  },
  // 合同编号
  contractCode: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['cancel', 'determine'])
const state = reactive({
  visible: true,
  submitLoading: false,
  form: {
    id: '',
    urls: [],
  },
})
const formRul = ref()
state.form.id = ref(props.contractId)
// 上传图片
const handleUpload = (e) => {
  state.form.urls = e
}

// 提交
const onSubmit = (formRul) => {
  formRul.validate(async (valid) => {
    if (valid) {
      const params = { id: state.form.id, urls: state.form.urls }
      const res = await addToLeaseContractImg(state.form.id, params)
      state.submitLoading = true
      if (res.code === 200) {
        state.submitLoading = false
        ElMessage.success('追加成功!')
        emit('determine')
        emit('cancel')
      }
    }
  })
}

// 关闭
const onCancel = () => {
  emit('cancel')
}

const valiIcon = (rule, value, callback) => {
  if (state.form.urls.length === 0) {
    callback(new Error('请上传分类图'))
  } else {
    callback()
  }
}
</script>
<template>
  <el-dialog v-model="state.visible" title="追加合同图片" :before-close="onCancel" width="540px">
    <el-form ref="formRul" :model="state.form" label-width="100px">
      <el-form-item label="合同编号">
        <span>{{ contractCode }}</span>
      </el-form-item>
      <div class="img-wrap">
        <el-form-item
          label="合同图片"
          prop="urls"
          :rules="[
            {
              required: true,
              message: '请上传合同图片',
              trigger: 'change',
              validator: valiIcon,
            },
          ]"
        >
          <ImageUpload file-type="store_leasing" :img-list="state.form.urls" @upload="handleUpload" />
        </el-form-item>
      </div>
    </el-form>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="state.submitLoading" @click="onSubmit(formRul)">确定</el-button>
    </template>
  </el-dialog>
</template>
