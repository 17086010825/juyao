<!--
 * @Author: bowen
 * @Date: 2022-09-21 14:18:40
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-22 09:27:07
 * @Description: 分成比例modal
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'

import * as api from '@/api/bond'
import { commonUserList } from '@/api/backmanagement'

const { initEnum, enumMap } = useEnum()
initEnum()

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },

  page: {
    type: String,
    required: true,
  },
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },

  type: {
    type: String,
    required: true,
  },
})

const emits = defineEmits(['close', 'after-submit'])
const formRef = ref(null)
const form = reactive({
  type: '', // 类型：0-期初；1-自行缴纳；2-支出；3-工资扣除缴纳
  bondId: '',
  bondDetailedBond: 0,
  selfBond: null,
  selfRatio: null,

  parentMgrId: '',
  parentMgrCode: '',
  parentMgrName: '',
  parentDeptId: '',
  parentDeptName: '',
  parentRatio: null,
  parentBond: '',

  grandpaMgrId: '',
  grandpaMgrCode: '',
  grandpaMgrName: '',
  grandpaDeptId: '',
  grandpaDeptName: '',
  grandpaRatio: null,
  grandpaBond: '',

  companyRatio: null,
  companyBond: '',

  userJobType: 1, // 是否是股东：1-是；0-否

  disburseBond: '', // 支出金额 type === 2
  disburseDetailedId: '', // 支出金额 type === 2
  flag: '', // 支出修改反显时列表项是否勾选，true已勾选
  maxDisburseBond: '', // 支出允许最大支出金额(含)
  pid: '', // 本表父ID（type=2才有，关联扣除的哪项）
})
const bondShareList = ref([])

const rules = reactive({
  bondDetailedBond: [{ required: true, message: '请输入保证金金额', trigger: 'blur' }],
  selfRatio: [{ required: true, message: '请输入本人比例', trigger: 'blur' }],
  parentMgrId: [{ required: true, message: '请选择上级股东店长', trigger: 'blur' }],
  parentRatio: [{ required: true, message: '请输入上级股东店长比例', trigger: 'blur' }],
})
const submitLoading = ref(false)
const visible = computed(() => props.visible)
const userEnum = ref([])
watch(
  () => form.bondDetailedBond,
  (val) => {
    if (val > 0) onValidate()
  }
)

watch(
  () => form.selfRatio,
  (val) => {
    if (val > 0) onValidate()
  }
)

watch(
  () => form.parentRatio,
  (val) => {
    if (val > 0) onValidate()
  }
)

watch(
  () => form.grandpaRatio,
  (val) => {
    if (val > 0) onValidate()
  }
)

watchEffect(() => {
  if (props.type === 'edit' && props.data) {
    Object.assign(form, props.data)
  }
})

function initBondShareList() {
  commonUserList().then((res) => {
    if (res.code === 200) {
      bondShareList.value = res.data.map((v) => ({
        ...v,
        label: `${v.userName} ${v.deptName}`,
        value: v.userId,
      }))
    }
  })
}

function onValidate() {
  const selfRatio = +Number(form.selfRatio || 0).toFixed(0)
  const parentRatio = +Number(form.parentRatio || 0).toFixed(0)
  const grandpaRatio = +Number(form.grandpaRatio || 0).toFixed(0)
  const ratioSum = Number(selfRatio + parentRatio + grandpaRatio).toFixed(0)

  const amount = +form.bondDetailedBond || 0
  // 计算本人所占金额
  if (selfRatio > 100) {
    this.$message({
      type: 'error',
      message: '本人所占比例不能超过100%',
    })
    return
  } else {
    form.selfBond = Number((amount * selfRatio) / 100).toFixed(2)
  }

  // 计算上代股东所占金额
  if (parentRatio > 100) {
    this.$message({
      type: 'error',
      message: '上代股东所占比例不能超过100%',
    })
    return
  } else {
    form.parentBond = Number((amount * parentRatio) / 100).toFixed(2)
  }

  // 计算上上代股东所占金额
  if (grandpaRatio > 100) {
    this.$message({
      type: 'error',
      message: '上上代股东所占比例不能超过100%',
    })
    return
  } else {
    if (!!grandpaRatio && grandpaRatio !== 0) {
      form.grandpaBond = Number((amount * grandpaRatio) / 100).toFixed(2)
    }
  }

  // 计算本人 + 上代股东 + 上上代股 < 100
  if (Number(ratioSum) > 100) {
    this.$message({
      type: 'error',
      message: '本人比例 + 上代股东比例 + 上上代股比例不能超过100%',
    })
    return
  }

  // 计算公司承担比例
  const companyRatio = 100 - selfRatio - parentRatio - grandpaRatio
  form.companyRatio = companyRatio

  // 计算公司承担金额
  const selfBond = form.selfBond || 0
  const parentBond = form.parentBond || 0
  const grandpaBond = form.grandpaBond || 0
  form.companyBond = Number(amount - selfBond - Number(parentBond) - Number(grandpaBond)).toFixed(2)
}

function onParentChecked(mgrId) {
  const current = bondShareList.value.find((v) => v.value === mgrId) || {}
  form.parentMgrCode = current.mgrCode
  form.parentMgrName = current.mgrName
  form.parentDeptId = current.deptId
  form.parentDeptName = current.deptName
}

function onGrandpaChecked(mgrId) {
  const current = bondShareList.value.find((v) => v.value === mgrId) || {}
  form.grandpaMgrCode = current.mgrCode
  form.grandpaMgrName = current.mgrName
  form.grandpaDeptId = current.deptId
  form.grandpaDeptName = current.deptName
}

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const amount = +form.bondDetailedBond || 0
      let {
        selfRatio = 0,
        parentRatio = 0,
        grandpaRatio = '',
        companyRatio = 0,
        companyBond = 0,
        selfBond = 0,
        parentBond = 0,
      }: any = form

      if (!form.grandpaMgrId) {
        companyRatio = Number(100 - selfRatio - parentRatio).toFixed(0)
        companyBond = Number(amount - selfBond - parentBond).toFixed(2)
      }

      const params = {
        ...form,
        selfRatio: selfRatio / 100,
        parentRatio: parentRatio / 100,
        grandpaRatio: form.grandpaMgrId && grandpaRatio ? grandpaRatio / 100 : '',
        grandpaBond: form.grandpaMgrId && grandpaRatio ? form.grandpaBond : '',
        companyRatio: companyRatio / 100,
        companyBond,
      }
      emits('after-submit', params)
    }
  })
}

async function getUserList() {
  const res = await commonUserList()
  userEnum.value = res.data || []
}
initBondShareList()
getUserList()
</script>

<template>
  <el-dialog v-model="visible" title="设置分成比例" :modal="false" width="860px" @close="emits('close')">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px" inline>
      <el-form-item label="储备金">
        <!-- 期初保证金可输入负数 -->
        <template v-if="page === 'beginning'">
          <el-input-number
            v-model="form.bondDetailedBond"
            :precision="2"
            :step="1"
            :max="100000000"
            style="width: 200px"
          />
        </template>
        <!-- 缴纳保证金仅能输入整数 -->
        <template v-else>
          <el-input v-model="form.bondDetailedBond" placeholder="储备金" style="width: 200px">
            <template #append>元</template>
          </el-input>
        </template>
      </el-form-item>
      <el-form-item label="本人比例">
        <el-input v-model="form.selfRatio" placeholder="本人比例" style="width: 200px">
          <template #append>%</template>
        </el-input>
        <div class="amount-info">
          金额：<strong>{{ form.selfBond }}</strong>
        </div>
      </el-form-item>
      <!--      <el-form-item label="上级股东店长">-->
      <!--        <el-select v-model="form.parentMgrId" filterable placeholder="请选择上级股东店长" @change="onParentChecked">-->
      <!--          <el-option v-for="item in bondShareList" :key="item.value" :label="item.label" :value="item.value" />-->
      <!--        </el-select>-->
      <!--      </el-form-item>-->
      <el-form-item label="上级股东店长">
        <el-select-v2
          v-model="form.parentMgrId"
          :options="bondShareList"
          :value-key="'userId'"
          filterable
          placeholder="请选择上级股东店长"
          @change="onParentChecked"
        />
      </el-form-item>
      <el-form-item label="上级股东比例">
        <el-input v-model="form.parentRatio" placeholder="上级股东比例" style="width: 200px">
          <template #append>%</template>
        </el-input>
        <div class="amount-info">
          金额：<strong>{{ form.parentBond }}</strong>
        </div>
      </el-form-item>
      <!--      <el-form-item label="上上代股东店长">-->
      <!--        <el-select v-model="form.grandpaMgrId" filterable placeholder="请选择上上代股东店长" @change="onGrandpaChecked">-->
      <!--          <el-option v-for="item in bondShareList" :key="item.value" :label="item.label" :value="item.value" />-->
      <!--        </el-select>-->
      <!--      </el-form-item>-->
      <el-form-item label="上上代股东店长">
        <el-select-v2
          v-model="form.grandpaMgrId"
          :options="bondShareList"
          :value-key="'userId'"
          filterable
          placeholder="请选择上上代股东店长"
          @change="onGrandpaChecked"
        />
      </el-form-item>
      <el-form-item label="上上代股东比例" prop="grandpaRatio">
        <el-input v-model="form.grandpaRatio" placeholder="上上代股东比例" style="width: 200px">
          <template #append>%</template>
        </el-input>
        <div class="amount-info">
          金额：<strong>{{ form.grandpaBond }}</strong>
        </div>
      </el-form-item>
      <el-form-item label="公司承担比例" prop="companyRatio" style="width: 100%">
        <el-input v-model="form.companyRatio" placeholder="系统自动计算" style="width: 200px" disabled>
          <template #append>%</template>
        </el-input>
        <div class="amount-info">
          金额：<strong>{{ form.companyBond }}</strong>
        </div>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="plr32">
        <el-button @click="emits('close')">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.amount-info {
  margin-left: 12px;
}
</style>
