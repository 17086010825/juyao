<!--
 * @Description: 新增二手合同
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-31 10:20:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-25 15:27:52
-->

<script setup lang="ts">
import { useRouter } from 'vue-router'
import ColumnSelect from '../components/ColumnSelect/index.vue'
import MultipleInput from '../components/MultipleInput/index.vue'
import { useContract } from './hook/useContract'
import LaunchOfOnlineContractingModal from '../detail/components/Contract/components/LaunchOfOnlineContractingModal.vue'
import ContractInfoModal from '@/views/trade/components/ContractInfoModal.vue'
import { useOperation } from './hook/useOperation'
import QianyueCondition from '../../components/QianyueCondition.vue'
import CheckCondition from '../../components/CheckCondition.vue'
import ImageUploadVue from '@/components/ReUpload/ImageUpload.vue'

import UploadScannedCopiesOfContractModal from '../detail/components/Contract/components/UploadScannedCopiesOfContractModal.vue'
import { PERM } from '@/directives/permission/Perm'
const textareaRef = ref()
const pageQuery = useRouter().currentRoute.value.query as any
const contractId = pageQuery?.contractId

const {
  init,
  detailAll,
  getColEnum,
  colEnum,
  contractTemplateText,
  saveContract,
  closeSelect,
  selectComplete,
  dialog,
  openDialog,
  closeDialog,
  submitContract,
  pageType,
  version,
  offLineForm,
  closeMultipleInput,
  multipleInputComplete,
  bindValueList,
} = useContract(pageQuery)

const {
  withdrawHandle,
  printWithoutStampHandle,
  offlineSigningHandle,
  printWithStampHandle,
  terminateSigningHandle,
  viewOriginalContractHandle,
} = useOperation(init, bindValueList)

const canEdit = ref(false)
onMounted(async () => {
  init()
  getColEnum()
})
</script>

<template>
  {{ pageType }}
  <div class="box">
    <div class="flex">
      <div>合同类型：{{ pageQuery.contractTypeName }}</div>
      <div>陪签人{{ pageQuery.chaperoneName }}</div>
      <div>状态：{{ pageQuery.contractStatusName }}</div>
    </div>
    <div class="btns">
      <el-button
        v-if="!canEdit"
        type="primary"
        @click=";(canEdit = true), init()"
        v-auth="[detailAll.butPcPerm, PERM.edit]"
        >编辑</el-button
      >
      <div v-else>
        <el-button
          type=""
          @click=";(canEdit = false), init()"
          v-auth="[detailAll.butPcPerm, PERM.edit]"
          >取消</el-button
        >
        <el-button
          type="primary"
          v-auth="[detailAll.butPcPerm, PERM.edit]"
          @click="saveContract(textareaRef, () => (canEdit = false))"
          >保存</el-button
        >
      </div>
      <el-button
        type="primary"
        @click="submitContract(textareaRef)"
        v-auth="[detailAll.butPcPerm, PERM.submit_check]"
        >提交</el-button
      >
      <el-button
        type="primary"
        @click="printWithoutStampHandle(textareaRef)"
        v-auth="[detailAll.butPcPerm, PERM.printing_without_stamp]"
        >无章打印</el-button
      >
      <el-button
        type="primary"
        @click="openDialog('CompleteTheContractModal', detailAll)"
        v-auth="[detailAll.butPcPerm, PERM.complete_signing]"
        >完成签约</el-button
      >

      <el-button
        type="primary"
        @click="withdrawHandle(contractId, version)"
        v-auth="[detailAll.butPcPerm, PERM.recall]"
        >撤回</el-button
      >
      <el-button
        type="primary"
        v-auth="[detailAll.butPcPerm, PERM.initiate_online_signing]"
        @click="
          openDialog('LaunchOfOnlineContractingModalVue', {
            id: contractId,
            version,
          })
        "
        >发起线上签约</el-button
      >
      <el-button
        type="primary"
        @click="offlineSigningHandle(contractId, version)"
        v-auth="[detailAll.butPcPerm, PERM.offline_signing]"
        >线下签约</el-button
      >
      <el-button
        type="primary"
        @click="printWithStampHandle(contractId, version)"
        v-auth="[detailAll.butPcPerm, PERM.printing_stamp]"
        >有章打印</el-button
      >
      <el-button
        type="primary"
        @click="openDialog('QianyueCondition', detailAll)"
        v-auth="[detailAll.butPcPerm, PERM.see_signing]"
        >查看签约情况</el-button
      >
      <el-button
        type="primary"
        @click="openDialog('CheckCondition', detailAll)"
        v-auth="[detailAll.butPcPerm, PERM.see_check]"
        >查看审核情况</el-button
      >
      <el-button
        type="primary"
        @click="
          openDialog('LaunchOfOnlineContractingModalAgain', {
            id: contractId,
            version,
          })
        "
        v-auth="[detailAll.butPcPerm, PERM.again_initiate_online_signing]"
        >重新发起线上签约</el-button
      >
      <el-button
        type="primary"
        @click="terminateSigningHandle(contractId, version)"
        v-auth="[detailAll.butPcPerm, PERM.abort_signing]"
        >中止签约</el-button
      >
      <el-button
        type="primary"
        @click="viewOriginalContractHandle(detailAll)"
        v-auth="[detailAll.butPcPerm, PERM.check_the_original_contract]"
        >查看合同原件</el-button
      >
      <el-button
        type="primary"
        @click="openDialog('UploadScannedCopiesOfContractModalVue', detailAll)"
        v-auth="[detailAll.butPcPerm, PERM.upload_the_original_contract]"
        >上传合同扫描件</el-button
      >
      <el-button
        type="primary"
        @click="openDialog('contractUpdate', detailAll)"
        v-auth="[detailAll.butPcPerm, PERM.alteration]"
        >变更</el-button
      >
      <el-button
        type="primary"
        v-auth="[detailAll.butPcPerm, PERM.cancellation_of_contract]"
        @click="openDialog('contractBreak', detailAll)"
        >解约</el-button
      >
    </div>

    <!-- 解约 -->
    <div v-if="pageType === 'breakOff'">
      <section class="section">
        <div class="title-box">
          <div class="title-bar" />
          <div class="title">合同基本信息</div>
        </div>
        <el-form class="ml-30px mt-10px" label-width="100px">
          <el-row>
            <el-col :span="8">
              <el-form-item label="主体合同">
                {{ '二手合同' }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                label="签约完成后是否自动关闭交易"
                label-width="auto"
              >
                <el-radio-group>
                  <el-radio>是</el-radio>
                  <el-radio>否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="解约原因">
            <el-input
              type="textarea"
              class="w-500px"
              placeholder="请填写解约原因"
            />
          </el-form-item>
          <el-form-item label="陪签人">
            <el-select placeholder="前选择陪签人">
              <el-option
                v-for="item in []"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-form>
      </section>
    </div>
    <!-- 变更 -->
    <div v-if="pageType === 'change'">
      <section class="section">
        <div class="title-box">
          <div class="title-bar" />
          <div class="title">合同基本信息</div>
        </div>
        <el-form class="ml-30px mt-10px" label-width="100px">
          <el-form-item label="主体合同">
            {{ '二手合同' }}
          </el-form-item>
          <el-form-item label="变更原因">
            <el-input
              type="textarea"
              class="w-500px"
              placeholder="请填写变更原因"
            />
          </el-form-item>
          <el-form-item label="陪签人">
            <el-select placeholder="前选择陪签人">
              <el-option
                v-for="item in []"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-form>
      </section>
    </div>
    <!-- 合同部分 -->
    <section class="section" v-if="detailAll.draftMethod === 1">
      <div class="title-box">
        <div class="title-bar" />
        <div class="flex-grow">起草合同</div>
      </div>
      <div style="border-bottom: 1px solid #eee" />
      <div class="template-box relative">
        <div v-if="!canEdit" class="absolute w-full h-full left-0 top-0" />
        <div
          style="line-height: 28px"
          ref="textareaRef"
          class="contractNew"
          id="contractNew"
          v-html="contractTemplateText"
        />
      </div>
    </section>
    <!-- 线下签约 -->
    <div v-if="detailAll.draftMethod === 2" class="section mt-20px h-full">
      <ImageUploadVue
        :disabled="!canEdit"
        :img-list="offLineForm.uploadUrl"
        @upload="(data) => (offLineForm.uploadUrl = data)"
        file-type="second_deal"
        suggest-size-label="请上传已完成签字盖章的合同扫描件;支持格式:jpg、jpeg、png、gif"
      />
    </div>

    <!-- 选择字段 -->
    <ColumnSelect
      v-if="dialog['selectColumnInput']"
      :row="dialog['row']"
      :colEnum="colEnum"
      @close="closeSelect"
      @complete="selectComplete"
    />

    <!-- 输入字段多选 -->
    <MultipleInput
      v-if="dialog['multipleInput']"
      :row="dialog['row']"
      @close="closeMultipleInput"
      @complete="multipleInputComplete"
    />
    <!-- 发起线上签约 -->
    <LaunchOfOnlineContractingModal
      v-if="dialog['LaunchOfOnlineContractingModalVue']"
      :model-value="true"
      title="发起线上签约"
      :row="dialog['row']"
      @close="closeDialog('LaunchOfOnlineContractingModalVue'), init()"
    />
    <LaunchOfOnlineContractingModal
      v-if="dialog['LaunchOfOnlineContractingModalAgain']"
      :model-value="true"
      title="重新发起线上签约"
      :row="dialog['row']"
      :type="1"
      @close="closeDialog('LaunchOfOnlineContractingModalAgain'), init()"
    />
    <ContractInfoModal
      v-if="dialog['contractUpdate']"
      @close="closeDialog('contractUpdate')"
      title="变更合同"
      :id="pageQuery?.contractId"
      :visible="true"
      type="update"
      :row="dialog['row']"
    />
    <ContractInfoModal
      v-if="dialog['contractBreak']"
      @close="closeDialog('contractBreak')"
      title="解约合同"
      :id="pageQuery?.contractId"
      :visible="true"
      :row="dialog['row']"
      type="break"
    />

    <UploadScannedCopiesOfContractModal
      v-if="dialog['CompleteTheContractModal']"
      :model-value="true"
      :row="dialog['row']"
      :title="'完成签约'"
      @close="closeDialog('CompleteTheContractModal'), init()"
    />
    <UploadScannedCopiesOfContractModal
      v-if="dialog['UploadScannedCopiesOfContractModalVue']"
      :model-value="true"
      :row="dialog['row']"
      :title="'上传合同扫描件'"
      @close="closeDialog('UploadScannedCopiesOfContractModalVue'), init()"
    />
    <QianyueCondition
      v-if="dialog['QianyueCondition']"
      :row="dialog['row']"
      :title="'签约情况'"
      @close="closeDialog('QianyueCondition')"
    />

    <CheckCondition
      v-if="dialog['CheckCondition']"
      :row="dialog['row']"
      :title="'审核情况'"
      @close="closeDialog('CheckCondition')"
    />
  </div>
</template>

<style lang="scss" scoped>
.box {
  background-color: #fff;
  .section {
    padding: 0 20px;
    width: 100%;
    .title-box {
      display: flex;
      height: 50px;
      align-items: center;
      gap: 10px;
      .title-bar {
        width: 6px;
        height: 24px;
        background-color: rgba(42, 209, 152, 1);
      }
      .title {
        color: rgba(38, 50, 56, 1);
        font-size: 16px;
        font-family: Roboto;
      }
    }
    .template-box {
      width: 840px;
      margin: 0 auto;
    }
    .contractNew {
      min-height: 1131px;
      margin: 0 auto;
      padding: 20px;
      width: 840px;
      // height: 700px;
      // overflow: auto;
      background-color: #fff;
    }
  }
}
:deep() {
  .HEZHONGINPUT:empty::before {
    content: attr(placeholder);
  }
  .required::-webkit-input-placeholder {
    /* WebKit, Blink, Edge */
    color: #eee;
  }
  .required::-moz-placeholder {
    /* Mozilla Firefox 4 to 18 */
    color: #eee;
  }
  .required::-moz-placeholder {
    /* Mozilla Firefox 19+ */
    color: #eee;
  }
  .required:-ms-input-placeholder {
    /* Internet Explorer 10-11 */
    color: #eee;
  }
}
.btns {
  display: flex;
  flex-wrap: wrap;
  > * {
    margin-left: 20px;
    margin-top: 10px;
  }
}
</style>
