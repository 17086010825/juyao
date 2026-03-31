<!--
 * @Description: VR及图片
 * @Date: 2023-01-13 13:59:33
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-24 13:58:31
 * @FilePath: \juyao-platform\src\views\house\second\detail\components\VR\VRIndex.vue
-->
<script lang="ts" setup>
import TitleBar from '@/components/TitleBar/index.vue'
import HouseImg from './HouseImg.vue'
import RelevantImg from './RelevantImg.vue'
import ApartmentImg from './ApartmentImg.vue'
import imgDialog from '@/views/house/second/detail/dialog/houseImg/imgDialog.vue'
import Gif from '@/assets/mgg.gif'
import { useVRStore } from '@/views/house/second/detail/store/useVRStore'

const {
  VRImgState,
  VRlist,
  VRDetail,
  getHouseList,
  uploadHouseImg,
  dialogState,
  changeHouseImg,
  uploadRelevant,
  getButton,
} = useVRStore()
const props = defineProps({
  id: String, //房源id
  codeVillage: String, //小区code
  code: String, //房源code
})
watchEffect(() => {
  VRImgState.id = props.id
})

const houseImgRef = ref(null)
const relevantImgRef = ref(null)
// 上传图片刷新列表
const refreshList = () => {
  switch (dialogState.title) {
    case '上传房屋图片':
      getHouseList()
      break
    case '修改房屋图片类型':
      getHouseList()
      break
    case '上传相关图片':
      relevantImgRef.value.relevantList()
      break
  }
}
getHouseList()
getButton()
</script>
<template>
  <div>
    <!-- vr -->
    <TitleBar>
      <template #title>VR</template>
    </TitleBar>
    <div class="VR">
      <div
        v-for="item in VRlist"
        :key="item.id"
        class="img-box"
        @click="VRDetail(item)"
      >
        <img class="VR-img" :src="item.src" />
        <img class="gif" :src="Gif" />
      </div>
    </div>
    <!-- 房屋照片 -->
    <div v-loading="dialogState.houseLoading">
      <HouseImg
        :id="id"
        ref="houseImgRef"
        :code="code"
        :img-list="VRImgState.houseImg"
        @upload="uploadHouseImg"
        @refresh="getHouseList"
        @change-type="changeHouseImg"
      />
    </div>
    <!-- 相关图片 -->
    <RelevantImg :id="id" ref="relevantImgRef" @upload="uploadRelevant" />
    <!-- 户型图 -->

    <ApartmentImg
      :id="id"
      :code-village="codeVillage"
      :code="code"
      @upload="VRImgState.dialog = true"
    />

    <!-- 上传图片 -->
    <imgDialog
      v-if="VRImgState.dialog"
      :id="id"
      type="second_house"
      :code="code"
      :title="dialogState.title"
      :house-type-list="dialogState.houseTypeList"
      @refresh="refreshList"
      @on-cancel="VRImgState.dialog = false"
    />
  </div>
</template>
<style lang="scss" scoped>
.VR {
  display: flex;
  .img-box {
    position: relative;
    margin-right: 10px;
    cursor: pointer;
    .VR-img {
      width: 170px;
      height: 130px;
    }
    .gif {
      width: 52px;
      height: 52px;
      position: absolute;
      top: 50%;
      left: 50%;
      margin-left: -26px;
      margin-top: -26px;
    }
  }
}
</style>
