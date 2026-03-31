<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 08:14:17
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-25 16:47:18
 * @FilePath: \juyao-platform\src\views\rent\shopRent\components\detail\BInfo.vue
 * @Description: 租赁合同-详情-合同详情-乙方信息
-->
<script lang="ts" setup>
import TitleBar from '@/components/TitleBar/blue.vue'
import EditBShop from '../../dialog/detail/EditBShop.vue'
import LookBInfo from '../../dialog/detail/LookBInfo.vue'
import { getTreeNodePath } from '@/utils/utils'

const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
  // 审核状态
  toExamine: [Number, String],
  // 合同id
  contractId: {
    type: Number,
    required: true,
  },
})
const state = reactive({
  editDialog: false,
  look: false,
  tree: [],
  bInfo: {
    depId: '',
    store: '',
    storeManager: '',
    btelephone: '',
    partyBHistory: [],
    userIds: [],
    depParentId: '',
  },
})
const emit = defineEmits(['getDetails'])
// 获取部门id
const handleTree = (tree) => {
  state.tree = tree
  state.bInfo.userIds = getTreeNodePath(tree, props.data.depId, 'id')
}
watchEffect(() => {
  console.log('🚀 ~ file: BInfo.vue ~ line 44 ~ watchEffect ~ BInfo', props.data)
  state.bInfo.depId = props.data.depId
  state.bInfo.storeManager = props.data.storeManager
  state.bInfo.btelephone = props.data.btelephone
  state.bInfo.depParentId = props.data.depParentId
  state.bInfo.store = props.data.store

  state.bInfo.partyBHistory = props.data.partyBHistory ? JSON.parse(props.data.partyBHistory) : []
})
defineExpose({
  tree: state.tree,
})
</script>
<template>
  <TitleBar>
    <template #title>乙方信息</template>
    <template #right>
      <div style="tex-align: right">
        <el-button v-if="toExamine === 1" plain @click="state.editDialog = true">修改</el-button>
        <el-button v-if="toExamine === 1" type="primary" @click="state.look = true">查看</el-button>
      </div>
    </template>
  </TitleBar>
  <div class="aside-item">
    <div class="title">所属门店：</div>
    <div class="text">{{ data.store ? data.store : '-' }}</div>
  </div>
  <div class="aside-item">
    <div class="title">店长姓名：</div>
    <div class="text">{{ data.storeManager ? data.storeManager : '-' }}</div>
  </div>
  <div class="aside-item">
    <div class="title">联系电话：</div>
    <div class="text">{{ data.btelephone ? data.btelephone : '-' }}</div>
  </div>
  <!-- 修改乙方信息 -->
  <EditBShop
    v-if="state.editDialog"
    :data="data"
    :contract-id="contractId"
    :b-info="state.bInfo"
    @on-close="state.editDialog = false"
    @getDetails="emit('getDetails')"
    @handle-tree="handleTree"
  />
  <!-- 查看 -->
  <LookBInfo v-if="state.look" :party-b-history="state.bInfo.partyBHistory" @on-close="state.look = false" />
</template>
<style lang="scss" scoped>
@import '../../style/index.scss';
</style>
