<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-03 13:19:21
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-14 09:10:46
 * @FilePath: \juyao-platform\src\views\house\second\detail\dialog\OpenOplication.vue
 * @Description: 开盘申请
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import useDialog from '@/hook/useDialog'
import * as api from '@/api/house/second/list'
import SecondHouseDialog from '@/views/house/second/list/dialog/SecondHouseDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const emits = defineEmits(['close', 'submit'])

const props = defineProps({
  // 用途
  purpose: {
    type: Number,
    required: true,
  },
  // 房源id
  houseId: {
    type: String,
    required: true,
  },
  // 是否需要修改小区名称或座栋
  flagNeedEdit: {
    type: Boolean,
    default: false,
  },
  // 需要更改小区名称
  flagEditVillage: {
    type: Boolean,
    default: false,
  },
  // 需要更改座栋名称
  flagEditTung: {
    type: Boolean,
    default: false,
  },
})

// 直接开盘
const handleOpen = async () => {
  await api.directOpenApplication(props.houseId)
  ElMessage.success('操作成功!')
  emits('submit')
}

const handleEditHouse = () => {
  openDialog('SecondHouseDialog', {
    purpose: props.purpose,
    houseId: props.houseId,
    flagEditVillage: props.flagEditVillage,
    flagEditTung: props.flagEditTung,
    type: 'open-edit',
  })
}

const closeApplicationDialog = () => {
  emits('close')
}

const handleDialogSubmit = () => {
  closeDialog('SecondHouseDialog')
  emits('submit')
}
</script>
<template>
  <div>
    <el-dialog :model-value="true" title="开盘申请" width="400px" :close-on-click-modal="false" :close-on-press-escape="false"
      :before-close="closeApplicationDialog">
      <div class="text">
        若业主信息活房源售价有所变动，需修改信息后提交开盘申请，如有变动却未更改，开盘审核将无法通过。
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button v-if="!props.flagNeedEdit" type="primary" @click="handleOpen">无变动,直接开盘</el-button>
          <el-button @click="handleEditHouse">去修改信息</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 新增&&编辑 房源 -->
    <SecondHouseDialog v-if="dialog[`SecondHouseDialog`]" :type="dialog.row.type" :purpose="dialog.row.purpose"
      :house-id="dialog.row.houseId" :flag-edit-village="dialog.row.flagEditVillage"
      :flag-edit-tung="dialog.row.flagEditTung" @close="closeDialog('SecondHouseDialog')" @submit="handleDialogSubmit" />
  </div>
</template>
