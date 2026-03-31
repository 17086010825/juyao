<!--
 * @Author: bowen
 * @Date: 2022-09-16 10:56:28
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-13 10:46:03
 * @Description: 新增端口申请
-->
<script setup lang="ts">
import { validateLandlineAndTel } from '@hz_org/utils'
import { applySave, applyUpdate, checkPortVerify } from '@/api/port'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import { ElMessage } from 'element-plus'
import usePortModal from '../hooks/usePortModal'
import PortModalVue from './PortModal.vue'
const props = defineProps({
  visible: { type: Boolean, required: true, default: false },
  type: { type: String, default: 'add' },
  editData: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['AfterModalSubmit', 'handleAddModalClose'])

const modalFormRef = ref(null)

const modal = reactive({
  title: props.type === 'add' ? '新增' : '编辑',
  visible: false,
  status: props.type,
  loading: false,
  submitLoading: false,
  rules: {
    portId: [{ required: true, message: '请选择端口', trigger: 'change' }],
    portBind: [{ required: true, message: '请输入绑定账号', trigger: 'change' }],
    portPhone: [
      { required: true, message: '请输入手机号', trigger: 'change' },
      { validator: validateLandlineAndTel, trigger: 'blur' },
    ],
    portType: [{ required: true, message: '请选择端口类型', trigger: 'change' }],
    deductionType: [{ required: true, message: '请选择扣款类型', trigger: 'change' }],
    userIdList: [{ required: true, message: '请选择扣款人', trigger: 'change' }],
    souFunId: [{ required: true, message: '请输入搜房ID', trigger: 'change' }],
  },
  cancel: () => {
    emits('handleAddModalClose')
  },
})
const modalForm = reactive({
  applyVerifyDate: '',
  deductionType: null,
  deductionUserId: '',
  portBind: '',
  portId: '',
  portType: '',
  remarks: '',
  souFunId: '',
  userId: null,
  userIdList: [],
  isMeet: true,
  portPhone: '',
  warrant: '',
  deductionUserDept: '',
  deductionUserName: '',
  warrantUserId: '',
  warrantUserName: '',
})

const { portModal } = usePortModal()

const clearUserId = ref(false)
const warrantVisible = ref(false)
const warrantData = reactive({
  flagWar: '',
  warrantUserId: '',
  warrantUserName: '',
})
const portInfo = reactive({
  selected: false,
  portName: '',
  portCode: '',
  portAmount: '',
  portSupplierName: '',
  portSupplier: '',
})
const userInfo = computed(() => {
  return { userRealName: 'xxx', userId: 134914316 }
})
watch(
  () => props.editData,
  () => {
    if (props.type === 'edit') {
      Object.assign(modalForm, props.editData)
      Object.assign(portInfo, props.editData)
      modalForm.userIdList = [props.editData.deductionUserId]
      userInfo.value.userRealName = props.editData.userName
      userInfo.value.userId = props.editData.userId
      portInfo.selected = true
    } else {
      Object.keys(modalForm).forEach((i) => {
        if (i === 'deductionType' || i === 'userId') modalForm[i] = null
        if (i === 'userIdList') modalForm[i] = []
        if (i === 'isMeet') modalForm[i] = true
        else modalForm[i] = ''
      })
      userInfo.value.userRealName = ''
      portInfo.portName = ''
      portInfo.selected = false
      console.log('portInfo')
    }
  }
)
const validatorWagePort = () => {
  modal.loading = true
  checkPortVerify({ portId: modalForm.portId })
    .then((res) => {
      modal.loading = false
      if (res.code === 200 && !res.data.flagWar) {
        Object.assign(warrantData, res.data)
        warrantVisible.value = true
      }
    })
    .finally(() => {
      modal.loading = false
    })
}
const onSelectedDeduction = (val) => {
  // 扣款类型为扣工资
  if (val === 1) validatorWagePort()
}

const handleClickRow = (row) => {
  Object.assign(portInfo, row)
  portInfo.selected = true
  // 端口id
  modalForm.portId = row.id
  portModal.visible = false
  modalForm.deductionType = null
}

const submit = () => {
  modalFormRef.value.validate((state) => {
    if (state) {
      modal.submitLoading = true
      /**
       * 扣款人id处理
       * 扣款类型是现金和扣工资时 扣款人为当前登录人
       * 扣款类型是扣其他人 扣款人为选择的用户
       */
      const userId = modalForm.userIdList
      modalForm.deductionUserId = [0, 1].includes(modalForm.deductionType)
        ? userInfo.value.userId
        : userId[userId.length - 1]
      // 用户id
      modalForm.userId = userInfo.value.userId

      // 扣款类型为扣工资时，不符合扣工资状态时，选择对应担保人
      const isDocked = modalForm.deductionType === 1
      modalForm.warrantUserId = isDocked ? warrantData.warrantUserId : ''
      modalForm.warrantUserName = isDocked ? warrantData.warrantUserName : ''
      const func = props.type === 'add' ? applySave(modalForm) : applyUpdate(props.editData.id, modalForm)
      func
        .then((res: any) => {
          modal.submitLoading = false
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: props.type === 'add' ? '新增成功！' : '修改成功！',
            })
            modal.visible = false

            emits('handleAddModalClose')
            emits('AfterModalSubmit')
          }
        })
        .catch(() => {
          modal.submitLoading = false
        })
    }
  })
}
watch(
  () => modalForm.userIdList,
  (nVal) => {
    console.log('🚀 ~ file: AddModal.vue:185 ~ watch ~ nVal', nVal)
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="modal.title" width="600px" @close="emits('handleAddModalClose')">
    <el-form ref="modalFormRef" v-loading="modal.loading" :model="modalForm" :rules="modal.rules" label-width="96px">
      <el-form-item
        label="端口名称"
        prop="portId"
        :style="portInfo.selected ? { marginBottom: '8px' } : { marginBottom: '18px' }"
      >
        <el-input
          v-model="portInfo.portName"
          type="text"
          :style="type !== 'detail' ? { width: '250px' } : { width: '320px' }"
          placeholder="请选择端口"
          readonly
        />
        <el-link v-if="type !== 'detail'" type="primary" style="margin-left: 12px" @click="portModal.visible = true"
          >选择端口</el-link
        >
      </el-form-item>
      <div v-show="portInfo.selected" class="preview-box" style="margin-bottom: 18px">
        <div class="preview-title">端口信息预览</div>
        <h3>{{ userInfo.userRealName }}</h3>
        <el-row>
          <el-col :span="8">端口编号:{{ portInfo.portCode }}</el-col>
          <el-col :span="8">单价:{{ portInfo.portAmount }}元</el-col>
          <el-col :span="8">供应商:{{ portInfo.portSupplierName }}</el-col>
        </el-row>
      </div>
      <el-form-item v-if="portInfo.portSupplier === '02'" label="搜房ID" prop="souFunId">
        <el-input v-model="modalForm.souFunId" placeholder=" " />
      </el-form-item>
      <el-form-item label="绑定电话" prop="portPhone">
        <el-input v-model="modalForm.portPhone" placeholder="请输入绑定电话" />
      </el-form-item>
      <el-form-item label="绑定账号" prop="portBind">
        <el-input v-model="modalForm.portBind" placeholder="请输入绑定账号" />
      </el-form-item>
      <el-form-item label="端口类型" prop="portType">
        <el-select v-model="modalForm.portType" class="w150" placeholder="请选择端口类型" clearable>
          <el-option label="续费" :value="0" />
          <el-option label="新开" :value="1" />
          <el-option label="叠加" :value="2" />
        </el-select>
      </el-form-item>
      <el-form-item label="扣款类型" prop="deductionType">
        <el-select
          v-model="modalForm.deductionType"
          class="w150"
          placeholder="请选择扣款类型"
          clearable
          @change="onSelectedDeduction"
        >
          <el-option label="现金" :value="0" />
          <el-option label="扣工资" :value="1" />
          <el-option label="扣其他人" :value="2" />
        </el-select>
      </el-form-item>
      <!-- 扣工资类型 -->
      <template v-if="modalForm.deductionType === 1 && warrantVisible">
        <el-form-item label="担保人">
          <strong>{{ warrantData.warrantUserName }}</strong>
        </el-form-item>
      </template>

      <template v-if="modalForm.deductionType === 2">
        <el-form-item label="扣款人" prop="userIdList">
          <PeopleSearch v-model="modalForm.userIdList" />
        </el-form-item>
      </template>

      <el-form-item label="备注" prop="remarks">
        <el-input v-model="modalForm.remarks" type="textarea" rows="4" resize="none" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="modal.cancel">取 消</el-button>
        <el-button type="primary" :loading="modal.submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
  <PortModalVue :visible="portModal.visible" @close="portModal.visible = false" @handle-click-row="handleClickRow" />
</template>

<style lang="scss" scoped>
.preview-box {
  background: var(--el-bg-color-page);
  border-radius: 4px;
  padding: 14px;
  .el-col {
    line-height: 22px;
  }
  .preview-title {
    color: #999;
    line-height: 22px;
  }
}
</style>
