<!--
 * @Description: 楼盘字典纠错：新增&编辑
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-17 14:16:44
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-31 09:33:01
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { isLoading as loading } from '@/utils/http'
import useDialog from '@/hook/useDialog'
import { findTreeNode } from '@/utils/utils'
import useCheckBuildingErrorDialog from '@/views/house/errorCorrection/hook/useCheckBuildingErrorDialog'
import VillageMapDialog from '@/views/house/second/list/dialog/VillageMapDialog.vue'
import VideoUpload from '@/components/ReUpload/VideoUpload.vue'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  type: {
    type: String as PropType<'add' | 'edit'>,
    required: true,
  },
  listId: {
    type: String,
    default: null,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive({
  id: null,
  // 来源： 0：楼盘字典 1：手动选小区
  source: 0,
  // 区域
  area: [],
  // 小区名称
  nameVillage: null,
  // 小区编码
  codeVillage: null,
  // 小区地址
  villageAddress: null,
  // 经度
  coordX: null,
  // 纬度
  coordY: null,
  // 座栋号
  tungName: null,
  // 单元号
  unitName: null,
  // 房号
  houseName: null,
  // 详情说明
  details: null,
  // 图片
  imageUrls: [],
  // 视频
  videoUrl: null,
  // 版本号
  version: null,
})
const { dialog, openDialog, closeDialog } = useDialog()
const {
  initForm,
  handleFormatAreaData,
  handleSubmitVillageMap,
  requestAddCheckBuildingError,
  requestUpdateCheckBuildingError,
} = useCheckBuildingErrorDialog(formState, openDialog, closeDialog)

const closeCheckBuildingErrorDialog = () => {
  emits('close')
}

// 合同图片
const handleUpload = (imgList) => {
  formState.imageUrls = imgList
}

// 获取视频地址
const getVideoUrl = (url) => {
  console.log('🚀 ~ file: AddDialog.vue:42 ~ getVideoUrl ~ url', url)
  formState.videoUrl = url
}

// 前端根据codeVillage回显默认小区
const handleFindTungRealTime = (tree) => {
  if (props.type === 'edit') {
    const treeNode = findTreeNode(tree, formState.codeVillage, 'code')
    if (treeNode) {
      // 区域回显
      if (treeNode.regionCode || treeNode.areaCode || treeNode.code) {
        formState.area = [treeNode.regionCode, treeNode.areaCode, treeNode.code]
      }
    }
    console.log(
      `%c formState.area::::`,
      `background: #222; color: #bada55`,
      formState.area,
    )
  }
}

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      if (props.type === 'add') {
        requestAddCheckBuildingError(formState, emits)
      } else {
        requestUpdateCheckBuildingError(formState, emits)
      }
    }
  })
}

const init = () => {
  if (props.type === 'edit') initForm(props.listId)
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="860px"
      title="楼盘字典纠错"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeCheckBuildingErrorDialog"
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="100px"
        class="jy-form"
        :model="formState"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item
              label="录入模式"
              prop="source"
              :rules="[
                {
                  required: true,
                  message: '请选择录入模式',
                  trigger: 'change',
                },
              ]"
            >
              <el-radio-group v-model="formState.source">
                <el-radio :label="0">楼盘字典</el-radio>
                <el-radio :label="1" :disabled="true">手动录入</el-radio>
              </el-radio-group>
              <div style="padding-left: 10px">
                <span>(如果找不到您要录入的小区,可点击</span>
                <el-button
                  link
                  type="primary"
                  @click="openDialog('VillageMapDialog')"
                  >{{ formState.coordX ? '重选选择' : '手动添加' }}</el-button
                >
                <span>小区完成录入)</span>
              </div>
            </el-form-item>
          </el-col>
          <el-col v-if="formState.source === 0" :span="12">
            <el-form-item
              label="区域"
              prop="area"
              :rules="[
                {
                  required: true,
                  message: '请选择',
                  trigger: 'change',
                },
              ]"
            >
              <AreaSearch
                v-if="type === 'add' || formState.codeVillage"
                v-model="formState.area"
                :has-format="true"
                :is-init-test="true"
                input-width="200px"
                @format="handleFormatAreaData"
                @ready="handleFindTungRealTime"
              />
            </el-form-item>
          </el-col>
          <el-col v-if="formState.source === 1" :span="12">
            <el-form-item
              label="小区名称"
              prop="villageAddress"
              :rules="[
                {
                  required: true,
                  message: '请输入小区名称',
                  trigger: 'blue',
                },
              ]"
            >
              <el-input
                v-model="formState.villageAddress"
                placeholder="手动输入小区地址"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="座栋号" class="tung-wrap">
              <el-row>
                <el-col :span="5">
                  <el-form-item
                    prop="tungName"
                    :rules="[
                      {
                        required: false,
                        message: '请输入',
                        trigger: 'blur',
                      },
                    ]"
                  >
                    <el-input v-model="formState.tungName" placeholder="请输入">
                      <template #append>栋</template>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="5">
                  <el-form-item
                    prop="unitName"
                    :rules="[
                      {
                        required: false,
                        message: '请输入',
                        trigger: 'blur',
                      },
                    ]"
                  >
                    <el-input v-model="formState.unitName" placeholder="请输入">
                      <template #append>单元</template>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="5">
                  <el-form-item
                    prop="houseName"
                    :rules="[
                      {
                        required: false,
                        message: '请输入',
                        trigger: 'blur',
                      },
                    ]"
                  >
                    <el-input
                      v-model="formState.houseName"
                      placeholder="请输入"
                    >
                      <template #append>房号</template>
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item
          label="详情说明"
          prop="details"
          :rules="[{ required: false, message: '请输入详情', trigger: 'blur' }]"
        >
          <el-input
            v-model="formState.details"
            type="textarea"
            :autosize="{ minRows: 3, maxRows: 4 }"
            show-word-limit
            maxlength="1000"
            placeholder="请输入详情说明"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="图片上传" prop="imageUrls">
          <ImageUpload
            file-type="house_new"
            :img-list="formState.imageUrls"
            :max="30"
            @upload="handleUpload"
          />
        </el-form-item>
        <el-form-item label="视频上传" prop="imgListForm">
          <VideoUpload
            :url="formState.videoUrl"
            @getVideoUrl="getVideoUrl"
            :maxSize="200"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeCheckBuildingErrorDialog">取消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef)"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>

    <!-- 地图找小区 -->
    <VillageMapDialog
      v-if="dialog[`VillageMapDialog`]"
      @close="closeDialog('VillageMapDialog')"
      @submit="handleSubmitVillageMap"
    />
  </div>
</template>

<style lang="scss" scoped></style>
