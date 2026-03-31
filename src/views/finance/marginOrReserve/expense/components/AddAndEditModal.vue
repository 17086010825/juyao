<!--
 * @Author: bowen
 * @Date: 2022-09-21 10:24:17
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-10 11:25:53
 * @Description: 新增/编辑modal
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import moment from 'moment'
import {
  beginBondUserList,
  getBeginBondShareDetail,
  getPaymentBondShareDetail,
  listAllBondUser,
  paysaveAndUpdate,
  saveBegin,
  updateBegin,
} from '@/api/bond'
import UserModal from './UserModal.vue'
import PriceModalVue from './PriceModal.vue'
import * as api from '@/api/bond'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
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

const emits = defineEmits(['close', 'after-modal-submit'])

const submitloading = ref(false)

const modalFormRef = ref(null)
const form = reactive({
  payTime: moment(moment().startOf('day').valueOf()).format('YYYY-MM-DD'), // 保证金时间
  id: '',
  type: 2, // 2：支付
  userId: '',
  userName: '', // 用户编号 em...
  userRealName: '',
  depParentId: '',
  depParentName: '',
  departmentId: '',
  departmentName: '',
  bondDetailedBond: undefined,
  reason: '',
  hbsdList: [],
})
const rules = reactive({
  userRealName: [
    {
      required: true,
      message: '请输入昵称或真实姓名，进行选择',
      trigger: 'blur',
    },
  ],
  userJobType: [{ required: true, message: '请选择是否是股东', trigger: 'change' }],
  bondDetailedBond: [{ required: true, message: '请填写保证金金额', trigger: 'blur' }],
  cardCode: [{ required: true, message: '请选择银行信息', trigger: 'blur' }],
})
const userVisible = ref(false)
const priceModal = reactive({
  type: '',
  data: {},
  visible: false,
})
const visible = computed(() => props.visible)

/**
 * @description: 选择用户
 * @return {*}
 */
const onSelectBondUser = () => {
  userVisible.value = true
}

const showBondDetail = () => {
  priceModal.type = form.bondDetailedBond ? 'edit' : 'add'
  priceModal.data = {
    userId: form.userId,
    id: form.id,
    hbsdList: form.hbsdList,
  }
  priceModal.visible = true
}

const submit = async () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      paysaveAndUpdate(form).then((res) => {
        if (res.code === 200) {
          ElMessage({
            type: 'success',
            message: '操作成功!',
          })
          emits('after-modal-submit')
        }
      })
    }
  })
}

const handleClickRow = (row) => {
  userVisible.value = false
  row.id = ''
  Object.assign(form, row)
}

const afterSubmit = (record) => {
  form.hbsdList = record.hbsdList
  form.bondDetailedBond = record.summary
  priceModal.visible = false
}

watch(
  () => props.data,
  () => {
    if (props.data) {
      Object.assign(form, props.data)
    }
  }
)

// 支付保证金明细
const getSpendList = async () => {
  const res = await api.getPaymentBond({ id: props.data.id })

  Object.assign(form, res.data)
  console.log(res)
}
if (props.type === 'edit') {
  getSpendList()
}
</script>

<template>
  <el-dialog v-model="visible" :title="title" width="700px" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="96px">
      <template v-if="type === 'add'">
        <el-form-item label="用户保证金" class="full-wrap">
          <el-link type="primary" @click="onSelectBondUser">选择用户</el-link>
        </el-form-item>
      </template>
      <div v-if="form.userId" class="info-container">
        <el-divider class="divider" />
        <div class="content-wrap">
          <div class="wrap-item">
            <span class="item-label">用户编号: </span>
            <span class="item-value">{{ form.userName }}</span>
          </div>
          <div class="wrap-item">
            <span class="item-label">用户姓名: </span>
            <span class="item-value">{{ form.userRealName }}</span>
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
      <el-form-item label="金额" prop="bondDetailedBond">
        <div class="hz-flex-row-start">
          <el-input-number v-model="form.bondDetailedBond" placeholder="保证金金额" style="width: 190px" disabled>
            <template #append>元</template>
          </el-input-number>
          <el-link v-if="form.userId" class="el-icon-edit-outline amount-icon" @click="showBondDetail"> 编辑 </el-link>
        </div>
      </el-form-item>
      <el-form-item label="时间" prop="payTime">
        <el-input v-model="form.payTime" placeholder="时间" disabled />
      </el-form-item>
      <el-form-item label="理由" class="full-wrap">
        <el-input v-model="form.reason" type="textarea" placeholder="理由" resize="none" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitloading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
  <UserModal :visible="userVisible" @close="userVisible = false" @handle-click-row="handleClickRow" />
  <PriceModalVue
    :visible="priceModal.visible"
    :type="priceModal.type"
    :data="priceModal.data"
    @close="priceModal.visible = false"
    @after-submit="afterSubmit"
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
