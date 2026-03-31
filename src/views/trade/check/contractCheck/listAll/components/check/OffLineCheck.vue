<!--
 * @Description: 合同审核（线下起草）
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 15:22:47
-->
<script setup lang="ts">
// import { errorMessage, successMessage } from '@/utils/message'
// import { useContract } from '@/views/trade/secondHandHouseTrade/new/hook/useContract'
// import { ElMessageBox } from 'element-plus'
// import RejectDialog from '@/views/material/components/dialog/RejectDialog.vue'

// const props = defineProps({
//   row: {
//     type: Object,
//     default() {
//       return {}
//     },
//   },
//   title: {
//     type: String,
//     required: true,
//   },
//   pageType: {
//     type: String,
//     required: true,
//   },
// })
// const emits = defineEmits(['close'])
// const pageQuery = { pageType: 'edit', contractId: props.row.id }
// const { initEnum } = useEnum()
// const {
//   init,
//   contractContent,
//   saveContract,
//   contractTemplate,
//   contractType,
//   closeSelect,
//   selectComplete,
//   dialog,
//   changeTemplate,
//   openDialog,
//   closeDialog,
// } = useContract(pageQuery)

// function onClose() {
//   emits('close')
// }

// async function onPass() {
//   ElMessageBox.confirm('是否确定审核通过该合同？', {
//     type: 'success',
//   })
//     .then(() => {
//       //
//       emits('close')
//     })
//     .catch(() => ({}))
// }

// async function onReject() {
//   emits('close')
// }
// onMounted(async () => {
//   await initEnum()
//   init()
// })
</script>
<template>
  <div>
    <!-- <el-dialog top="5%" width="1000px" :title="props.title" :model-value="true" :before-close="onClose">
      <div class="flex justify-end mr-30px header-btn">
        <el-button type="danger" @click="openDialog('rejectDialog')">驳回</el-button>
        <el-button type="success" @click="onPass">通过</el-button>
      </div>
      <hr class="mt-10px" />
      <main class="main">
        <div>
          <div>
            <el-image src="" />
          </div>
          <div>
            <div v-for="item in 3" :key="item"><el-image src="" /></div>
          </div>
        </div>
      </main>
    </el-dialog> -->

    <!-- 驳回原因,公用 -->
    <!-- <RejectDialog v-if="dialog.rejectDialog" @cancel="closeDialog('rejectDialog')" @determine="onReject" /> -->
  </div>
</template>

<style scoped lang="scss">
.header-btn {
  margin-top: -70px;
}
.main {
  height: 700px;
  background-color: rgba(239, 239, 239, 1);
  padding: 10px 50px;
  .text {
    line-height: 20px;
    border-radius: 6px;
    background-color: rgba(255, 255, 255, 1);
    color: rgba(56, 148, 255, 1);
    font-size: 14px;
    text-align: center;
    box-shadow: 0px 1px 6px 0px rgba(0, 0, 0, 0.06);
    font-family: Roboto;
    border: 1px solid rgba(28, 31, 35, 0.08);
    height: 100%;
    overflow: auto;
  }
}
</style>
