<!--
 * @Author: bowen
 * @Date: 2022-10-12 09:13:22
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-31 08:43:33
 * @Description: 佣金规则
-->
<script setup lang="ts">
import CompanyRuleVue from './components/CompanyRule/CompanyRule.vue'
import ShopRuleVue from './components/ShopRule/ShopRule.vue'

import { useInfoStore } from '@/views/house/newHouse/detail/store/useInfoStore'
import { useCompanyRuleStore } from './components/CompanyRule/store/useCompanyRuleStore'

import SetModalVue from './components/SetModal/index.vue'
import { authFn } from '@/directives'

const infoStore = useInfoStore()
const companyRuleStore = useCompanyRuleStore()

defineProps({
  id: { type: String },
  hideEditBtn: Boolean,
})

const setModal = reactive({
  visible: false,
  data: new Map(),
  title: '设置垫佣规则',
})

const activeName = ref('CompanyRule')

const tabPane = [
  {
    id: 0,
    label: '公司规则',
    name: 'CompanyRule',
    component: CompanyRuleVue,
  },
  {
    id: 1,
    label: '门店规则',
    name: 'ShopRule',
    component: ShopRuleVue,
  },
]

const authTab = () => {
  const companyRuleIndex = tabPane.findIndex((i) => i.name === 'CompanyRule')
  const shopRuleIndex = tabPane.findIndex((i) => i.name === 'ShopRule')
  tabPane.forEach((i) => {
    if (
      i.name === 'CompanyRule' &&
      !authFn('houseNewsCommissionRuleCompany:list')
    ) {
      tabPane.splice(companyRuleIndex, 1)
    }

    if (
      i.name === 'ShopRule' &&
      !authFn('houseNewsCommissionRuleCompany:store:list')
    ) {
      tabPane.splice(shopRuleIndex, 1)
    }
  })
  activeName.value = tabPane.length ? tabPane[0].name : ''
}

/**
 * @description: 设置
 * @return {*}
 */
const handleSet = () => {
  setModal.visible = true
  setModal.data.set('advance', infoStore.houseInfo.advancePayment)
  setModal.data.set('advanceRate', infoStore.houseInfo.advancePaymentRate)
  setModal.data.set('houseId', infoStore.houseInfo.id)
}

authTab()
onMounted(() => {
  companyRuleStore.houseId = infoStore.houseInfo.id
  companyRuleStore.getAdvanceRule()
})
</script>

<template>
  <div style="position: relative">
    <el-tabs
      v-model="activeName"
      type="card"
      style="width: 100%; padding-right: 0"
    >
      <el-tab-pane
        v-for="item in tabPane"
        :key="item.id"
        :label="item.label"
        :name="item.name"
        style="margin-top: 12px"
      >
        <template v-if="item.name === activeName">
          <component
            :is="item.component"
            :id="id"
            :hide-edit-btn="hideEditBtn"
          />
        </template>
      </el-tab-pane>
    </el-tabs>
    <div v-if="activeName === 'CompanyRule'" class="tools">
      <div style="margin-right: 36px">
        是否开启垫佣：{{
          companyRuleStore.advanceData.advance === 1 ? '是' : '否'
        }}
      </div>
      <div
        v-if="companyRuleStore.advanceData.advance"
        style="margin-right: 36px"
      >
        垫佣利率：{{ companyRuleStore.advanceData.advanceRate }}%
      </div>
      <el-link v-if="!hideEditBtn" type="primary" @click="handleSet"
        >设置</el-link
      >
    </div>
  </div>
  <SetModalVue
    :visible="setModal.visible"
    :data="setModal.data"
    :title="setModal.title"
    @close="setModal.visible = false"
    @after-modal-submit="
      () => {
        setModal.visible = false
        companyRuleStore.getAdvanceRule()
      }
    "
  />
</template>

<style lang="scss" scoped>
.tools {
  position: absolute;
  right: 0;
  top: 0;
}
</style>
