<!--
 * @Author: bowen
 * @Date: 2023-02-06 18:36:21
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 21:36:45
 * @Description: 交接单
-->
<script setup lang="ts">
import * as api from '@/api/trade/secondHand/detail/index'

import ImageUpload from '@/components/ReUpload/ImageUpload.vue'
import TradeCardVue from '@/views/trade/components/TradeCard.vue'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

import noContentIcon from '@/assets/no_content.png'
import { ElMessage } from 'element-plus'
import { PERM } from '@/directives/permission/Perm'
import useMessage from '@/hook/useMessage'

const infoStore = useInfoStore()
const { messageBox } = useMessage()

const submitLoading = ref(false)
const modal = reactive({
  visible: false,
})

const imgUrls = ref([])

const handleUpload = (e) => {
  imgUrls.value = e
}

const handleSubmit = async () => {
  submitLoading.value = true
  try {
    await api.uploadHandoverSlip({
      dealId: infoStore.primaryId,
      urlList: imgUrls.value,
    })
    ElMessage.success('上传成功!')
    modal.visible = false
    infoStore.getInfo()
  } catch (error) {
  } finally {
    submitLoading.value = false
  }
}

const handleWithDrawn = (id) => {
  messageBox('撤回', () => api.withDrawnHandoverSlip({ id }), 'warning').then(
    () => {
      infoStore.getInfo()
    },
  )
}
</script>

<template>
  <TradeCardVue
    title="交接单"
    type="add"
    :color-type="
      infoStore.tradeInfoOverView.dealFilesList ? 'success' : 'warning'
    "
    :perm="['noPerm']"
  >
    <template #sub>
      <div v-if="infoStore.tradeInfoOverView.dealFilesList" class="title_tag">
        {{
          infoStore.tradeInfoOverView.dealFilesList[0]?.checkStatusName ?? ''
        }}
      </div>
    </template>
    <div
      v-if="infoStore.tradeInfoOverView.dealFilesList"
      class="jy-justify-evenly jy-align-end"
    >
      <el-image
        :src="infoStore.tradeInfoOverView.dealFilesList[0].url"
        :previewSrcList="[infoStore.tradeInfoOverView.dealFilesList[0].url]"
        style="height: 200px; padding: 12px"
      />
      <el-button
        v-auth="[
          infoStore.tradeInfoOverView.dealFilesList[0].butPcPerm,
          PERM.recall,
        ]"
        type="warning"
        plain
        style="margin-bottom: 12px"
        @click="handleWithDrawn(infoStore.primaryInfo.handoverId)"
        >撤回</el-button
      >
    </div>
    <div v-else class="jy-flex-col jy-align-center">
      <img :src="noContentIcon" class="no_content" />
      <el-button
        v-auth="[infoStore.tradeInfoOverView.dealFilesPerm, PERM.add]"
        type="primary"
        plain
        round
        class="btn"
        @click="modal.visible = true"
        >去添加</el-button
      >
    </div>
  </TradeCardVue>
  <el-dialog v-model="modal.visible" title="上传交接单">
    <ImageUpload
      file-type="second_deal"
      :img-list="imgUrls"
      :max="1"
      @upload="handleUpload"
    />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="modal.visible = false">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.title_tag {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 20px;
  background: #d9d9d9;
  border-radius: 1px;
  font-size: 12px;
  font-weight: 400;
  color: #1f2329;
  margin-left: 8px;
}

.no_content {
  width: 100px;
  height: 80px;
  margin: 7px 0 6px;
}
.btn {
  width: 120px;
  margin-bottom: 16px;
}
:deep(.el-button.is-round) {
  border-radius: var(--el-border-radius-round);
}
</style>
