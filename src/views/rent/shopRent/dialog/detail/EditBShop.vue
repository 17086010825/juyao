<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 08:18:04
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-25 15:31:39
 * @FilePath: \juyao-platform\src\views\rent\shopRent\dialog\detail\EditBShop.vue
 * @Description: 租赁合同-详情-合同详情-修改乙方门店
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { getDepartment, storeLeasingDetailEditDeptMessage } from '@/api/shopRent'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
  // 合同id
  contractId: {
    type: [Number, String],
    required: true,
  },
  // 乙方信息
  bInfo: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['onClose', 'getDetails', 'handleTree'])

const formVal = () => {
  return {
    store: '',
    clearFlag: false,
    deptIdList: [],
    storeManager: '',
    btelephone: '',
    depId: '',
    depParentId: '',
    id: props.contractId,
  }
}
const state = reactive({
  visible: true,
  form: formVal(),
})
const deptSearchRef = ref<any>(null)

const onClose = () => {
  emit('onClose')
}
// 修改乙方信息
const onCommit = async () => {
  const len = state.form.userIds.length
  state.form.depId = state.form.userIds[len - 1]
  state.form.depParentId = state.form.userIds[len - 2]
  const res = await storeLeasingDetailEditDeptMessage(props.contractId, state.form)
  if (res.code === 200) {
    ElMessage.success('修改成功')
    onClose()
    emit('getDetails')
  }
}

const handleTreeReady = () => {
  emit('handleTree', deptSearchRef.value.tree)
}
watchEffect(() => {
  state.form = props.bInfo
  console.log('🚀 ~ file: EditBShop.vue ~ line 80 ~ watchEffect ~ props.BInfo', props.bInfo)
})
watch(
  () => state.form.userIds,
  (newV, oldV) => {
    // state.form = props.BInfo
    if (newV && newV.length > 0) {
      const len = state.form.userIds.length
      getDepartment(state.form.userIds[len - 1])
        .then((res) => {
          if (res.code === 200) {
            console.log(res)
            state.form.storeManager = res.data.shopName
            state.form.btelephone = res.data.phone
            state.form.store = res.data.deptName
            console.log('123', state.form)
          }
        })
        .catch(() => {
          state.form.clearFlag = true
          nextTick(() => {
            state.form = formVal()
            state.form.clearFlag = false
          })
        })
    }
  },
  { deep: true }
)
</script>
<template>
  <el-dialog v-model="state.visible" :before-close="onClose" title="修改" width="700px">
    <el-form :model="state.form">
      <el-form-item label="乙方所属门店:" prop="depId" label-width="120px">
        <DeptSearch ref="deptSearchRef" v-model="state.form.userIds" @ready="handleTreeReady" />
      </el-form-item>
      <el-form-item label="门店店长:" prop="storeManager" label-width="120px">
        <el-input :value="state.form.storeManager" disabled />
      </el-form-item>
      <el-form-item label="联系电话:" prop="btelephone" label-width="120px">
        <el-input :value="state.form.btelephone" disabled />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onClose">取消</el-button>
      <el-button type="primary" @click="onCommit">确定</el-button>
    </template>
  </el-dialog>
</template>
