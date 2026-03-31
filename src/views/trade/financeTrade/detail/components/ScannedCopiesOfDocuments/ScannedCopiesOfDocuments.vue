<!--
 * @Author: bowen
 * @Date: 2023-03-27 13:42:15
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 20:51:44
 * @Description: 文件扫描件
-->
<script setup lang="ts">
import CardVue from './components/Card.vue'
import UploadScanInfoModalVue from '@/views/trade/financeTrade/detail/components/ScannedCopiesOfDocuments/components/UploadScanInfo/UploadScanInfoModal.vue'

import useMessage from '@/hook/useMessage'
import { PERM } from '@/directives/permission/Perm'

import * as api from '@/api/trade/finance/detail/scan'

import { downloadImage } from '@/utils/utils'
import { useInfoStore } from '@/views/trade/financeTrade/detail/store/useInfoStore'
import { useScanInfoStore } from '@/views/trade/financeTrade/detail/store/useScanInfoStore'

const infoStore = useInfoStore()
const scanInfoStore = useScanInfoStore()
const { messageBox } = useMessage()

const UploadScanInfoModal = reactive({
  visible: false,
  title: '上传文件扫描件',
})

// ------------------- checkbox 代码 ----------------------------------
// 是否全选状态
const checkAll = ref(false)
// 半选状态
const isIndeterminate = ref(false)

const selectedNumber = ref(0)

/**
 * @description:点击全选
 * @return {*}
 */
const handleCheckAllChange = () => {
  // 判断列表是否全部都为true
  const isAllTrue = scanInfoStore.info.every((item) => {
    return item.isCheck
  })
  if (isAllTrue) {
    scanInfoStore.info.forEach((item) => {
      item.isCheck = false
    })
    checkAll.value = false
  } else {
    scanInfoStore.info.forEach((item) => {
      item.isCheck = true
    })
    checkAll.value = true
  }
  isIndeterminate.value = false
}

/**
 * @description: 判断状态
 * @return {*}
 */
const handleJudgementStatus = () => {
  // 判断列表里是否有一个为true
  const isSomeTrue = scanInfoStore.info.some((item) => {
    return item.isCheck
  })

  // 判断列表是否全部都为true
  const isAllTrue = scanInfoStore.info.every((item) => {
    return item.isCheck
  })

  if (isAllTrue) {
    checkAll.value = true
    isIndeterminate.value = false
  } else {
    checkAll.value = false
    if (isSomeTrue) {
      isIndeterminate.value = true
    } else {
      isIndeterminate.value = false
    }
  }
}

// 监听列表里的数据改变CheckBox状态
const handleCallBack = (cbData) => {
  // 赋值改变的项
  scanInfoStore.info.forEach((item) => {
    if (item.id === cbData.id) {
      item.isCheck = cbData.isCheck
    }
  })
  handleJudgementStatus()
}

// ------------------- checkbox 代码结束 --------------------------------

/**
 * @description:批量下载
 * @return {*}
 */
const handleBulkDownload = () => {
  scanInfoStore.info.forEach((item, index) => {
    if (item.isCheck) {
      setTimeout(() => {
        downloadImage(item.url, item.fileTypeName + '_' + item.fileSubTypeName)
      }, 1000 * index)
    }
  })
}

/**
 * @description:批量删除
 * @return {*}
 */
const handleBulkDelete = async () => {
  const res = scanInfoStore.info.filter((item) => {
    if (!item.isCheck) {
      return false
    }
    return item.id
  })
  const ids = res.map((i) => i.id)
  await messageBox('批量删除', () => api.deletesData({ ids }), 'warning')

  scanInfoStore.getInfo()
  handleJudgementStatus()
}

const handleTabChange = () => {
  scanInfoStore.getInfo()
}

/**
 * @description:监听选中数量动态改变选中数量
 * @return {*}
 */
watch(
  () => scanInfoStore.info,
  (list) => {
    selectedNumber.value = 0
    list.forEach((item) => {
      if (item.isCheck) {
        selectedNumber.value += 1
      }
    })
  },
  { deep: true },
)

scanInfoStore.params.dealId = infoStore.primaryId

scanInfoStore.getInfo()
</script>

<template>
  <div style="padding: 24px">
    <div>
      <!-- 只能选择 业主/客户 材料扫描件 -->
      <el-button
        v-auth="[scanInfoStore.btnPermCodes, PERM.deal_files_add]"
        @click="UploadScanInfoModal.visible = true"
      >
        上传文件扫描件
      </el-button>
    </div>
    <el-tabs
      v-model="scanInfoStore.params.fileType"
      @tab-change="handleTabChange"
    >
      <el-tab-pane
        v-for="item in scanInfoStore.types"
        :key="item.code"
        :label="item.label"
        :name="item.code"
      >
        <div class="jy-align-center">
          <el-checkbox
            v-model="checkAll"
            :indeterminate="isIndeterminate"
            @change="handleCheckAllChange"
          >
            当前全选
          </el-checkbox>
          <div style="margin-left: 12px; margin-right: 24px">
            以选择{{ selectedNumber }}项
          </div>
          <el-button
            v-auth="['dealFiles:finance:deletes']"
            @click="handleBulkDownload"
            >批量下载</el-button
          >
          <el-button
            v-auth="['dealFiles:finance:deletes']"
            type="primary"
            @click="handleBulkDelete"
            >批量删除</el-button
          >
        </div>
        <el-row :gutter="24" style="margin-top: 24px">
          <el-col
            v-for="item in scanInfoStore.info"
            :key="item.id"
            :xs="24"
            :sm="24"
            :md="12"
            :lg="8"
            :xl="6"
          >
            <CardVue :data="item" @cb="handleCallBack" />
          </el-col>
        </el-row>
      </el-tab-pane>
    </el-tabs>
    <UploadScanInfoModalVue
      :visible="UploadScanInfoModal.visible"
      :title="UploadScanInfoModal.title"
      @close="UploadScanInfoModal.visible = false"
    />
  </div>
</template>

<style lang="scss" scoped></style>
