<!--
 * @Author: bowen
 * @Date: 2023-02-02 16:08:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-20 16:57:13
 * @Description: 合同管理
-->
<script setup lang="ts">
import AddContractModalVue from '@/views/trade/components/ContractInfoModal.vue'
import CompleteTheContractModalVue from '@/views/trade/secondHandHouseTrade/detail/components/Contract/components/CompleteTheContractModal.vue'
import UploadScannedCopiesOfContractModalVue from '@/views/trade/secondHandHouseTrade/detail/components/Contract/components/UploadScannedCopiesOfContractModal.vue'
import LaunchOfOnlineContractingModalVue from '@/views/trade/secondHandHouseTrade/detail/components/Contract/components/LaunchOfOnlineContractingModal.vue'

import { useJump } from '@/hook'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import { useOperation } from '@/views/trade/secondHandHouseTrade/new/hook/useOperation'
import { useContractStore } from '@/views/trade/secondHandHouseTrade/detail/store/useContractStore'
import { PERM } from '@/directives/permission/Perm'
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
const { submitContract, deleteContract, printWithStampHandle } = useOperation(
  contractStore.getList,
)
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
              v-auth="[row.butPcPerm, PERM.edit]"
              >编辑</el-link
            >
            <!-- <el-link
              v-auth="[row.butPcPerm, PERM.submit_check]"
              type="primary"
              @click="submitContract(row)"
              >提交</el-link
            > -->
            <!-- <el-link
              type="primary"
              v-auth="[row.butPcPerm, PERM.printing_without_stamp]"
              >无章打印</el-link
            > -->
            <el-link
              @click="deleteContract(row)"
              type="danger"
              v-auth="[row.butPcPerm, PERM.delete]"
              >删除</el-link
            >
            <el-link type="primary" v-auth="[row.butPcPerm, PERM.recall]"
              >撤回</el-link
            >
            <el-link type="primary" v-auth="[row.butPcPerm, PERM.see_check]"
              >查看审核情况</el-link
            >
            <el-link
              type="primary"
              v-auth="[row.butPcPerm, PERM.initiate_online_signing]"
              @click="LaunchOfOnlineContractingModal.visible = true"
              >发起线上签约</el-link
            >
            <el-link
              type="primary"
              v-auth="[row.butPcPerm, PERM.offline_signing]"
              >线下签约</el-link
            >
            <el-link
              type="primary"
              v-auth="[row.butPcPerm, PERM.again_initiate_online_signing]"
              >重新发起线上签约</el-link
            >
            <el-popover placement="right" :qqwidth="400" trigger="click">
              <template #reference>
                <el-link
                  type="primary"
                  v-auth="[row.butPcPerm, PERM.see_signing]"
                  >查看签约情况</el-link
                >
              </template>
            </el-popover>
            <el-link type="primary" v-auth="[row.butPcPerm, PERM.abort_signing]"
              >中止签约</el-link
            >
            <el-link
              type="primary"
              v-auth="[row.butPcPerm, PERM.complete_signing]"
              @click="CompleteTheContractModal.visible = true"
              >完成签约</el-link
            >
            <el-link
              type="primary"
              @click="printWithStampHandle(row.id)"
              v-auth="[row.butPcPerm, PERM.printing_stamp]"
              >有章打印</el-link
            >
            <el-link type="primary">转为线上签约</el-link>
            <el-link
              type="primary"
              v-auth="[row.butPcPerm, PERM.check_the_original_contract]"
              >查看合同原件</el-link
            >
            <el-link
              v-auth="[row.butPcPerm, PERM.alteration]"
              type="primary"
              @click="handleShowContract('edit')"
              >变更</el-link
            >
            <el-link
              type="primary"
              @click="handleShowContract('discharge')"
              v-auth="[row.butPcPerm, PERM.cancellation_of_contract]"
              >解约</el-link
            >
            <el-link
              type="primary"
              v-auth="[row.butPcPerm, PERM.upload_the_original_contract]"
              @click="UploadScannedCopiesOfContractModal.visible = true"
              >上传合同扫描件</el-link
            >
          </div>
        </template>
      </el-table-column>
    </el-table>
    <AddContractModalVue
      v-if="AddContractModal.visible"
      :model-value="AddContractModal.visible"
      :title="AddContractModal.title"
      :type="AddContractModal.type"
      :id="AddContractModal.id"
      @close="AddContractModal.visible = false"
    />
    <CompleteTheContractModalVue
      v-if="CompleteTheContractModal.visible"
      :model-value="CompleteTheContractModal.visible"
      :title="CompleteTheContractModal.title"
      @close="CompleteTheContractModal.visible = false"
    />
    <UploadScannedCopiesOfContractModalVue
      v-if="UploadScannedCopiesOfContractModal.visible"
      :model-value="UploadScannedCopiesOfContractModal.visible"
      :title="UploadScannedCopiesOfContractModal.title"
      @close="UploadScannedCopiesOfContractModal.visible = false"
    />
    <LaunchOfOnlineContractingModalVue
      v-if="LaunchOfOnlineContractingModal.visible"
      :model-value="LaunchOfOnlineContractingModal.visible"
      :title="LaunchOfOnlineContractingModal.title"
      @close="LaunchOfOnlineContractingModal.visible = false"
    />
  </div>
</template>

<style lang="scss" scoped></style>
