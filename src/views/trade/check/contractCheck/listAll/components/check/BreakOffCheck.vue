<!--
 * @Description: 合同解约审核
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-25 10:02:10
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'
import { ElMessageBox } from 'element-plus'
import { useContract } from '@/views/trade/secondHandHouseTrade/new/hook/useContract'
import RejectDialog from '@/views/material/components/dialog/RejectDialog.vue'
import CheckChangeDialog from '../CheckChangeDialog.vue'

import {
  dealContractChecksCheckAdopt,
  dealContractChecksCheckReject,
  dealContractChecksDetail,
  secondDealContractsDetail,
} from '@/api/trade/Contracts'
const props = defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
  title: {
    type: String,
    required: true,
  },
})
const emits = defineEmits(['close'])
const pageQuery = { pageType: 'edit', contractId: props.row.recordId }
const { enumState, initEnum } = useEnum()
const {
  init,
  contractTemplateText,
  dialog,
  openDialog,
  closeDialog,
  detailAll,
} = useContract(pageQuery, enumState)
const showTypes = ref(['0', '1'])
function onClose() {
  emits('close')
}

async function onPass() {
  ElMessageBox.confirm('是否确定审核通过该合同？', {
    type: 'success',
  })
    .then(() => {
      dealContractChecksCheckAdopt({
        recordId: props.row.recordId,
        version: props.row.version,
      })
      successMessage('审核成功')
      emits('close')
    })
    .catch(() => ({}))
}
async function onReject(data) {
  await dealContractChecksCheckReject({
    recordId: props.row.recordId,
    content: data,
    version: props.row.version,
  })
  successMessage('驳回成功')
  emits('close')
}
onMounted(async () => {
  await initEnum()
  dealContractChecksDetail(props.row).then((res: any) => {
    init(res)
  })
})
</script>
<template>
  <div>
    <el-dialog
      top="5%"
      width="1200px"
      :title="props.title"
      :model-value="true"
      :before-close="onClose"
    >
      <div class="flex justify-end mr-30px header-btn">
        <el-button type="danger" @click="openDialog('rejectDialog')"
          >驳回</el-button
        >
        <el-button type="success" @click="onPass">通过</el-button>
      </div>
      <div class="desc">
        <div class="flex gap-10px mt-20px">
          <div class="w-80px text-right">主体合同：</div>
          <div>
            【{{ detailAll.contractTypeName }}】{{ detailAll.contractCode }}
            <div class="inline-block ml-30px">签约完成后自动关闭交易</div>
          </div>
        </div>
        <div class="flex gap-10px mt-20px">
          <div class="w-80px text-right">解约原因：</div>
          <div>{{ detailAll.rescindReason }}</div>
        </div>
        <div class="flex gap-10px mt-20px">
          <div class="w-80px text-right">陪签人：</div>
          <div>{{ detailAll.chaperoneName }}</div>
        </div>
      </div>
      <div class="mt-20px">
        <!-- <el-checkbox-group v-model="showTypes">
          <el-checkbox label="1">显示变更合同</el-checkbox>
        </el-checkbox-group> -->
      </div>
      <hr class="mt-10px" />
      <main class="main flex">
        <div class="text">
          <div
            v-if="showTypes.includes('0')"
            class="contractNew"
            id="contractNew"
            v-html="contractTemplateText"
          />
        </div>
        <!-- <div class="text">
          <div
            v-if="showTypes.includes('1')"
            class=""
            v-html="contractTemplateText"
          />
        </div> -->
      </main>
    </el-dialog>

    <!-- 驳回原因,公用 -->
    <RejectDialog
      v-if="dialog.rejectDialog"
      @cancel="closeDialog('rejectDialog')"
      @determine="onReject"
    />
    <CheckChangeDialog
      v-if="dialog['ChangeCheckDialog']"
      :row="dialog['row']"
      @close="closeDialog('ChangeCheckDialog')"
    />
  </div>
</template>

<style scoped lang="scss">
.header-btn {
  margin-top: -70px;
}
.desc {
  color: rgba(16, 16, 16, 1);
  font-size: 14px;
  font-family: SourceHanSansSC-regular;
}
.main {
  background-color: #fff;
  padding: 10px 0;
  .text {
    margin: 0 10px;
    padding: 10px 0;
    background-color: rgba(239, 239, 239, 1);
  }
}
</style>
