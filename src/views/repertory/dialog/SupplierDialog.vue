<!--
 * @Description: 供应商新增&&修改& 查看
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-10-06 14:59:30
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-11-07 09:55:00
-->
<template>
  <el-dialog v-model="visible" :title="title" width="780px" top="10vh" :before-close="onCancel">
    <el-form ref="formRef" :model="form" label-width="80px" :rules="rules">
      <el-row>
        <el-col :span="12">
          <el-form-item label="代码:" prop="supplierCode">
            <el-input v-model="form.supplierCode" class="w200" placeholder="请输入" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="名称:" prop="supplierName">
            <el-input v-model="form.supplierName" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="联系人:" prop="supplierUser">
            <el-input v-model="form.supplierUser" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="电话:" prop="supplierPhone">
            <el-input v-model="form.supplierPhone" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="开户行:" prop="supplierBank">
            <el-input v-model="form.supplierBank" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="账号:" prop="supplierAccount">
            <el-input v-model="form.supplierAccount" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="地址:">
        <el-input v-model="form.supplierAddress" class="w304" placeholder="请输入" :disabled="type === 'see'" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input
          v-model="form.remark"
          type="textarea"
          placeholder="请输入备注"
          class="w560"
          :disabled="type === 'see'"
          resize="none"
          rows="4"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div v-if="type !== 'see'" class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { fontSupplier, generateSupplierCode, putSupplier, saveSupplierList } from '@/api/product'
import { successMessage } from '@/utils/message'
import { isLoading as loading } from '@/utils/http'

const props = defineProps({
  type: {
    type: String,
    default: 'add',
  },
  data: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref()

const data = reactive({
  visible: true,
  form: {
    remark: '',
    supplierAccount: '',
    supplierAddress: '',
    supplierBank: '',
    supplierCode: '',
    supplierName: '',
    supplierPhone: '',
    supplierUser: '',
  },
  rules: {
    supplierCode: [{ required: true, message: '请输入代码', trigger: 'blur' }],
    supplierUser: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
    supplierPhone: [{ required: true, message: '请输入电话', trigger: 'blur' }],

    supplierName: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  },
})
const { visible, form, rules } = toRefs(data)
const title = computed(() => {
  const dict = {
    add: '新增',
    edit: '修改',
    see: '查看',
  }
  return dict[props.type]
})

function onCreated() {
  initialize()
}
onCreated()

async function initialize() {
  if (props.type === 'add') {
    await initSupplierCode()
  }

  if (props.type === 'see') {
    data.form = { ...data.form, ...props.data }
  }

  if (props.type === 'edit') {
    getSupplierDetail()
  }
}

async function initSupplierCode() {
  const res = await generateSupplierCode()
  data.form.supplierCode = res.data
}

async function getSupplierDetail() {
  const res = await fontSupplier({ id: props.data.id })
  Object.assign(data.form, res.data)
}

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const funcName = props.type === 'add' ? saveSupplierList : putSupplier
      await funcName(data.form)
      successMessage(props.type === 'add' ? '新增成功！' : '修改成功！')
      emit('determine')
    }
  })
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped>
.house-address {
  width: 609px;
}
:deep() .max-height-dialog .el-dialog__body {
  min-height: 510px;
}
</style>
