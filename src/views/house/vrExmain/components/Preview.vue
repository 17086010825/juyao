<!--
 * @Description: 户型图审核
 * @Date: 2023-01-14 16:08:21
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-17 16:29:56
 * @FilePath: \juyao-platform\src\views\house\vrExmain\components\Preview.vue
-->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRoute } from 'vue-router'
import RejectDialogVue from '@/views/material/components/dialog/RejectDialog.vue'
const route = useRoute()
const state = reactive({
  loading: false,
  floorActived: 0,
  showFloor: false,
  floorList: [],
  checkStatus: '',
  clickFloor: 0,
  url: '',
  planUrl: '',
  rejectDialog: false,
  showBtn: true,
})
const type = computed(() => {
  // 是否多层
  return route.query.type
})
const dialogType = computed(() => {
  // 是否是预览
  return route.query.dialogType
})
console.log('🚀 ~ file: Preview.vue:26 ~ type.value', route.query)

// 单层vr预览
if (type.value === 'single') {
  state.url = route.query.vrUrl
  state.planUrl = route.query.planUrl
  console.log('🚀 ~ file: Preview.vue:30 ~ route.query', route.query)
}

// 多层vr预览
if (type.value === 'more') {
  // 是否展示多层
  state.showFloor = route.query.showFloor ? (route.query.showFloor as any) : false
  // 多层楼层信息
  state.floorList = route.query.floorList ? JSON.parse(route.query.floorList) : []
  // 多层楼层索引
  state.clickFloor = route.query.clickFloor ? ((route.query.clickFloor - 1) as any) : 0
  // 接受父级楼层层数
  state.floorActived = state.clickFloor
  // 获取楼层vr
  state.url = state.floorList[state.clickFloor].vrUrl
  // 获取楼层户型图
  state.planUrl = state.floorList[state.clickFloor].planUrl
}

// 楼层选择
const floorClick = (index) => {
  state.floorActived = index
  state.url = state.floorList[index].vrUrl
  state.planUrl = state.floorList[index].planUrl
}

// 提交驳回
const handleRejectSubmit = (remark, data, type) => {
  state.rejectDialog = false
  state.showBtn = false
}
//通过
const onPass = () => {
  const floor = type.value === 'more' ? 1 : 0
  const text = floor ? '是否确认审核通过全部楼层VR？' : '确认通过该VR?'
  ElMessageBox.confirm(text, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    ElMessage.success('审核成功')
    state.showBtn = false
  })
}
</script>
<template>
  <div class="container">
    <el-image
      style="width: 200px; height: 200px"
      :src="state.planUrl"
      :zoom-rate="1.2"
      :preview-src-list="[state.planUrl]"
      :initial-index="4"
      fit="cover"
    />
    <div v-if="state.showBtn && dialogType === 'examine'" class="btn-box">
      <el-button type="danger" @click="state.rejectDialog = true">驳回</el-button>
      <el-button type="primary" @click="onPass">通过</el-button>
    </div>
    <div v-if="state.showFloor" class="floor">
      <div
        v-for="(item, index) in state.floorList"
        :key="index"
        :class="state.floorActived === index ? 'floor-item-actived' : 'floor-item'"
        @click="floorClick(index)"
      >
        {{ item.floorNum }} 层
        <span v-if="state.floorActived === index">√</span>
      </div>
    </div>

    <iframe id="vr_preview" class="vr-wrap" :src="state.url" />
    <!-- 驳回原因,公用 -->
    <RejectDialogVue
      v-if="state.rejectDialog"
      type="驳回"
      @determine="handleRejectSubmit"
      @cancel="state.rejectDialog = false"
    />
  </div>
</template>
<style lang="scss" scoped>
.container {
  position: relative;
  width: 100%;
  .floor {
    position: absolute;
    left: 0;
    top: 50%;
    margin-top: -80px;
    .floor-item {
      cursor: pointer;
      color: #fff;
      width: 100px;
      text-align: center;
      padding: 20px 0;
      background: #000000;
      opacity: 0.6;
      span {
        margin-left: 5px;
      }
    }
    .floor-item-actived {
      cursor: pointer;
      color: #fff;
      width: 100px;
      text-align: center;
      padding: 20px 0;
      background: #000000;
      opacity: 0.8;
      span {
        margin-left: 5px;
      }
    }
  }
  .plane-img {
    width: 200px;
    height: 200px;
    position: absolute;
    top: 10px;
    left: 10px;
  }
  .btn-box {
    position: absolute;
    right: 10px;
    top: 10px;
  }
}
.vr-wrap {
  width: 100vw;
  height: calc(100vh - 98px);
  border: none;
}
</style>
