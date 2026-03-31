<!--
 * @Author: bowen
 * @Date: 2023-02-07 18:17:00
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-07 19:09:57
 * @Description: 定金保管单
-->
<script setup lang="ts">
defineProps({
  visible: Boolean,
  type: String,
})
const emits = defineEmits(['close'])

const typeEnum = {
  add: {
    title: '新增定金保管单',
  },
  edit: {
    title: '编辑定金保管单',
  },
}

const modalFormRef = ref(null)
const submitLoading = ref(false)
const rules = { a: [{ required: true, message: '请填写定金收款金额', trigger: 'blur' }] }
const form = reactive({
  a: '',
  b: '',
  c: '',
  d: '',
  e: '',
})
const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      console.log(form)
    }
  })
}
</script>

<template>
  <el-dialog :model-value="visible" :title="typeEnum[type].title" @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item prop="a" label="定金收款">
        <el-input v-model="form.a" v-number="2" placeholder="请填写定金收款金额">
          <template #append>元</template>
        </el-input>
      </el-form-item>
      <el-form-item prop="b" label="结算方式" :rules="[{ required: true, message: '请选择结算方式', trigger: 'change' }]">
        <el-select v-model="form.b" placeholder="请选择结算方式">
          <el-option label="wechat" :value="1" />
        </el-select>
      </el-form-item>
      <el-form-item prop="c" label="交款人姓名" :rules="[{ min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' }]">
        <el-input v-model="form.c" placeholder="请填写交款人姓名" max-length="50" />
      </el-form-item>
      <el-form-item
        prop="d"
        label="流水号"
        :rules="[
          { required: true, message: '请填写流水号', trigger: 'blur' },
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input v-model="form.d" placeholder="请填写流水号"
      /></el-form-item>
      <el-form-item prop="e" label="备注" :rules="[{ min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' }]">
        <el-input v-model="form.e" type="textarea" placeholder="请填写备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
