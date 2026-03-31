<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { getTreeNodePath } from '@/utils/utils'
import moment from 'moment'
import {
  getPaymentBondShareDetail,
  savePayment,
  updatePayment,
} from '@/api/bond'
import useBank from '@/hook/useBank'
import PercentageShareModal from '@/views/finance/marginOrReserve/components/PercentageShareModal.vue'

const props = defineProps({
  listId: {
    type: String,
    default: null,
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  type: {
    type: String,
    required: true,
    default() {
      return 'add'
    },
  },
  data: {
    type: Object,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'submit'])
const submitloading = ref(false)
const modalFormRef = ref(null)
const form = reactive({
  id: '',
  payTime: moment(moment().startOf('day').valueOf()).format('YYYY-MM-DD'),
  userRealName: '',
  cardCode: '',
  bankInfo: '',
  userName: '',
  departmentName: '',
  depParentName: '',
  bondDetailedBond: 0,
  reason: '',
  userIds: [],
  userId: '', // 用户id
  finalTermBond: '', // 期末金额
  userJobType: 0,
  financeBondShareholderDetailed: {
    selfRatio: 0,
    parentRatio: 0,
    grandpaRatio: null,
    companyRatio: 0,
  },
  hbsdList: [],
  depParentId: null,
  departmentId: null,
  userJobCode: null,
  userJobName: null,
})
const rules = reactive({
  userRealName: [
    {
      required: true,
      message: '请输入昵称或真实姓名，进行选择',
      trigger: 'blur',
    },
  ],
  userJobType: [
    { required: true, message: '请选择是否是股东', trigger: 'change' },
  ],
  bondDetailedBond: [
    { required: true, message: '请填写保证金金额', trigger: 'blur' },
  ],
  cardCode: [{ required: true, message: '请选择银行信息', trigger: 'blur' }],
})
const percentageShareVisible = ref(false)
const percentageShareData = ref({})
const { bankList, getBankList } = useBank()

/**
 * @description: 为股东时
 * @param {*} val
 * @return {*}
 */
const userTypeChange = (val) => {
  // 为股东时 弹出股东分成比例modal
  if (val === 1) {
    percentageShareVisible.value = true
  } else {
    form.financeBondShareholderDetailed = {
      companyRatio: 0,
      grandpaRatio: null,
      parentRatio: 0,
      selfRatio: 0,
    }
  }
}

const showBondDetail = () => {
  const { selfRatio, parentRatio, grandpaRatio, companyRatio } =
    form.financeBondShareholderDetailed
  percentageShareData.value = {
    ...form.financeBondShareholderDetailed,
    bondDetailedBond: form.bondDetailedBond,
    selfRatio: Number(selfRatio * 100).toFixed(0),
    parentRatio: Number(parentRatio * 100).toFixed(0),
    grandpaRatio:
      !grandpaRatio && grandpaRatio !== 0
        ? ''
        : Number(grandpaRatio * 100).toFixed(0),
    companyRatio: Number(companyRatio * 100).toFixed(0),
  }
  percentageShareVisible.value = true
}

const submit = async () => {
  modalFormRef.value.validate(async (valid) => {
    if (!form.userId) {
      ElMessage.error('请选择用户')
      return
    }
    if (valid) {
      const financeBondShareholderDetailed =
        form.financeBondShareholderDetailed || {}
      if (
        form.userJobType === 1 &&
        Object.keys(financeBondShareholderDetailed).length === 0
      ) {
        ElMessage({
          type: 'error',
          message: '请填写股东分成比例!',
        })
        return
      }
      const fetchFun = props.type === 'add' ? savePayment : updatePayment
      const res: any = await fetchFun(form)
      if (res.code === 200) {
        if (res.code === 200) {
          ElMessage({ message: '操作成功！', type: 'success' })
          emits('submit')
        }
      }
    }
  })
}

const onShareChecked = (detail) => {
  percentageShareVisible.value = false
  form.bondDetailedBond = detail.bondDetailedBond
  form.financeBondShareholderDetailed = detail
}

// 人员回显
const handlePeopleSearchReady = (tree) => {
  const path = getTreeNodePath(tree, props.data.userId, 'id')
  form.userIds = path
}

// // 格式化用户id
watch(
  () => form.userIds,
  (nVal) => {
    form.userId = nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  },
)

const bankInfoList = computed(() => {
  return bankList.value || []
})

onBeforeMount(() => {
  if (props.type === 'edit') {
    form.id = props.listId
    getPaymentBondShareDetail({ id: props.listId }).then((res: any) => {
      if (res.code === 200) {
        Object.assign(form, res.data)
      }
    })
  }
  getBankList()
})
</script>
<template>
  <el-dialog
    :model-value="true"
    width="700px"
    @close="emits('close')"
    :title="title"
  >
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="96px">
      <el-form-item label="用户姓名" prop="userIds">
        <PeopleSearch
          ref="peopleSearchRef"
          v-model="form.userIds"
          @ready="handlePeopleSearchReady"
        />
      </el-form-item>
      <el-form-item label="保证金时间" prop="payTime">
        <el-input v-model="form.payTime" placeholder="保证金时间" disabled />
      </el-form-item>
      <div class="info-container">
        <el-divider class="divider" />
        <div class="content-wrap">
          <div class="wrap-item">
            <span class="item-label">用户编号: </span>
            <span class="item-value">{{ form.userName }}</span>
          </div>
          <div class="wrap-item">
            <span class="item-label">区域名称: </span>
            <span class="item-value">{{ form.depParentName }}</span>
          </div>
          <div class="wrap-item">
            <span class="item-label">门店名称: </span>
            <span class="item-value">{{ form.departmentName }}</span>
          </div>
        </div>
      </div>
      <el-form-item label="是否股东" prop="userJobType">
        <el-radio-group v-model="form.userJobType" @change="userTypeChange">
          <el-radio :label="1">是</el-radio>
          <el-radio :label="0">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="保证金金额" prop="bondDetailedBond">
        <el-input
          v-model="form.bondDetailedBond"
          placeholder="保证金金额"
          style="width: 190px"
          :disabled="form.userJobType === 1"
        >
          <template #append>元</template>
        </el-input>
        <el-link
          v-if="form.userJobType === 1 && form.bondDetailedBond"
          style="margin-left: 12px"
          @click="showBondDetail"
        >
          编辑
        </el-link>
      </el-form-item>
      <el-form-item label="银行信息" prop="cardCode" class="full-wrap">
        <el-select
          v-model="form.cardCode"
          placeholder="请选择"
          filterable
          style="width: 100%"
        >
          <el-option
            v-for="item in bankInfoList"
            :key="item.id"
            :label="item.bankName"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="保证金理由" class="full-wrap">
        <el-input
          v-model="form.reason"
          type="textarea"
          placeholder="保证金理由"
          resize="none"
          style="width: 100%"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitloading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
  <PercentageShareModal
    v-if="percentageShareVisible"
    :visible="percentageShareVisible"
    page="pay"
    :data="percentageShareData"
    :type="type"
    @close="percentageShareVisible = false"
    @after-submit="onShareChecked"
  />
</template>

<style lang="scss" scoped>
.info-container {
  padding-bottom: 10px;

  .divider {
    margin: 0 0px 12px 32px;
    width: 91%;
  }

  .content-wrap {
    color: var(--el-text-color-primary);
    background: var(--el-bg-color-page);
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 0 25px;

    .wrap-item {
      height: 30px;
      line-height: 30px;
      flex: 1;
    }
  }
}
</style>
