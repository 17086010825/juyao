<!--
 * @Description: 新增 && 修改仓库
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-10-05 13:29:55
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-11-17 08:32:36
-->
<template>
  <el-dialog title="选择物料" width="780px" top="10vh" :model-value="visible" :before-close="onCancel">
    <el-form ref="formRef" label-width="100px" :model="form" :rules="rules">
      <el-row>
        <el-col :span="12">
          <el-form-item label="仓库代码:" prop="houseCode">
            <el-input v-model="form.houseCode" class="w200" placeholder="请输入" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="仓库名称:" prop="houseName">
            <el-input v-model="form.houseName" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="仓库类型:" prop="houseType">
            <el-select v-model="form.houseType" class="w200" placeholder="请选择活动区域" :disabled="type === 'see'">
              <el-option
                v-for="item in enumMap['pdos_storehouse_type']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="默认仓库:" prop="checkDefault">
            <el-select v-model="form.checkDefault" class="w200" placeholder="请选择仓库类型" :disabled="type === 'see'">
              <el-option label="否" :value="0" />
              <el-option label="是" :value="1" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="仓库地址:">
            <el-input
              v-model="form.houseAddress"
              class="house-address"
              placeholder="请输入"
              :disabled="type === 'see'"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <div v-if="type !== 'see'" class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { fontHouse, putHouse, queryStoreCode, saveList, storeHouse } from '@/api/product'
import { isLoading as loading } from '@/utils/http'
import { successMessage } from '@/utils/message'
import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()
initEnum()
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
    houseType: '',
    houseCode: '',
    houseName: '',
    houseAddress: '',
    houseUserName: '',
    checkDefault: 0,
  },
  rules: {
    houseType: [{ required: true, message: '请选择仓库类型', trigger: 'change' }],
    houseCode: [{ required: true, message: '请输入代码', trigger: 'blur' }],
    checkDefault: [{ required: true, message: '请选择仓库类型', trigger: 'change' }],
    houseName: [{ required: true, message: '请输入仓库名称', trigger: 'blur' }],
  },
  warehouseOptions: [],
})
const { visible, form, rules, warehouseOptions } = toRefs(data)
function onCreated() {
  initialize()
}
onCreated()

async function initialize() {
  if (props.type === 'add') getWarehouseCode()
  if (props.type === 'edit') getWarehouseDetail()
}

function getWarehouseCode() {
  queryStoreCode().then((res) => {
    data.form.houseCode = res.data
  })
}

async function getWarehouseDetail() {
  const res = await fontHouse({ id: props.data.id })
  Object.assign(data.form, res.data)
}

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const funcName = props.type === 'add' ? saveList : putHouse
      const res = await funcName(data.form)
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
