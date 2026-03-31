<!--
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-01-11 11:29:42
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-01-12 16:16:05
-->
<script setup lang="ts">
import pic from '@/assets/cad.png'
import { decorationBlueprintAddOrupdateBlueprint } from '@/api/renovation'
import { errorMessage, successMessage } from '@/utils/message'
import * as R from 'ramda'
import useMaterialStore from '@/views/material/store'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  administrationList: {
    type: Array,
    default() {
      return []
    },
  },
  // 1限时2闪卖
  type: {
    type: [Number, String],
    required: true,
  },
})
const uploadInput = ref()
const { globalData } = useMaterialStore()
const { dealCode, dealId, type } = globalData
const state = reactive({
  delData: {},
  form: {
    dbdList: [],
    userId: '',
    CAD: {
      urlContent: '',
      type: 2,
    },
  },
  listLoading: false,
  upload: false,
  progress: '',
  title: '',
  showPictures: [],
})

if (props.data.type === (0 as any)) {
  state.title = '新增'
}
if (props.data.type === (1 as any)) {
  state.title = '修改'
  if (props.data.details.dbdList && props.data.details.dbdList.length >= 2) {
    state.showPictures = props.data.details.dbdList.slice(1).map((ele) => {
      ele.url1 = ele.urlContent
      return ele
    })
    state.form.CAD.urlContent = props.data.details.dbdList.slice(0, 1)[0].urlContent
  }
}
const emits = defineEmits(['close', 'commit'])
// close dialog
function onClose() {
  emits('close')
}
// 上传源文件
function uploadFile(file: any) {
  const files = file.target.files || [{}]
  const formData = new FormData()
  formData.append('photos', files[0])
  const config = {
    onUploadProgress: (progressEvent) => {
      state.upload = true
      state.progress = ((progressEvent.loaded / progressEvent.total) * 100) as any | 0
    },
  }
  state.listLoading = true as any
  const fetchUrl = `/upload/uploadFile?module=material`
  fileUpload
    .post(fetchUrl, formData, config)
    .then((res) => {
      state.upload = false
      state.listLoading = false
      if (res.code === 200) {
        successMessage('上传成功')
        state.form.CAD.urlContent = res.data.domainName + res.data.uris[0]
      } else {
        state.listLoading = false
      }
      uploadInput.value.value = ''
    })
    .catch(() => {
      uploadInput.value.value = ''
    })
}
function getCommitData() {
  let auditId = '' // 行政经理id
  let auditName = '' // 行政经理name
  // 新增
  if (props.data.type === (0 as any)) {
    const audit: any = R.find(R.propEq('userId', state.form.userId), props.administrationList || []) || {}
    auditId = audit.userId
    auditName = audit.userName
  }
  // 修改
  if (props.data.type === 1) {
    auditId = props.data.details.auditId
    auditName = props.data.details.auditName
  }
  // 文件列表
  const dbdList = state.form.dbdList.map((ele) => {
    return {
      type: 1,
      urlContent: ele.url1,
    }
  })
  // 需要加上cad文件
  dbdList.push(state.form.CAD)
  dbdList.splice(0, 0, ...state.showPictures)
  return {
    auditId,
    auditName,
    dealCode: globalData.dealCode,
    dealId: globalData.dealId,
    type: globalData.type,
    dbdList,
    id: props.data.details.id,
  }
}
// 提交
async function onCommit() {
  if (!state.form.CAD.urlContent.toString().endsWith('.dwg')) {
    return errorMessage('必须上传cad图并且后缀只能是dwg')
  }
  if (!state.form.userId && props.data.type === (0 as any)) {
    return errorMessage('请选择行政经理')
  }
  try {
    const res: any = await decorationBlueprintAddOrupdateBlueprint(getCommitData())
    if (res.code === 200) {
      errorMessage('修改/保存成功!!')
      onClose()
    }
    emits('commit')
  } catch (err) {
    console.log(err)
  }
}
// 删除图片
function deletePic(data) {
  state.delData = data
  state.showPictures = state.showPictures.filter((ele) => ele.url1 !== data.url1)
}
</script>

<template>
  <div>
    <el-dialog :title="title" :visible="data.visible" width="1100px" :before-close="onClose">
      <header class="header">
        <div class="el-upload el-upload--picture">
          <el-progress v-if="upload" class="progress" :percentage="progress" />
          <label
            :for="'uploadInput'"
            class="el-button file-btn el-button--primary el-button--medium"
            style="display: flex; align-items: center"
            >{{ '上传源文件' }}</label
          >
          <input :id="'uploadInput'" ref="uploadInput" type="file" class="el-upload__input" @change="uploadFile" />
        </div>

        <UploadMore :form="form" photo-name="dbdList" :show-pic="false" :del-data="delData" />
        <el-form ref="form" :model="form" class="form" inline>
          <el-form-item :rules="[{ required: true, trigger: 'blur', message: '请选择' }]" label="选择行政经理审核">
            <el-select v-if="data.type === 0" v-model="form.userId" placeholder="请选择">
              <el-option
                v-for="item in administrationList"
                :key="item.userId"
                :label="item.userName"
                :value="item.userId"
              />
            </el-select>
            <el-input v-if="data.type === 1" disabled :value="data.details.auditName" />
          </el-form-item>
        </el-form>
      </header>
      <div style="color: #000000" class="hz-mb10">源文件:</div>
      <section class="main">
        <div style="border: 1px solid #ccc">
          <el-image style="height: 130px; width: 188px" :src="form.CAD.urlContent ? pic : ''" lazy fit="contain">
            <template #error>
              <div style="width: 100%; height: 100%; justify-content: center; display: flex; align-items: center">
                请上传CAD图
              </div>
            </template>
          </el-image>
        </div>
        <div v-for="item in [...showPictures, ...form.dbdList]" :key="item.id" class="item">
          <el-image style="height: 130px; width: 188px" :src="item.url1" lazy fit="contain" />
          <div class="close" @click="deletePic(item)">+</div>
        </div>
      </section>
      <template #footer>
        <div class="footer">
          <el-button @click="onClose">取 消</el-button>
          <el-button type="primary" @click="onCommit">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.header {
  display: flex;
  .form {
    margin-left: 30px;
  }
}
.main {
  display: flex;
  flex-wrap: wrap;
  grid-gap: 20px;
  .file-btn {
    height: 34px;
    margin-right: 20px;
  }
  .item {
    border: 1px solid #eee;
    position: relative;
    .close {
      position: absolute;
      right: 6px;
      top: 4px;
      width: 16px;
      height: 16px;
      display: flex;
      justify-content: center;
      align-items: center;
      transform: rotate(45deg);
      font-size: 20px;
      font-weight: 100;
      background-color: #5e5e5e;
      color: #fff;
      border-radius: 50%;
      cursor: pointer;
    }
  }
}
.footer {
  padding-right: 30px;
}
</style>
