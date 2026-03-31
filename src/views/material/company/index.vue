<!--
 * @Description: 装修-工程资料
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2021-12-27 08:41:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-18 16:04:18
-->
<template>
  <div v-loading="loading">
    <TitleBar><template #title>公司资料</template></TitleBar>
    <div class="content-box">
      <el-button type="primary" @click="onEdit">{{ companyId ? '编辑' : '新增' }}</el-button>
      <div class="field-wrap">
        <label class="wrap-label">公司名称:</label>
        <div>{{ companyName || '-' }}</div>
      </div>
      <div class="field-wrap">
        <label class="wrap-label">营业执照:</label>
        <ImageViewer v-if="businessLicenseUrls.length" :img-list="businessLicenseUrls" />
      </div>
      <div class="field-wrap">
        <label class="wrap-label">质保单:</label>
        <ImageViewer v-if="qualityPolicyUrls.length" :img-list="qualityPolicyUrls" />
      </div>
    </div>

    <!-- 新增&&修改 -->
    <EditCompanyDialog
      v-if="editCompanyDialog"
      :type="dialogType"
      :data="dialogData"
      @determine=";(editCompanyDialog = false), getDetail()"
      @cancel="editCompanyDialog = false"
    />
  </div>
</template>

<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import EditCompanyDialog from '../components/dialog/EditCompanyDialog.vue'
import * as api from '@/api/renovation'

const data = reactive({
  companyId: '',
  companyName: '',
  businessLicenseUrls: [],
  qualityPolicyUrls: [],
  detailData: {},
  dialogData: {},
  dialogType: '',
  editCompanyDialog: false,
})
const {
  companyId,
  companyName,
  businessLicenseUrls,
  qualityPolicyUrls,
  detailData,
  dialogData,
  dialogType,
  editCompanyDialog,
} = toRefs(data)

function onCreated() {
  getDetail()
}
onCreated()

async function getDetail() {
  const res = await api.getCompanyDetail()
  const { companyName = '', businessLicense = '', qualityPolicy = '', id = '' } = res.data || {}
  data.companyName = companyName
  data.businessLicenseUrls = businessLicense.split(',').map((v) => ({ imageUrl: v }))
  data.qualityPolicyUrls = qualityPolicy.split(',').map((v) => ({ imageUrl: v }))
  data.companyId = id
  data.detailData = res.data || {}
}

function onEdit() {
  data.dialogType = data.companyId ? 'edit' : 'add'
  data.dialogData = data.detailData
  data.editCompanyDialog = true
}
</script>

<style scoped lang="scss">
.content-box {
  padding: 0 40px;
  .field-wrap {
    font-size: 14px;
    display: flex;
    padding: 30px 0px;
    .wrap-label {
      width: 70px;
      text-align: right;
    }
  }
}
</style>
