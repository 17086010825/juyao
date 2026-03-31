<!--
 * @Description: 相关经纪人模块
 * @Date: 2023-01-13 13:19:32
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-23 15:29:39
 * @FilePath: \juyao-business\src\views\house\second\detail\components\BaseInfoClip\HouseStaffCard.vue
-->
<!-- 议价人 -->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/house/second/detail'
import TitleBar from '@/components/TitleBar/index.vue'
import StaffCard from '@/views/house/second/detail/components/BaseInfoClip/StaffCard.vue'
import Bargaining from '@/views/house/second/detail/dialog/agent/Bargaining.vue'
import EditPeople from '../../dialog/agent/EditPeople.vue'
import ChangePeople from '../../dialog/agent/ChangePeople.vue'
import KeyPeople from '../../dialog/agent/KeyPeople.vue'
import SealingDisk from '../../dialog/agent/SealingDisk.vue'
import Sole from '../../dialog/agent/Sole.vue'
import ErrorDialog from '@/views/house/second/detail/dialog/OperateBarDialog/ErrorDialog.vue'

const props = defineProps({
  detailData: {
    type: Object,
    default: () => {
      return {}
    },
  },
  brokerList: {
    // 经纪人列表
    type: Array,
    default: () => {
      return []
    },
  },
})
const emit = defineEmits(['refresh'])

const dialogState = reactive({
  bargaining: false,
  bargainType: '',
  editPeople: false,
  changePeople: false,
  keyPeople: false,
  errorDialog: false,
  errorMessage: '',
  sealingDisk: false,
  sealingDiskType: '', //封盘人dialog
  keyType: '', //钥匙人dialog
  soleType: '',
  sole: false,
  changeTitle: '', //图片人拍摄人
})

// 新增按钮（公共）
const addClick = (type) => {
  switch (type) {
    case 4:
      // 议价人
      barginClick('add')
      break
    case 8:
      // 拿钥匙人
      dialogState.keyPeople = true
      dialogState.keyType = 'add'
      break
    case 9:
      // 独家人
      dialogState.sole = true
      dialogState.soleType = 'add'
      break
    case 10:
      // 封盘人
      dialogState.sealingDisk = true
      dialogState.sealingDiskType = 'add'
      break
  }
}

// 修改按钮（公共）
const editClick = (type) => {
  switch (type) {
    case 5:
      dialogState.editPeople = true
      dialogState.changeTitle = '房屋图片人'
      dialogState.errorMessage = '无法申请变更，请先上传房源图片'
      break
    case 6:
      dialogState.editPeople = true
      dialogState.changeTitle = '户型图片人'
      dialogState.errorMessage = '无法申请变更，请先上传户型图'
      break
    case 7:
      dialogState.editPeople = true
      dialogState.changeTitle = 'VR拍摄人'
      dialogState.errorMessage = '无法申请变更，请先拍摄VR'
      break
    case 10:
      // 封盘人
      dialogState.sealingDisk = true
      dialogState.sealingDiskType = 'edit'
      break
  }
}

// 变更按钮（公共）
// TODO:获取变更人信息接口
const changeClick = (type) => {
  switch (type) {
    case 4:
      // 议价人
      barginClick('edit')
      break
    case 5:
      // 房屋图片人
      dialogState.changePeople = true
      dialogState.changeTitle = '房屋图片人'
      break
    case 6:
      // 户型图片人
      dialogState.changePeople = true
      dialogState.changeTitle = '户型图片人'
      break
    case 7:
      // VR拍摄人
      api.checkChangeVR(props.detailData.id).then((res) => {
        // 校验是否可修改
        if (res.data.flagSucceed) {
          dialogState.changePeople = true
          dialogState.changeTitle = 'VR拍摄人'
        } else {
          ElMessage.error(res.data.errorHint)
        }
      })
      break
    case 8:
      // 拿钥匙人
      dialogState.keyPeople = true
      dialogState.keyType = 'change'
      break
    case 9:
      // 独家人
      dialogState.sole = true
      dialogState.soleType = 'change'
  }
  emit('refresh')
}

// 变更房屋图片人，户型图人，VR拍摄人提交
const changeImgSubmit = (form) => {
  let request
  switch (dialogState.changeTitle) {
    case '房屋图片人':
      request = api.imageUpdatePeo(props.detailData.id, form.content)
      break
    case '户型图片人':
      request = api.floorImage(props.detailData.id, form.content)
      break
    case 'VR拍摄人':
      request = api.changeVR(props.detailData.id, form.content)
      break
  }
  request.then((res) => {
    ElMessage.success(`${dialogState.changeTitle}变更成功`)
    emit('refresh')
  })
}

// 取消（公共）
const clearInfo = (type) => {
  ElMessageBox.confirm('是否清空此信息?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      clearApi(type)
    })
    .catch()
}
// 取消接口
const clearApi = (type) => {
  let request
  switch (type) {
    case 4:
      // 议价人
      request = api.bargainCancel(props.detailData.id)
      break
    case 8:
      // 拿钥匙人
      request = api.cancelKeyPerson(props.detailData.id)
      break
    case 9:
      // 独家人
      request = api.cancelExclusivePerson(props.detailData.id)
      break
    case 10:
      // 封盘人
      request = api.cancelSealCollectionPerson(props.detailData.id)
      break
  }
  request.then((res) => {
    ElMessage.success('取消成功')
    emit('refresh')
  })
}

// 议价人（新增，变更）
const barginClick = (type) => {
  dialogState.bargaining = true
  dialogState.bargainType = type
}
</script>
<template>
  <div class="staff">
    <TitleBar :top-border="false">
      <template #title>相关经纪人</template>
    </TitleBar>
    <div>
      <StaffCard
        v-for="item in brokerList"
        :key="item.type"
        :name="item.userName"
        :dept="item.deptName"
        :date="item.time"
        :tel="item.userPhone"
        :tag="item.typeName"
      >
        <template #btn>
          <!-- 相关经纪人对应存在按钮 ，对应code接口详情-->
          <!-- 议价人|拿钥匙人|独家人：新增，变更，取消 -->
          <!-- 房屋图片人|户型图片人|VR拍摄人：变更，修改 -->
          <!-- 封盘人：新增，取消，修改 -->
          <el-button
            v-auth="[item.butPerm, PERM.add]"
            class="staff-btn"
            size="small"
            @click="addClick(item.type)"
          >
            新增
          </el-button>
          <el-button
            v-auth="[item.butPerm, PERM.edit_change]"
            class="staff-btn"
            size="small"
            @click="changeClick(item.type)"
          >
            变更
          </el-button>
          <el-button
            v-if="item.type === 10"
            v-auth="[item.butPerm, PERM.edit_sealer]"
            class="staff-btn"
            size="small"
            @click="editClick(item.type)"
          >
            修改
          </el-button>
          <el-button
            v-else
            v-auth="[item.butPerm, PERM.edit]"
            class="staff-btn"
            size="small"
            @click="editClick(item.type)"
          >
            修改
          </el-button>
          <el-button
            v-auth="[item.butPerm, PERM.cancel]"
            class="staff-btn"
            size="small"
            @click="clearInfo(item.type)"
          >
            取消
          </el-button>
        </template>
      </StaffCard>
    </div>
    <!-- 议价人 -->
    <Bargaining
      v-if="dialogState.bargaining"
      :detail-data="detailData"
      :type="dialogState.bargainType"
      @on-cancel="dialogState.bargaining = false"
      @refresh="emit('refresh')"
    />
    <!-- 修改房屋图片人、户型图片人、VR拍摄人、户型图片人、钥匙人 -->
    <EditPeople
      v-if="dialogState.editPeople"
      :id="detailData.id"
      :title="dialogState.changeTitle"
      @on-cancel="dialogState.editPeople = false"
      @refresh="emit('refresh')"
    />
    <!-- 变更房屋图片人，户型图人，VR拍摄人 -->
    <ChangePeople
      v-if="dialogState.changePeople"
      :id="detailData.id"
      :title="dialogState.changeTitle"
      @onSubmit="changeImgSubmit"
      @on-cancel="dialogState.changePeople = false"
      @refresh="emit('refresh')"
    />
    <!-- 新增，变更钥匙人 -->
    <KeyPeople
      v-if="dialogState.keyPeople"
      :id="detailData.id"
      :type="dialogState.keyType"
      @on-cancel="dialogState.keyPeople = false"
      @refresh="emit('refresh')"
    />
    <!-- 公共组件：失败提醒 -->
    <ErrorDialog
      v-if="dialogState.errorDialog"
      :message="dialogState.errorMessage"
      @on-cancel="dialogState.errorDialog = false"
    />
    <!-- 新增，修改封盘人 -->
    <SealingDisk
      v-if="dialogState.sealingDisk"
      :id="detailData.id"
      :type="dialogState.sealingDiskType"
      @on-cancel="dialogState.sealingDisk = false"
      @refresh="emit('refresh')"
    />
    <!-- 新增，变更独家人 -->
    <Sole
      v-if="dialogState.sole"
      :id="detailData.id"
      :type="dialogState.soleType"
      @on-cancel="dialogState.sole = false"
      @refresh="emit('refresh')"
    />
  </div>
</template>
<style lang="scss" scoped>
@import './baseInfo.scss';

:deep(.title-bar) {
  margin-bottom: 0 !important;
}
</style>
