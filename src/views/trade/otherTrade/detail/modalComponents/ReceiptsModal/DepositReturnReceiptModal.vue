<!--
 * @Author: bowen
 * @Date: 2023-02-07 18:17:00
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-07 19:35:43
 * @Description: 定金返还单
-->
<script setup lang="ts">
import FileUploadVue from '@/components/ReUpload/FileUpload.vue'
defineProps({
  visible: Boolean,
  type: String,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const rules = { a: [{ required: true, message: '请填写定金收款金额', trigger: 'blur' }] }
const form = reactive({
  a: '',
  b: '',
  c: '',
  d: '',
  e: '',
  list: [],
})

const data = [
  {
    code: 'ES-KY9-29200200',
    a: '78943',
    b: '78943',
    c: '0',
    d: '',
  },
  {
    code: 'ES-KY9-29200200',
    a: '78943',
    b: '78943',
    c: '0',
    d: '',
  },
  {
    code: 'ES-KY9-29200200',
    a: '78943',
    b: '78943',
    c: '0',
    d: '',
  },
]

const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      console.log(form)
    }
  })
}
</script>

<template>
  <el-dialog :model-value="visible" title="定金返还单" width="1200px" @close="emits('close')">
    <el-table :data="data">
      <el-table-column prop="code" label="定金保管单号" />
      <el-table-column prop="a" label="定金总计(元)" />
      <el-table-column prop="b" label="已返定金(元)" />
      <el-table-column prop="c" label="待返定金(元)" />
      <el-table-column prop="d" label="返还金额(元)">
        <template #default="{ row }">
          <el-input v-model="row.d" v-number="2" placeholder="请填写金额">
            <template #append> 元</template>
          </el-input>
        </template>
      </el-table-column>
    </el-table>
    <el-divider content-position="center">银行信息</el-divider>
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item prop="a" label="返还方">
        <el-radio-group v-model="form.a">
          <el-radio label="1">甲方</el-radio>
          <el-radio label="2">乙方</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item
        prop="c"
        label="收款人姓名"
        :rules="[
          { required: true, message: '请填写收款人姓名', trigger: 'blur' },
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input v-model="form.c" placeholder="请填写收款人姓名" max-length="50" />
      </el-form-item>
      <el-form-item
        prop="b"
        label="收款银行"
        :rules="[{ required: true, message: '请选择收款银行', trigger: 'change' }]"
      >
        <el-select v-model="form.b" placeholder="请选择收款银行">
          <el-option label="wechat" :value="1" />
        </el-select>
      </el-form-item>
      <el-form-item
        prop="d"
        label="银行卡号"
        :rules="[
          { required: true, message: '请填写银行卡号', trigger: 'blur' },
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input v-model="form.d" placeholder="请填写银行卡号"
      /></el-form-item>
      <el-form-item prop="e" label="备注" :rules="[{ min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' }]">
        <el-input v-model="form.e" type="textarea" placeholder="请填写备注" maxlength="50" show-word-limit />
      </el-form-item>
      <el-form-item prop="f" label="证明材料">
        <FileUploadVue
          file-type="second_deal"
          :file-list="form.list"
          accept=".png, .jpg, .jpeg, image/gif"
          :limit="20"
          tip="不超过20M,格式:jpg,png,jpeg,gif"
        />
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
