<!--
 * @Description: 楼盘字典纠错详情
 * @Date: 2023-02-10 20:02:28
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-13 16:02:35
 * @FilePath: \juyao-platform\src\views\house\errorCorrection\components\DetailDialog.vue
-->
<script lang="ts" setup>
import { houseErrorCorrectionsDetail } from '@/api/house/otherApi'
const props = defineProps({
  id: String, //数据id
})
const emit = defineEmits(['onCancel'])
const state = reactive({
  visible: true,
  info: {},
})
const info = reactive({
  nameVillage: '',
  fullName: '',
  villageAddress: '',
  details: '',
  imageUrls: [],
  videoUrl: '',
  showImg: [],
  updateByName: '',
  updateTime: '',
  auditState: '',
  auditStateName: '',
  correctionName: '',
  correctionTime: '',
})

// 获取详情
const getDetail = async () => {
  const res = await houseErrorCorrectionsDetail(props.id)
  Object.assign(info, res.data)
  info.imageUrls.forEach((i) => {
    const obj = {
      url: i,
    }
    info.showImg.push(obj)
  })
  console.log(
    '🚀 ~ file: DetailDialog.vue:37 ~ info.imageUrls.forEach ~ info.showImg',
    info.showImg,
  )
}
const onCancel = () => {
  emit('onCancel')
}

getDetail()
</script>
<template>
  <el-dialog
    v-model="state.visible"
    title="楼盘字典纠错详情"
    width="900px"
    :before-close="onCancel"
  >
    <el-descriptions class="margin-top" :column="2" border>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">小区名称</div>
        </template>
        {{ info.nameVillage || '-' }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">座栋号</div>
        </template>
        {{ info.fullName || '-' }}
      </el-descriptions-item>
    </el-descriptions>

    <el-descriptions class="down-descriptions" :column="1" border>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">详细地址</div>
        </template>
        {{ info.villageAddress || '-' }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">详细说明</div>
        </template>
        {{ info.details || '-' }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">图片</div>
        </template>
        <ImageViewer :img-list="info.showImg" width="210" height="160" />
      </el-descriptions-item>

      <el-descriptions-item>
        <template #label>
          <div class="cell-item">视频</div>
        </template>
        <video
          v-if="info.videoUrl"
          controls
          width="400"
          height="340"
          style="width: 250px; height: 250px"
          :src="info.videoUrl"
        />
      </el-descriptions-item>
    </el-descriptions>
    <div class="error-detail">
      <span>纠错人：{{ info.updateByName }}</span>
      <span class="time">纠错时间：{{ info.updateTime }}</span>
    </div>
    <div class="error-detail">
      <DotStatus
        :options="{
          1: 'wait',
          2: 'wait',
          3: 'complete',
          4: 'fail',
          5: 'fail',
        }"
        :status="info.auditState"
        :show-bg="false"
      >
        {{ info.auditStateName }}
      </DotStatus>
      <span style="margin-left: 20px">审核人：{{ info.correctionName }}</span>
      <span class="time">审核时间：{{ info.correctionTime }}</span>
    </div>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" setup>
.address {
  display: inline-block;
  width: 15px;
  height: 15px;
  background: url('@/assets/address.png');
  background-size: 100% 100%;
  margin-left: 10px;
}
.down-descriptions {
  border-top: 0;
}
.error-detail {
  margin-top: 20px;
  color: rgb(154, 154, 154);
  display: flex;
  .time {
    margin-left: 15px;
    color: rgb(154, 154, 154);
  }
}
</style>
