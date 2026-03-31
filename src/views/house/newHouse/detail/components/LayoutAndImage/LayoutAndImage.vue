<!--
 * @Author: bowen
 * @Date: 2022-10-12 09:07:40
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 09:01:53
 * @Description: 户型图及图片
-->
<script setup lang="ts">
import BlueTitleBar from '@/components/TitleBar/blue.vue'
import ImageView from './components/ImageView/ImageView.vue'
import useList from './hooks/useList'
import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()

const props = defineProps({
  id: { type: String, required: true },
})

const activeLayoutBtn = ref(0)
const activeBtn = ref(0)
const activeBtnImages = ref([])

const previewImgStatus = ref(false)
const previewImgIndex = ref(0)
const previewImgsList = ref([])

const activeLayoutImages = ref([])

const { layoutImageList, getLayoutList, imageList, getImageList } = useList(
  props.id,
)

/**
 * @description: 户型图切换
 * @param {*} id
 * @return {*}
 */
const handleLayoutBtnClick = (roomType) => {
  activeLayoutBtn.value = roomType
  layoutImageList.value.forEach((item) => {
    if (item.roomType === roomType) {
      activeLayoutImages.value = item.detailVOList
    }
  })
}

/**
 * @description: 图片切换
 * @param {*} id
 * @return {*}
 */
const handleBtnClick = (imageType) => {
  activeBtn.value = imageType
  imageList.value.forEach((item) => {
    if (item.imageType === imageType) {
      activeBtnImages.value = item.imageVOList
    }
  })
}

/**
 * @description: 户型图查看大图
 * @return {*}
 */
const handlePreviewLayout = (index) => {
  previewImgStatus.value = true
  previewImgIndex.value = index
}

/**
 * @description:预览
 * @return {*}
 */
const handlePreview = (index) => {
  previewImgStatus.value = true
  previewImgIndex.value = index
}

watch(
  () => imageList.value,
  (arr) => {
    activeBtnImages.value = arr[0].imageVOList
  },
)
watch(
  () => layoutImageList.value,
  (arr) => {
    arr.sort((a, b) => {
      return a.roomType - b.roomType
    })
    activeLayoutImages.value = arr[0].detailVOList
  },
)

getLayoutList()
getImageList()

initEnum()
</script>

<template>
  <div>
    <BlueTitleBar>
      <template #title>户型图管理</template>
    </BlueTitleBar>
    <el-button-group class="btn_group">
      <el-button
        v-for="item in layoutImageList"
        :key="item.roomType"
        :type="item.roomType === activeLayoutBtn ? 'info' : 'default'"
        @click="handleLayoutBtnClick(item.roomType)"
      >
        {{ `${item.roomTypeName}${item.count ? '(' + item.count + ')' : ''}` }}
      </el-button>
    </el-button-group>
    <div style="margin-bottom: 24px">
      <el-space wrap :size="20">
        <div
          v-for="(item, index) in activeLayoutImages"
          :key="item.id"
          class="layout_card"
        >
          <ImageView
            :url="item.houseTypeMapUrl"
            width="300"
            height="240"
            :flag-operation="item.flagOperation"
            :data="item"
            :enum-map="enumMap"
          >
            <div
              class="hover_text"
              @click="
                () => {
                  if (item.flagMultiStorey) {
                    handlePreviewLayout(0)
                    previewImgsList = item.muchFloorVOList.map((i) => i.url)
                    return
                  }
                  handlePreviewLayout(index)
                  previewImgsList = activeLayoutImages.map(
                    (i) => i.houseTypeMapUrl,
                  )
                }
              "
            >
              预览户型
            </div>
            <!-- TODO:vr跳转 -->
            <div v-if="item.flagVr" class="hover_text">查看VR</div>
          </ImageView>
          <div class="layout_info">
            <div class="flex">
              <div>居室：{{ item.room }}</div>
              <div>建面：{{ item.areaBuild }}m²</div>
            </div>
            <div class="flex">
              <div>参考单价：{{ item.referencePrice }}元/m²</div>
              <div>参考总价：{{ item.referenceTotalPrice }}万</div>
            </div>
            <div>关联座栋：{{ item.blockName }}</div>
          </div>
        </div>
      </el-space>
    </div>

    <BlueTitleBar>
      <template #title>楼盘图片管理</template>
    </BlueTitleBar>
    <el-button-group class="btn_group">
      <el-button
        v-for="item in imageList"
        :key="item.imageType"
        :type="item.imageType === activeBtn ? 'info' : 'default'"
        @click="handleBtnClick(item.imageType)"
      >
        {{ `${item.imageTypeName}${item.count ? '(' + item.count + ')' : ''}` }}
      </el-button>
    </el-button-group>

    <el-space wrap :size="20">
      <ImageView
        v-for="(item, index) in activeBtnImages"
        :key="item.id"
        :url="item.imageUrl"
      >
        <div
          class="hover_text"
          @click="
            () => {
              handlePreview(index)
              previewImgsList = activeBtnImages.map((i) => i.imageUrl)
            }
          "
        >
          预览
        </div>
      </ImageView>
    </el-space>
  </div>

  <el-image-viewer
    v-if="previewImgStatus"
    :initial-index="previewImgIndex"
    :url-list="previewImgsList"
    @close="previewImgStatus = false"
  />
</template>

<style lang="scss" scoped>
.btn_group {
  display: block;
  margin-bottom: 24px;
}
.btn_tools {
  display: flex;
  justify-content: space-between;
  margin-bottom: 24px;
}

.flex {
  display: flex;
  justify-content: space-between;
}
.layout_card {
  background-color: rgb(240, 240, 240);
  border-bottom-left-radius: 2.5px;
  border-bottom-right-radius: 2.5px;
  .layout_info {
    padding: 12px;
    font-size: 14px;
  }
}

.hover_text {
  color: var(--el-fill-color);
  font-size: 14px;
  cursor: pointer;
  &:hover {
    color: var(--el-color-primary);
  }
}
</style>
