<!--
 * @Description: 新增&&修改 主材信息（三级列表）
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-06 08:57:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-06 09:43:26
-->
<template>
  <div v-loading="loading">
    <el-dialog v-model="state.visible" :title="title" :before-close="onCancel" width="700px" top="10vh">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px" inline>
        <el-form-item prop="name" label="名称">
          <el-input v-model="form.name" placeholder="请输入" />
        </el-form-item>
        <el-form-item prop="code" label="编码">
          <el-input v-model="form.code" placeholder="该编码系统自动生成" disabled />
        </el-form-item>
        <el-form-item prop="unit" label="单位">
          <el-input v-model="form.unit" placeholder="请输入" />
        </el-form-item>
        <el-form-item prop="price" label="单价">
          <el-input v-model="form.price" placeholder="请输入">
            <template #append>元</template>
          </el-input>
        </el-form-item>
        <el-form-item prop="supplierCode" label="供应商">
          <el-select v-model="form.supplierCode" class="select-width" :disabled="type === 'edit'">
            <el-option v-for="item in dict.supplierList" :key="item.code" :value="item.code" :label="item.name">
              {{ item.name }}
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="brand" label="品牌">
          <el-input v-model="form.brand" placeholder="请输入" />
        </el-form-item>
        <!-- 仅主材展示风格 -->
        <template v-if="goodsType === 'material'">
          <el-form-item prop="decorationStyle" label="风格">
            <el-select v-model="form.decorationStyle" class="select-width">
              <el-option v-for="item in dict.styleList" :key="item.code" :value="item.code" :label="item.name">{{
                item.name
              }}</el-option>
            </el-select>
          </el-form-item>
        </template>
        <el-form-item prop="contacts" label="联系人">
          <el-input v-model="form.contacts" placeholder="请输入" />
        </el-form-item>
        <el-form-item prop="phone" label="联系电话">
          <el-input v-model="form.phone" type="number" placeholder="请输入" />
        </el-form-item>
        <el-form-item prop="site" label="联系地址">
          <el-input v-model="form.site" placeholder="请输入" />
        </el-form-item>
        <el-form-item prop="flagValid" label="是否启用">
          <el-select v-model="form.flagValid" class="select-width">
            <el-option :value="1" label="是">启用</el-option>
            <el-option :value="0" label="否">不启用</el-option>
          </el-select>
        </el-form-item>
        <!-- 仅轻辅展示 -->
        <template v-if="goodsType === 'light'">
          <el-form-item prop="upType" label="有无上楼费">
            <el-select v-model="form.upType" class="select-width">
              <el-option :value="1" label="是">是</el-option>
              <el-option :value="0" label="否">否</el-option>
            </el-select>
          </el-form-item>
          <template v-if="form.upType === 1">
            <el-form-item prop="upElevator" label="电梯上楼费">
              <el-input v-model="form.upElevator" placeholder="请输入" />
            </el-form-item>
            <el-form-item prop="upStairs" label="楼梯上楼费">
              <el-input v-model="form.upStairs" placeholder="请输入" />
            </el-form-item>
          </template>
        </template>
        <el-form-item prop="specification" label="规格">
          <el-input v-model="form.specification" placeholder="请输入" />
        </el-form-item>
        <el-form-item label="图片上传">
          <!-- <FileUpload
            :multiple="false"
            :form="searchForm"
            photo-name="pictures"
          /> -->
          <ImageUpload
            action="http://139.215.226.91:8084/upload/uploadAbbFile?module=material"
            :img-list="searchForm.pictures"
            :max="1"
            @upload="($event) => (searchForm.pictures = $event)"
          />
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
import { successMessage } from '@/utils/message'

import * as api from '@/api/renovation'
import { isLoading as loading } from '@/utils/http'

const props = defineProps({
  // material: 主材; light:轻辅
  goodsType: {
    type: String,
    required: true,
  },
  // add, edit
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
const emits = defineEmits(['determine', 'cancel'])
const state = reactive({
  visible: true,
  form: {
    id: '',
    pid: '',
    tier: '',
    name: '',
    code: '',
    specification: '',
    unit: '',
    price: '',
    supplierCode: '',
    brand: '',
    decorationStyle: '',
    contacts: '',
    phone: '',
    site: '',
    flagValid: '',
    urlContent: '',
    upType: 0,
    upElevator: '',
    upStairs: '',
  },
  rules: {
    name: { required: true, message: '请输入名称', trigger: 'blur' },
    unit: { required: true, message: '请输入单位', trigger: 'blur' },
    price: { required: true, message: '请输入单价', trigger: 'blur' },
    supplierCode: {
      required: true,
      message: '请选择供应商',
      trigger: 'change',
    },
    brand: { required: true, message: '请输入品牌', trigger: 'blur' },
    decorationStyle: {
      required: true,
      message: '请选择风格',
      trigger: 'change',
    },
    contacts: { required: true, message: '请输入联系人', trigger: 'blur' },
    flagValid: {
      required: true,
      message: '请选择是否启用',
      trigger: 'blur',
    },
    phone: [
      { required: true, message: '请输入联系电话', trigger: 'blur' },
      {
        required: false,
        trigger: 'blur',
        message: '请填写有效联系电话',
        validator: (rule, value, callback) => {
          const myreg = /^[1][3,4,5,7,8,9,6][0-9]{9}$/
          const reg = /^((0\d{2,3})-)(\d{7,8})$/ // 验证电话号码
          if (!myreg.test(value) && !reg.test(value)) {
            callback(new Error('请输入正确的电话号'))
          } else {
            callback()
          }
        },
      },
    ],
    site: { required: true, message: '请选择联系地址', trigger: 'blur' },
    upType: {
      required: props.goodsType === 'light',
      message: '请选择是否存在上楼费',
      trigger: 'blur',
    },
    upElevator: {
      required: props.goodsType === 'light',
      message: '请输入电梯费用',
      trigger: 'blur',
    },
    upStairs: {
      required: props.goodsType === 'light',
      message: '请输入楼梯费用',
      trigger: 'blur',
    },
  } as any,
  searchForm: {
    pictures: [],
  },
  dict: {
    supplierList: [],
    styleList: [],
  },
})

const { visible, form, rules, searchForm, dict } = toRefs(state)

const formRef = ref()

const title = computed(() => {
  return props.type === 'add' ? '新增' : '修改'
})

watch(
  () => state.searchForm.pictures,
  (val = []) => {
    if (val.length > 0) {
      const pictureObj = val[0] || {}
      state.form.urlContent = pictureObj.fullUrl
    }
  }
)

const getEnum = async () => {
  const res: any = await api.materialDic()
  if (res.code === 200) {
    const { supplierList = [], styleList = [] } = res.data
    state.dict.supplierList = supplierList
    state.dict.styleList = styleList
  }
}

const initForm = async () => {
  if (props.type === 'add') {
    state.form.pid = props.data.pid
    state.form.tier = props.data.tier
  }

  if (props.type === 'edit') {
    Object.assign(state.form, props.data)
    state.searchForm.pictures = props.data.urlContent ? [{ fullUrl: props.data.urlContent }] : []
  }
}
const onSubmit = () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      if (props.type === 'add') submitAdd()

      if (props.type === 'edit') submitEdit()
    }
  })
}
const submitAdd = async () => {
  const res: any = await api.addMaterialTree(state.form)
  if (res.code === 200) {
    successMessage('操作成功!')
    emits('determine')
  }
}
const submitEdit = async () => {
  const res: any = await api.editMaterialTree(state.form)
  if (res.code === 200) {
    successMessage('操作成功!')
    emits('determine')
  }
}

const onCancel = async () => {
  state.visible = false
  emits('cancel')
}

getEnum()
initForm()
</script>
<style lang="scss" scoped>
.el-input-group {
  max-width: 200px;
}
.select-width {
  max-width: 200px;
}
</style>
