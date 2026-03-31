<!--
 * @Description: 门店分租合同-新增
 * @Version: 1.0
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 15:02:38
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 20:41:55
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { getTreeNodePath } from '@/utils/utils'
import { dialogStore } from '../store/dialog'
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
    default: '',
  },
})
const emit = defineEmits(['close', 'getList'])
const { state, getHouseEnum } = dialogStore()
const formRul = ref()
const treeList = ref([])

// 初始化
if (props.dialogType === '修改') {
  api
    .storeSubletLeasingGet(props.updateId)
    .then((res) => {
      if (res.code === 200) {
        state.form = res.data
        // state.form.userIds = getTreeNodePath(
        //   treeList.value,
        //   state.form.depId,
        //   'id',
        // )
        // state.form.depIds =  getTreeNodePath(tree, state.form.depId, 'id')
        // const path = getTreeNodePath(tree, props.row?.id, 'id')
        getHouseEnum()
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
    })
    .catch()
} else {
  state.form = {
    leaseTerm: [
      {
        startDate: '',
        endDate: '',
        heatingCost: '',
        leaseAmount: '',
        propertyCost: '',
      },
    ],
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
    heatingCost: '',
    leaseAmount: '',
    propertyCost: '',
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
  console.log(state.form.imgListForm)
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
      state.form.imgListForm && getImg()
      state.form.exchangeFeeAmount = state.form.exchangeFeeAmount || 0
      submitAPI(typeFlag)
    }
  })
}
// 提交接口
const submitAPI = (typeFlag) => {
  const request = typeFlag
    ? api.storeSublets(state.form)
    : api.storeSubletsEdit(props.updateId, state.form)
  request
    .then((res) => {
      ElMessage.success(`${typeFlag ? '添加' : '修改'}成功`)
      emit('getList')
      state.subLoading = false
    })
    .finally(() => {
      state.subLoading = false
      closeDialog()
    })
}
const handleTree = (tree) => {
  console.log('🚀 ~ file: RentDialog.vue:161 ~ tree:', tree)
  // treeList.value = tree
  state.form.depIds = getTreeNodePath(tree, state.form.depId, 'id')
  // const path = getTreeNodePath(tree, props.row?.id, 'id')
}

// 更新门店电话及联系人信息
const setStoreInfo = async (depId) => {
  const res: any = await api.getDepartment(depId)
  const data = res.data || {}
  state.form.forAndOnBehalfOf = data.shopName
  state.form.atelephone = data.phone
  state.form.store = data.deptName
}

// 更新甲方电话联系人
const updatePartA = async (deptRow) => {
  state.form.depId = deptRow.id
  await setStoreInfo(deptRow.id)

  // 根据选择的门店获取门店地址
  getHouseEnum()
}
watch(
  () => state.form.storeId,
  (newV) => {
    if (newV) {
      const data = state.shopInfoList.find((ele) => ele.storeId === newV)
      state.form.houseAddress = data ? data.houseAddress : ''
    }
  },
  { deep: true },
)
watch(
  () => state.shopInfoList,
  (newV) => {
    const res = (newV || []).findIndex(
      (ele) => ele.storeId === state.form.storeId,
    )
    if (res === -1) {
      state.form.storeId = ''
    }
  },
  { deep: true },
)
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
        v-if="dialogType === '新增' || state.form.depId"
        :state="state"
        @handleTree="handleTree"
        @change="updatePartA"
      />
      <!-- 门店信息 -->
      <ShopInfo :state="state" :house-enum="state.shopInfoList" />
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
