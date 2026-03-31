<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-07 15:09:18
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-08 10:06:19
 * @FilePath: \juyao-platform\src\components\Editor\Editor.vue
 * @Description: 富文本
-->
<template>
  <div class="home">
    <div id="richText" style="background-color: #fff" />
    <slot name="text" />
  </div>
</template>

<script lang="ts" setup>
import { nextTick, onMounted, ref, watch } from 'vue'
// import { uploadFile } from '@/api/message'
import { any } from 'vue-types'
import E from 'wangeditor'
import { ElMessage } from 'element-plus'
const props = defineProps({
  editorValue: {
    type: String,
    default: '',
  },
  limitImg: {
    type: Boolean,
    default: true,
  },
  // 是否禁用
  canUse: {
    type: Boolean,
    default: true,
  },
})
const emit = defineEmits(['getMsg'])
const phoneEditor: any = ref('')

watch(
  () => props.editorValue,
  (newValue, oldValue) => {
    // 富文本内容
    if (newValue !== phoneEditor.value.txt.html()) {
      phoneEditor.value.txt.html(newValue)
    }
  }
)
const seteditor = () => {
  phoneEditor.value = new E('#richText')
  if (phoneEditor.value != null) {
    phoneEditor.value.destroy() //判断编辑器是否被创建，如果创建了就先销毁。
  }
  // 上传图片到服务器，base64形式
  phoneEditor.value.config.uploadImgShowBase64 = true
  // 隐藏网络图片
  phoneEditor.value.config.showLinkImg = false
  // 创建一个富文本编辑器
  phoneEditor.value.create()
  phoneEditor.value.$textElem.attr('contenteditable', props.canUse)
  phoneEditor.value.config.uploadImgMaxSize = 10 * 1024 * 1024 //限制图片大小
  phoneEditor.value.config.onchange = (html) => {
    emit('getMsg', html)
  }
  // if (props.limitImg) {
  //   phoneEditor.value.config.customUploadImg = (files, insert) => {
  //     // 富文本里的上传图片
  //     const param = new FormData()
  //     param.append('photos', files[0])
  //     let reader = new FileReader()
  //     reader.readAsDataURL(files[0])
  //     reader.onload = function (e) {
  //       let img: any = new Image()
  //       img.src = e.target.result //获取编码后的值
  //       img.onload = function () {
  //         // 限制图片大小
  //         if (img.width >= 800 && img.width <= 1200) {
  //           uploadFile('upload', param).then((res) => {
  //             // 上传图片接口
  //             if (res.data) {
  //               insert(res.data.httpsDomainName + res.data.uris[0])
  //             }
  //           })
  //         } else {
  //           return ElMessage.error('上传图片宽度在800-1200之间')
  //         }
  //       }
  //     }
  //   }
  // }
}
onMounted(() => {
  seteditor()
  phoneEditor.value.txt.html(props.editorValue)
})
</script>
