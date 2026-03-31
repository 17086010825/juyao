<!--
 * @Description: 新增&&查看&&编辑物料
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-10-08 16:32:06
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-11-07 09:58:48
-->
<template>
  <el-dialog v-model="visible" top="10vh" width="910px" :title="title" :before-close="onCancel">
    <el-form ref="formRef" :model="form" label-width="110px" :rules="rules">
      <el-row>
        <el-col :span="12">
          <el-form-item label="上一组:">
            <el-select v-model="form.goodsParentCode" class="w200" placeholder="请输入" :disabled="type === 'see'">
              <el-option
                v-for="item in goodsGroupOptions"
                :key="item.goodsCode"
                :label="item.goodsName"
                :value="item.goodsCode"
                :placeholder="type !== 'see' ? form.goodsAbbr : ''"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="选择大类:">
            <el-select v-model="form.goodsType" :disabled="type !== 'add'" class="w200">
              <el-option
                v-for="ele in enumMap['inventory_goods_type']"
                :key="ele.code"
                :value="ele.code"
                :label="ele.label"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="物料代码:" prop="goodsCode">
            <el-input v-model="form.goodsCode" class="w200" placeholder="请输入" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="物料名称:" prop="goodsAbbr">
            <el-input v-model="form.goodsAbbr" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="助记码:" prop="goodsMnemonicCode">
            <el-input v-model="form.goodsMnemonicCode" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="计量单位:" prop="goodsUnit">
            <el-select v-model="form.goodsUnit" class="w200" placeholder="请选择活动区域" :disabled="type === 'see'">
              <el-option
                v-for="item in enumMap['pdos_goods_unit']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
                :placeholder="type !== 'see' ? item.goodsUnitName : ''"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="计价方法:" prop="valuationType">
            <el-select
              v-model="form.valuationType"
              class="w200"
              placeholder="请选择活动区域"
              :disabled="type === 'see'"
            >
              <el-option
                v-for="item in enumMap['pdos_valuation']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
                :placeholder="type !== 'see' ? item.valuationType : ''"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="默认仓库:" prop="houseId">
            <el-select v-model="form.houseId" class="w200" placeholder="请输入" :disabled="type === 'see'">
              <el-option v-for="item in category" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="供销商:" prop="supplierId">
            <SupplierSelect
              v-model="form.supplierId"
              class="w200"
              :disabled="type === 'see'"
              @change="onSupplierChange"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="规格型号:" prop="goodsModel">
            <el-input v-model="form.goodsModel" class="w200" placeholder="请输入规格型号" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="最低存量:">
            <el-input v-model="form.goodMinStock" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="最高存量:">
            <el-input v-model="form.goodMaxStock" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="安全存量:">
            <el-input v-model="form.goodSecurityStock" class="w200" placeholder="请输入" :disabled="type === 'see'" />
          </el-form-item>
        </el-col>
        <el-col :span="21">
          <el-form-item label="备注:">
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
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <div v-if="type !== 'see'" class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import pinyin from 'pinyin'
import SupplierSelect from './SupplierSelect.vue'
import * as api from '@/api/product'
import { generateGoodsCode } from '@/api/inAndOutManagement'
import { successMessage } from '@/utils/message'
import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()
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

const emit = defineEmits(['cancel', 'determine'])

const formRef = ref()

const data = reactive({
  loading: false,
  saveLoading: false,
  visible: true,
  form: {
    goodMaxStock: '',
    goodMinStock: '',
    goodSecurityStock: '',
    goodsAbbr: '',
    goodsAttribute: '',
    goodsCode: '',
    goodsMnemonicCode: '',
    goodsModel: '',
    goodsParentCode: '',
    goodsUnit: '',
    houseId: '',
    id: '',
    supplierId: '',
    remark: '',
    stockSubject: '', // 存货科目
    valuationType: '',
  },
  rules: {
    goodsCode: [{ required: true, message: '请输入物料代码', trigger: 'blur' }],
    goodsAbbr: [{ required: true, message: '请输入物料名称', trigger: 'blur' }],
    goodsMnemonicCode: [{ required: true, message: '请输入助记码', trigger: 'blur' }],
    goodsAttribute: [{ required: true, message: '请选择物料属性', trigger: 'change' }],
    goodsUnit: [{ required: true, message: '请选择计量单位', trigger: 'change' }],
    valuationType: [{ required: true, message: '请选择计价方法', trigger: 'change' }],
    houseId: [{ required: true, message: '请选择仓库', trigger: 'change' }],
    supplierId: [{ required: true, message: '请选择供销商', trigger: 'change' }],
  },
  measuring: [],
  valuation: [],
  attribute: [],
  category: [],
  goodsGroupOptions: [],
  goodsEnum: [],
})

const {
  loading,
  saveLoading,
  visible,
  form,
  rules,
  measuring,
  valuation,
  attribute,
  category,
  goodsGroupOptions,
  goodsEnum,
} = toRefs(data)

const title = computed(() => {
  const dict = {
    add: '新增',
    edit: '修改',
    see: '查看',
  }
  return dict[props.type]
})

watch(
  () => data.form.goodsAbbr,
  (val) => {
    const pinyinArr = pinyin(val, {
      style: pinyin.STYLE_FIRST_LETTER,
      group: true,
    })
    const code = pinyinArr.map((v) => v[0]).join('')
    data.form.goodsMnemonicCode = code
  }
)

watch(
  () => data.form.goodsType,
  (val) => {
    if (props.type === 'add') {
      initGoodsCode(val)
    }
  }
)

function onCreated() {
  // api.getGoodsEnum().then((res) => {
  //   if (res.code === 200) {
  //     data.goodsEnum = res.data
  //   }
  // })
  initEnum()
  console.log(enumMap.value)
  initialize()
  if (['edit', 'see'].includes(props.type)) getMaterialDetails()
}
onCreated()

function initialize() {
  // initUnitDict()
  initStoreDict()
  initMaterialSelect()
}

async function initGoodsCode(goodsType) {
  const res = await generateGoodsCode({ goodsType })
  if (res.code === 200) {
    data.form.goodsCode = res.data
  }
}

async function initUnitDict() {
  // const res = await api.getMeasuringUnit('pdos_goods_unit,pdos_valuation,pdos_goods_attribute,pdos_goods_model,pdos_storehouse_type')
  // if (res.code === 200) {
  //   data.measuring = res.data[0].collections // 计量单位
  //   data.valuation = [{ dicLabel: '加权平均法', dicValue: 'F001' }]
  //   data.attribute = res.data[2].collections // 物料属性
  // }
}

async function initStoreDict() {
  const res = await api.storeList({ current: 1, size: 9999999 })
  if (res.code === 200) {
    data.category = (res.data || []).map((v) => ({
      value: v.id,
      name: v.houseName,
    }))
    nextTick(() => {
      data.form.houseId = res.data?.find((e) => e.checkDefault).id
    })
  }
}

async function initMaterialSelect() {
  const res = await api.getMaterialSelect()
  if (res.code === 200) {
    data.goodsGroupOptions = res.data || []
  }
}

async function getMaterialDetails() {
  const res = await api.fontMateral({ id: props.data.goodsId })
  if (res.code === 200) {
    Object.assign(data.form, res.data || {})
  }
}

function onSupplierChange(supplierId) {
  data.form.supplierId = supplierId
}

function onCancel() {
  data.visible = false
  emit('cancel')
}

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const funcName = props.type === 'add' ? api.newMateralList : api.putMateral
      const res = await funcName(data.form)
      successMessage('操作成功！')
      emit('determine')
    }
  })
}
</script>
<style lang="scss" scoped>
:deep() .max-height-dialog .el-dialog__body {
  min-height: 510px;
}
</style>
