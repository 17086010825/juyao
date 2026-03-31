<!--
 * @Description: 查看合同审核详情
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 15:23:00
-->
<script setup lang="ts">
// import { useEnum } from '@/views/trade/secondHandHouseTrade/new/hook/useEnum'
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
// })
// const emits = defineEmits(['close'])
// const pageQuery = { pageType: 'edit', contractId: props.row.id }
// const { enumState, initEnum } = useEnum()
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
// } = useContract(pageQuery, enumState)
// const showTypes = ref(['0', '1'])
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
// const process = [
//   { status: 1, checkName: '张小明', date: '2023-10-11 12:23:00' },
//   { status: 3, checkName: '张小明', date: '2023-10-11 12:23:00' },
// ]
</script>
<template>
  <div>
    <!-- <el-dialog top="5%" width="1755px" :title="props.title" :model-value="true" :before-close="onClose">
      <div class="header">
        <div class="title mb-10px">审核信息</div>
        <section class="process ml-20px">
          <div class="process-bar"><div /></div>
          <div v-for="item in process" :key="process.indexOf(item)" class="process-item">
            <CheckDotStatus
              class="mr-20px"
              :status="item.status"
              :options="{ 1: 'complete', 0: 'destroy', 2: 'fail', 3: 'complete' }"
              >已通过</CheckDotStatus
            >
            <template v-if="[1, 0].includes(item.status)">
              <div class="label">审核人：</div>
              <div class="value">{{ item.checkName }}</div>
              <div class="label">审核时间：</div>
              <div class="value">{{ item.date }}</div>
            </template>
            <template v-if="[2].includes(item.status)">
              <div class="label">审核人：</div>
              <div class="value">{{ item.checkName }}</div>
              <div class="label">审核时间：</div>
              <div class="value">{{ item.date }}</div>
              <div class="reject">
                <div class="label">驳回原因：</div>
                <div class="value">{{ item.rejectReason }}</div>
              </div>
            </template>
            <template v-if="[3].includes(item.status)">
              <div class="label">制单人：</div>
              <div class="value">{{ item.checkName }}</div>
              <div class="label">制单时间：</div>
              <div class="value">{{ item.date }}</div>
            </template>
          </div>
        </section>
        <div class="title mt-10px">申请信息</div>
      </div>
      <div class="desc">
        <div class="flex gap-10px mt-20px">
          <div class="w-80px text-right">主体合同：</div>
          <div>【二手买卖合同】HTYX-2301-000001</div>
        </div>
        <div class="flex gap-10px mt-20px">
          <div class="w-80px text-right">变更原因：</div>
          <div>这是一段变更原因。</div>
        </div>
        <div class="flex gap-10px mt-20px">
          <div class="w-80px text-right">陪签人：</div>
          <div>张三</div>
        </div>
      </div>
      <div class="mt-20px">
        <el-checkbox-group v-model="showTypes">
          <el-checkbox label="0">显示原版合同</el-checkbox>
          <el-checkbox label="1">显示变更合同</el-checkbox>
        </el-checkbox-group>
      </div>
      <hr class="mt-10px" />
      <main class="main flex gap-10px">
        <div v-if="showTypes.includes('0')" class="text" v-html="contractContent.repeat(100, 'das')" />
        <div v-if="showTypes.includes('1')" class="text" v-html="contractContent.repeat(100, 'das')" />
      </main>
    </el-dialog> -->

    <!-- 驳回原因,公用 -->
    <!-- <RejectDialog v-if="dialog.rejectDialog" @cancel="closeDialog('rejectDialog')" @determine="onReject" /> -->
  </div>
</template>

<style scoped lang="scss">
.header {
  .title {
    color: #9a9a9a;
    font-style: italic;
    font-size: 18px;
    padding-left: 10px;
  }
}
.desc {
  color: rgba(16, 16, 16, 1);
  font-size: 14px;
  margin-top: -10px;
  font-family: SourceHanSansSC-regular;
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
    flex-grow: 1;
  }
}
.process {
  display: flex;
  flex-direction: column;
  gap: 30px;
  grid-gap: 30px;
  position: relative;
  &-bar {
    position: absolute;
    padding: 18px 8px;
    top: 0;
    left: 0;
    height: 100%;

    > div {
      width: 1px;
      height: 100%;
      background-color: #dbdee9;
    }
  }
  .process-item {
    display: flex;
    flex-wrap: wrap;
    .reject {
      margin-left: 111px;
      margin-top: 7px;
      display: flex;
    }
    .label {
      flex-shrink: 0;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #989ea6;
      line-height: 22px;
    }
    .value {
      margin-right: 32px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #1f2329;
      line-height: 22px;
    }
  }
}
</style>
