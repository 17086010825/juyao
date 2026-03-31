<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-21 08:08:12
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-22 09:02:56
 * @FilePath: \juyao-business\src\views\rent\shopRent\dialog\RentDialog.vue
 * @Description: 门店租赁合同-新增
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { useDialog } from '../hooks'
import { getTreeNodePath } from '@/utils/utils'

import AbInfo from '../components/AbInfo.vue'
import ShopInfo from '../components/ShopInfo.vue'
import CostOther from '../components/CostOther.vue'
import Renting from '../components/Renting.vue'
import * as api from '@/api/shopRent'

const props = defineProps({
  dialogType: {
    type: String,
    default: '标题',
  },
  updateId: {
    type: [Number, String],
  },
})
const emit = defineEmits(['close', 'getList'])
const { state } = useDialog()
const formRul = ref()
const treeList = ref([])

// 初始化
const getListA = async (updateId) => {
  const res = await api.storeLeasingGet(updateId)
  state.form = res.data
  state.form.userIds = getTreeNodePath(treeList.value, state.form.depId, 'id')
  if (!state.form.leaseTerm) {
    state.form.leaseTerm = []
  }
  if (!state.form.imgList) {
    state.form.imgListForm = []
  } else {
    const arr = []
    state.form.imgList.forEach((i) => {
      arr.push(i.fullUrl)
    })
    state.form.imgListForm = arr
  }
}
// 上传合同图片
const uploadImg = (e) => {
  state.form.imgListForm = e
}

// 删除租赁期间
const deleteRent = (i) => {
  state.form.leaseTerm.splice(i, 1)
}

// 添加租赁期间
const addLeasePeriod = () => {
  state.form.leaseTerm.push({
    startDate: '',
    endDate: '',
    leaseAmount: '',
  })
}

// 租赁日期时间校验
const storeLeaseDateCheck = () => {
  const list = state.form.leaseTerm
  let index = list.findIndex((ele, i) => {
    const cuurentStartTime = new Date(ele.startDate).getTime()
    const cuurentEndTime = new Date(ele.endDate).getTime()
    const lastEndTime = i === 0 ? -1 : new Date(list[i - 1].endDate).getTime()
    return cuurentStartTime >= cuurentEndTime || cuurentStartTime <= lastEndTime
  })
  if (!list.length) {
    index = -1
  }
  return index
}

// 关闭弹窗
const closeDialog = () => {
  emit('close')
}
const getImg = () => {
  const arr = []
  state.form.imgListForm.forEach((i) => {
    arr.push({ fullUrl: i })
  })
  state.form.imgList = arr
}

// 提交
const commit = (formRul) => {
  formRul.validate((valid) => {
    const typeFlag = props.dialogType === '新增'
    const index = storeLeaseDateCheck()
    if (index !== -1) {
      return ElMessage.error(`请检查第${index + 1}个租赁期间的日期是否填写正确`)
    }

    if (valid) {
      state.subLoading = true
      getImg()
      state.form.exchangeFeeAmount = state.form.exchangeFeeAmount || ''
      submitAPI(typeFlag)
    }
  })
}
// 提交接口
const submitAPI = (typeFlag) => {
  const request = typeFlag
    ? api.storeLeasingSave(state.form)
    : api.storeLeasingUpdate(props.updateId, state.form)
  request
    .then((res) => {
      ElMessage.success(`${typeFlag ? '添加' : '修改'}成功`)
      emit('getList')
      state.subLoading = false
      closeDialog()
    })
    .finally(() => {
      state.subLoading = false
    })
}

const handleTree = (e) => {
  treeList.value = e
}
const updateModelValue = () => {
  const userIds = state.form.userIds
  const len = userIds?.length
  state.form.depId = userIds ? userIds[len - 1] : state.form.depId
  state.form.depParentId = userIds ? userIds[len - 2] : state.form.depParentId
  api
    .getDepartment(state.form.depId)
    .then((res) => {
      state.form.storeManager = res.data.shopName
      state.form.btelephone = res.data.phone
      state.form.store = res.data.deptName
    })
    .catch((error) => {
      state.form.storeManager = ''
      state.form.btelephone = ''
      state.form.store = ''
      state.form.userIds = []
    })
}
watchEffect(() => {
  if (props.dialogType === '修改') {
    getListA(props.updateId)
  }
})
</script>
<template>
  <el-dialog
    v-model="state.visibel"
    :title="dialogType"
    :before-close="closeDialog"
    width="900px"
    :close-on-click-modal="false"
  >
    <el-form ref="formRul" :model="state.form" :rules="state.rules">
      <!-- 甲乙方信息 -->
      <AbInfo
        :state="state"
        @handleTree="handleTree"
        @update-model-value="updateModelValue"
      />
      <!-- 门店信息 -->
      <ShopInfo :state="state" />
      <!-- 成交其他 -->
      <CostOther :state="state" @uploadImg="uploadImg" />
      <!-- 租赁期间 -->
      <Renting
        :state="state"
        @deleteRent="deleteRent"
        @addLeasePeriod="addLeasePeriod"
      />
    </el-form>
    <template #footer>
      <el-button @click="closeDialog">取消</el-button>
      <el-button
        :loading="state.subLoading"
        type="primary"
        @click="commit(formRul)"
        >确定</el-button
      >
    </template>
  </el-dialog>
</template>
