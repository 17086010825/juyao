<!--
 * @Author: bowen
 * @Date: 2023-02-02 16:08:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-10 11:30:00
 * @Description: 合同管理
-->
<script setup lang="ts">
import AddContractModalVue from '@/views/trade/components/ContractInfoModal.vue'
import CompleteTheContractModalVue from '@/views/trade/limitTime/detail/components/Contract/components/CompleteTheContractModal.vue'
import UploadScannedCopiesOfContractModalVue from '@/views/trade/limitTime/detail/components/Contract/components/UploadScannedCopiesOfContractModal.vue'
import LaunchOfOnlineContractingModalVue from '@/views/trade/limitTime/detail/components/Contract/components/LaunchOfOnlineContractingModal.vue'

import { useJump } from '@/hook'
import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
import { useContractStore } from '@/views/trade/limitTime/detail/store/useContractStore'
const contractStore = useContractStore()
const infoStore = useInfoStore()
const { jumpQuery } = useJump()

const AddContractModal = reactive<{
  visible: boolean
  title: string
  type: 'add' | 'edit' | 'discharge'
  id: string
}>({
  visible: false,
  title: '新增合同',
  type: 'add',
  id: '',
})

const CompleteTheContractModal = reactive({
  visible: false,
  title: '完成签约',
})
const UploadScannedCopiesOfContractModal = reactive({
  visible: false,
  title: '上传合同扫描件',
})
const LaunchOfOnlineContractingModal = reactive({
  visible: false,
  title: '发起线上签约',
})

const handleShowContract = (type: 'add' | 'edit' | 'discharge') => {
  AddContractModal.id = infoStore.primaryId
  AddContractModal.type = type
  AddContractModal.visible = true
}
contractStore.getList()
</script>

<template>
  <div style="padding: 24px">
    <div class="jy-justify-end" style="margin-bottom: 24px">
      <el-button color="#3370ff" @click="handleShowContract('add')"
        >新增合同</el-button
      >
    </div>
    <el-table :data="contractStore.list" row-key="id" border default-expand-all>
      <el-table-column prop="dealCode" label="合同编号" />
      <el-table-column prop="contractTypeName" label="合同类型" />
      <el-table-column prop="contractPropertyName" label="性质" />
      <el-table-column prop="makerDate" label="创建时间" />
      <el-table-column prop="contractStatusName" label="状态" />
      <el-table-column prop="signTypeName" label="签约方式" />
      <el-table-column label="操作">
        <template #default="{ row }">
          <!-- TODO: 操作等 @东宇 出hook 直接调用 -->
          <div class="jy-table-operator-box">
            <el-link
              type="primary"
              @click="
                jumpQuery('tradeSecondHandHouseContractNew', {
                  contractId: row.id,
                  pageType: 'preview',
                  contractTypeName: row.contractTypeName,
                  chaperoneName: row.chaperoneName,
                  contractStatusName: row.contractStatusName,
                })
              "
              >预览</el-link
            >
            <el-link
              type="primary"
              @click="
                jumpQuery('tradeSecondHandHouseContractNew', {
                  contractId: row.id,
                  pageType: 'edit',
                })
              "
              >编辑</el-link
            >
            <el-link type="primary">提交审核</el-link>
            <el-link type="primary">无章打印</el-link>
            <el-link type="primary">删除</el-link>
            <el-link type="primary">撤回</el-link>
            <el-link type="primary">查看审核情况</el-link>
            <el-link type="primary">查看审核情况</el-link>
            <el-link
              type="primary"
              @click="LaunchOfOnlineContractingModal.visible = true"
              >发起线上签约</el-link
            >
            <el-link type="primary">线下签约</el-link>
            <el-link type="primary">重新发起线上签约</el-link>
            <el-popover placement="right" :width="400" trigger="click">
              <template #reference>
                <el-link type="primary">查看签约情况</el-link>
              </template>
              123
            </el-popover>
            <el-link type="primary">中止签约</el-link>
            <el-link
              type="primary"
              @click="CompleteTheContractModal.visible = true"
              >完成签约</el-link
            >
            <el-link type="primary">有章打印</el-link>
            <el-link type="primary">转为线上签约</el-link>
            <el-link type="primary">查看合同原件</el-link>
            <el-link type="primary" @click="handleShowContract('edit')"
              >变更</el-link
            >
            <el-link type="primary" @click="handleShowContract('discharge')"
              >解约</el-link
            >
            <el-link
              type="primary"
              @click="UploadScannedCopiesOfContractModal.visible = true"
              >上传合同扫描件</el-link
            >
          </div>
        </template>
      </el-table-column>
    </el-table>
    <AddContractModalVue
      :model-value="AddContractModal.visible"
      :title="AddContractModal.title"
      :type="AddContractModal.type"
      :id="AddContractModal.id"
      @close="AddContractModal.visible = false"
    />
    <CompleteTheContractModalVue
      :model-value="CompleteTheContractModal.visible"
      :title="CompleteTheContractModal.title"
      @close="CompleteTheContractModal.visible = false"
    />
    <UploadScannedCopiesOfContractModalVue
      :model-value="UploadScannedCopiesOfContractModal.visible"
      :title="UploadScannedCopiesOfContractModal.title"
      @close="UploadScannedCopiesOfContractModal.visible = false"
    />
    <LaunchOfOnlineContractingModalVue
      :model-value="LaunchOfOnlineContractingModal.visible"
      :title="LaunchOfOnlineContractingModal.title"
      @close="LaunchOfOnlineContractingModal.visible = false"
    />
  </div>
</template>

<style lang="scss" scoped></style>
