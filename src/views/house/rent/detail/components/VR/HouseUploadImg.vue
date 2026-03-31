<!--
 * @Description: 二手房源详情图片上传 
 * @Date: 2023-01-15 15:50:12
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-17 10:59:58
 * @FilePath: \juyao-platform\src\views\house\second\detail\components\VR\HouseUploadImg.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'

const emit = defineEmits(['getImg'])

//限制图片宽度
const validateImg = (file) => {
  return new Promise((resolve) => {
    const url = window.URL.createObjectURL(file)
    const image = new Image()
    image.src = url
    image.onload = () => {
      console.log(image.width, image.height)
      if (image.width < 480 && image.height < 640) {
        resolve(false)
      } else {
        resolve(true)
      }
    }
  })
}
const handleChange = async (e) => {
  // 获取图片尺寸是否符合规则
  let isPassed = true
  const flags = []
  for (const file of e.target.files) {
    const result = await validateImg(file)
    flags.push(result)
  }
  if (flags.includes(false)) {
    isPassed = false
    return ElMessage.error('图片尺寸不得低于480px（宽） x640px（高）')
  }

  if (isPassed) {
    emit('getImg', e.target.files)
  }
}
</script>
<template>
  <div class="">
    <div class="upload-box">
      <el-button>选择图片</el-button>
      <input
        ref="uploadInput"
        class="upload-input"
        title="上传图片"
        type="file"
        multiple
        accept="image/gif, image/jpeg, image/jpg, image/png, image/GIF, image/JPEG, image/JPG, image/PNG"
        @change="handleChange($event)"
      />
    </div>
  </div>
</template>
<style lang="scss" scoped>
.upload-box {
  position: relative;
}
.upload-input {
  position: absolute;
  z-index: 7;
  width: 100px;
  height: 100%;
  opacity: 0;
  left: 0;
  cursor: pointer;
}
.upload-wrap {
  position: relative;
  border-radius: 2px;
  border: 1px solid #dadee9;
  overflow: hidden;
  background-color: #fff;
  margin: 0 16px 24px 0;
  cursor: pointer;
}
</style>
