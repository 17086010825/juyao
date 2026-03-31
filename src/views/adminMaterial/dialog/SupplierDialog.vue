<!--
 * @Description: 供应商 新增&修改
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-07 16:28:21
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-22 15:54:17
-->
<template>
  <div>
    <el-dialog v-model="visible" :title="title" :before-close="onCancel" width="700px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px" inline>
        <el-form-item prop="name" label="供应商名称">
          <el-input v-model="form.name" placeholder="请输入" />
        </el-form-item>
        <el-form-item prop="code" label="供应商编码">
          <el-input v-model.trim="form.code" placeholder="请输入" :disabled="type === 'edit'" type="number" />
        </el-form-item>
        <el-form-item prop="contactWay" label="联系方式">
          <el-input v-model.trim="form.contactWay" placeholder="请输入" />
        </el-form-item>
        <el-form-item prop="card" label="银行卡号">
          <!-- v-interage -->
          <el-input v-model.trim="form.card" placeholder="请输入" />
        </el-form-item>
        <el-form-item label="所属银行" prop="bank">
          <el-select v-model="form.bank" class="select-width">
            <el-option v-for="item in bankList" :key="item.code" :value="item.id" :label="item.bankName" />
          </el-select>
        </el-form-item>
        <el-form-item prop="remark" label="备注信息">
          <el-input v-model="form.remark" placeholder="请输入" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { isLoading as loading } from '@/utils/http'
import { computed, reactive, ref, toRefs } from 'vue'
import * as api from '@/api/renovation'

const props = defineProps({
  // add | edit
  type: {
    type: String,
    required: true,
  },
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emits = defineEmits(['cancel', 'determine'])
const state = reactive({
  visible: true,
  form: {
    id: '',
    name: '',
    code: '',
    contactWay: '',
    card: '',
    bank: '',
    remark: '',
  },
  rules: {
    name: { required: true, message: '请输入供应商名称', trigger: 'blur' },
    code: { required: true, message: '请输入供应商编码', trigger: 'blur' },
    contactWay: [
      { required: true, message: '请输入联系方式', trigger: 'blur' },
      {
        validator: (rule, value, callback) => {
          const myreg = /^[1][3,4,5,7,8,9,6][0-9]{9}$/
          const reg = /^((0\d{2,3})-)(\d{7,8})$/ // 验证电话号码
          if (!myreg.test(value) && !reg.test(value)) {
            callback(new Error('请输入正确的电话号'))
          } else {
            callback()
          }
        },
        trigger: 'change',
      },
    ],
    card: [
      { required: true, message: '请输入银行卡号', trigger: 'blur' },
      {
        validator: (rule, value, callback) => {
          if (value.length < 10) {
            callback(new Error('银行卡格式不正确'))
          } else {
            callback()
          }
        },
        trigger: 'change',
      },
    ],
    bank: { required: true, message: '请选择所属银行', trigger: 'blur' },
    remark: { required: true, message: '请输入备注信息', trigger: 'blur' },
  } as any,
  bankList: [],
})
const { visible, form, rules, bankList } = toRefs(state)
const formRef = ref()
const title = computed(() => (props.type === 'edit' ? '编辑供应商' : '新增供应商'))

function initSelectEnum() {
  // api.supplierBankEnum().then((res: any) => {
  //   if (res.code === 200) state.bankList = res.data
  // })
}

function initForm() {
  Object.assign(state.form, props.data)
}
function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const fetchFun = props.type === 'add' ? api.addMaterialSupplier : api.updateMaterialSupplier
      const res: any = await fetchFun(state.form)
      if (res.code === 200) {
        emits('determine')
      }
    }
  })
}
function onCancel() {
  state.visible = false
  emits('cancel')
}

initSelectEnum()
if (props.type === 'edit') initForm()
</script>

<style lang="scss" scoped>
.select-width {
  max-width: 200px;
}
</style>
