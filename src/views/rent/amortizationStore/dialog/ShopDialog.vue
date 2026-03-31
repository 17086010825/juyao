<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-28 16:47:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-29 16:01:51
 * @FilePath: \juyao-platform\src\views\rent\amortizationStore\dialog\ShopDialog.vue
 * @Description: 摊销门店管理-调店
-->
<script lang="ts" setup>
import { exchangeShop } from '@/api/shopRent'
import TypeDialogVue from './TypeDialog.vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  // 父级信息
  changeShop: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['close', 'getList'])
const state = reactive({
  visible: true,
  time: '',
  type: '合同编号',
  input: '',
  typeDialog: false,
  shopInfo: {},
  subInfo: {},
  flagKeep: 0,
  subLoading: false,
})
const disabledDate = (time) => {
  return time.getTime() < Date.now() - 3600 * 1000 * 24
}

const shopClose = () => {
  emit('close')
}
// 选择类型
const selectType = (type) => {
  if (type) {
    state.type = '门店信息'
    state.typeDialog = true
  } else {
    state.type = '合同编号'
    state.typeDialog = true
  }
  state.shopInfo = { time: state.time, changeShop: props.changeShop }
}

// 获取类型详情
const getTypeName = (e) => {
  console.log('提交信息', e)
  state.input = e.showName
  state.subInfo = e
}

const commit = () => {
  state.subInfo.flagKeep = state.flagKeep
  exchangeShop(state.subInfo).then((res) => {
    state.subLoading = true
    if (res.code === 200) {
      state.subLoading = false
      ElMessage.success('调店成功')
      state.visible = false
      shopClose()
      emit('getList')
    }
  })
}
</script>
<template>
  <div>
    <el-dialog v-model="state.visible" title="调店" :before-close="shopClose" width="450px">
      <div v-if="state.time" class="but-box">
        <el-button type="success" @click="selectType(0)">选择合同</el-button>
        <el-button type="success" @click="selectType(1)">选择门店</el-button>
      </div>
      <div class="radio">
        保留原址：
        <el-radio-group v-model="state.flagKeep">
          <el-radio :label="0">否</el-radio>
          <el-radio :label="1">是</el-radio>
        </el-radio-group>
      </div>

      调店时间：
      <el-date-picker
        v-model="state.time"
        class="date"
        type="date"
        value-format="YYYY-MM-DD"
        placeholder="请选择"
        :disabled-date="disabledDate"
      />

      <div class="input-box">
        <div class="type">{{ state.type }}：</div>
        <el-input v-model="state.input" disabled placeholder="请输入内容" />
      </div>

      <template #footer>
        <el-button @click="shopClose">取消</el-button>
        <el-button type="primary" :loading="state.subLoading" @click="commit">确定 </el-button>
      </template>
    </el-dialog>
    <!-- 选择调店类型 -->
    <TypeDialogVue
      v-if="state.typeDialog"
      :data="state.shopInfo"
      :type="state.type"
      @onClose="state.typeDialog = false"
      @getTypeName="getTypeName"
    />
  </div>
</template>
<style scoped lang="scss">
.but-box {
  margin-bottom: 15px;
}
.radio {
  margin-bottom: 15px;
}
.input-box {
  display: flex;
  align-items: center;
  margin-top: 15px;
  margin-bottom: 20px;
  .type {
    width: 96px;
  }
}
.footer {
  margin-top: 40px;
  text-align: right;
  padding-right: 20px;
}
</style>
