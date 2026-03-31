<!--
 * @Description: 证明材料
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-24 09:05:39
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-10 19:46:24
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
import UploadProveDialog from '@/views/personnel/management/archives/dialog/UploadProveDialog.vue'
import useDialog from '@/hook/useDialog'
import { downloadImage } from '@/utils/utils'
const { dialog, openDialog, closeDialog } = useDialog()
const { editArchivesState, initEnums, enumMap, getProveList, requestDeleteProve } = useEditArchivesStore()

// 材料类型
const evidenceType = ref(null)
const route = useRoute()
const proveId = computed(() => {
  return `${route.params.id}`
})
const proveList = computed(() => {
  const formatList = editArchivesState.proveList.map((v) => ({
    ...v,
    id: v.id,
    url: v.evidenceFilePath,
    flagMany: false,
  }))
  return evidenceType.value ? formatList.filter((v) => v.evidenceType === evidenceType.value) : formatList
})

const handleSubmitProveDialog = () => {
  closeDialog('uploadProveDialog')
  getProveList(`${route.params.id}`)
}

const handleDownloadImage = (row) => {
  console.log('row:::', row)
}

const handleProveDelete = (row) => {
  ElMessageBox.confirm('确认删除该证明吗?', '删除', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await requestDeleteProve(row.proveId, row.version)
      ElMessage.success('操作成功!')
      getProveList(proveId.value)
    })
    .catch()
}

const init = () => {
  initEnums()
  if (route.params.id) {
    getProveList(`${route.params.id}`)
  }
}

init()
</script>

<template>
  <div class="prove-info-box">
    <div class="header">
      <div class="box-search">
        <div class="inline-item">
          <span class="item-label">材料类型:</span>
          <el-select v-model="evidenceType" placeholder="请选择材料类型" style="width: 300px">
            <el-option label="全部" value="" />
            <el-option
              v-for="item in enumMap['StaffScienceTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </div>
        <el-button v-if="proveList.length < 20" type="default" @click="openDialog('uploadProveDialog')"
          >上传图片</el-button
        >
        <span class="tip">支持扩展名.jpg .png 文件大小:2M以内,最多20张</span>
      </div>
    </div>
    <div class="box-list">
      <ImageViewer
        v-for="item in proveList"
        :key="item.id"
        :img-list="[item]"
        :width="200"
        :height="160"
        :has-delete="true"
        @delete="handleProveDelete"
      >
        <template #footer="{ row }">
          <span>{{ row.evidenceTitle || '-' }}</span>
        </template>
        <template #download="{ row }">
          <span class="download-img" @click="downloadImage(row.url, '证明材料.png')">下载图片</span>
        </template>
      </ImageViewer>
    </div>

    <!-- 上传证明材料 -->
    <UploadProveDialog
      v-if="dialog[`uploadProveDialog`]"
      :id="proveId"
      @close="closeDialog('uploadProveDialog')"
      @submit="handleSubmitProveDialog"
    />
  </div>
</template>

<style lang="scss" scoped>
.prove-info-box {
  background-color: #fff;
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    .box-btn {
      display: flex;
      justify-content: flex-end;
      padding-right: 2px;
      padding-bottom: 10px;
    }
    .box-search {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      .inline-item {
        font-size: 14px;
        padding-right: 20px;
        .item-label {
          padding-right: 10px;
        }
      }
      .tip {
        color: #f44336;
        font-size: 14px;
        padding-left: 10px;
      }
    }
  }
  .box-list {
    display: flex;
    gap: 10px;
    align-items: center;
    justify-content: flex-start;
    flex-wrap: wrap;
    .download-img {
      display: inline-block;
      padding-top: 2px;
    }
  }

  // 已回显的数据也是高亮展示
  :deep(.el-radio__input.is-disabled.is-checked .el-radio__inner) {
    border-color: #409eff !important;
    background-color: #409eff !important;
  }
  // 已回显的数据也是高亮展示
  :deep(.el-radio__input.is-disabled + span.el-radio__label) {
    color: #409eff !important;
  }

  // 已回显的数据也是高亮展示
  :deep(.el-input.is-disabled .el-input__inner) {
    color: #606266 !important;
    -webkit-text-fill-color: inherit !important;
  }
  // 去除image-upload的下边距
  :deep(.jy-image-upload-wrapper .upload-wrap) {
    margin: 0;
  }
}
</style>
