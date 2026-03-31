<!--直接v-model绑定就行了-->
<template>
  <div
    :class="{ fullscreen: state.fullscreen }"
    class="tinymce-container"
    :style="{ width: containerWidth }"
  >
    <textarea :id="state.tinymceId" class="tinymce-textarea" />
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import plugins from './plugins'
import toolbar from './toolbar'
import load from './dynamicLoadScript'
import OSS from 'ali-oss'
import useUpload from '@/hook/useUpload'
import * as commonApi from '@/api/common'
import { errorMessage } from '@/utils/message'
const tinymceCDN =
  'http://erp.hezhongfangchan.com:8085/asset/tinymce/tinymce.min.js'
const client = new OSS({
  region: 'oss-cn-hangzhou',
  accessKeyId: 'LTAI5tSZpXVVr3VCcTPxamXH',
  accessKeySecret: 'BTCyacFFA9nykKG3YC22eElGz8ewlu',
  bucket: 'hzfc-test',
})
const getOssImgAddress = async (fileType) => {
  const res = await commonApi.commonOssUploadAddress(fileType)
  return res.data || ''
}

// oss上传文件
const uploadFileWithOss = async (address, files) => {
  const uploadUrls = []
  for (const file of files) {
    try {
      // @ts-ignore
      const uploadPath = `${address}${file.name}`
      await client.put(uploadPath, file)
      uploadUrls.push(uploadPath)
    } catch {
      ElMessage.error('上传失败!')
    }
  }
  return uploadUrls
}

// 处理图片&压缩&保存到服务器
const handleCompressImages = async (fileType, uploadUrls) => {
  try {
    const res = await commonApi.commonUploadImage(fileType, uploadUrls)
    ElMessage.success('上传成功!')
    return res.data || []
  } catch (err) {
    ElMessage.error(err.msg || '上传失败!')
  }
}

const props = defineProps({
  shortVersion: {
    type: Boolean,
    default: true,
  }, // 是否是简版
  id: {
    type: String,
    default() {
      return `vue-tinymce-${Date.now()}${(Math.random() * 1000).toFixed(0)}`
    },
  },
  modelValue: {
    type: String,
    default: '',
  },
  toolbar: {
    type: Array,
    required: false,
    default() {
      //     return [
      //       "undo redo restoredraft | cut copy paste | forecolor backcolor bold italic underline strikethrough | alignleft aligncenter alignright alignjustify outdent indent | \
      // styleselect formatselect fontselect fontsizeselect | bullist numlist | blockquote subscript superscript removeformat | \
      // table image hr insertdatetime preview ",
      //     ];
      return []
    },
  },
  menubar: {
    type: String,
    default: '',
  },
  height: {
    type: [Number, String],
    required: false,
    default: 360,
  },
  width: {
    type: [Number, String],
    required: false,
    default: 'auto',
  },
})
const emits = defineEmits(['update:modelValue'])
const state = reactive({
  hasChange: false,
  hasInit: false,
  tinymceId: props.id,
  fullscreen: false,
  languageTypeList: {
    en: 'en',
    zh: 'zh_CN',
    es: 'es_MX',
    ja: 'ja',
  },
})

const containerWidth = computed(() => {
  const width = props.width as any
  if (/^[\d]+(\.[\d]+)?$/.test(width)) {
    // matches `100`, `'100'`
    return `${width}px`
  }
  return width
})

watch(
  () => props.modelValue,
  (val) => {
    if (!state.hasChange && state.hasInit) {
      // @ts-ignore
      nextTick(() => window.tinymce.get(state.tinymceId).setContent(val || ''))
    }
  },
)

function init() {
  // dynamic load tinymce from cdn
  load(tinymceCDN, (err) => {
    if (err) {
      errorMessage(err.message)
      return
    }
    initTinymce()
  })
}

function initTinymce() {
  // @ts-ignore

  window.tinymce.init({
    selector: `#${state.tinymceId}`,
    branding: false,
    // content_css: '/static/tinymce.css',
    // language: this.languageTypeList['zh'],
    language_url: '/languages/zh_CN.js',
    height: props.height,
    body_class: 'panel-body ',
    object_resizing: true,
    // @ts-ignore
    //  outdent indent undo redo

    toolbar: state.shortVersion
      ? [
          'bold forecolor backcolor italic underline strikethrough alignleft aligncenter alignright styleselect formatselect fontselect fontsizeselect bullist numlist image table',
        ]
      : props.toolbar.length > 0
      ? props.toolbar
      : toolbar,
    menubar: props.menubar,
    plugins,
    images_upload_url: true,
    images_reuse_filename: true,
    end_container_on_empty_block: true,
    powerpaste_word_import: 'clean',
    code_dialog_height: 450,
    code_dialog_width: 1000,
    advlist_bullet_styles: 'square',
    advlist_number_styles: 'default',
    imagetools_cors_hosts: [],
    // default_link_target: "_blank",
    default_link_href: '#top',
    link_title: false,
    nonbreaking_force_tab: true, // inserting nonbreaking space &nbsp; need Nonbreaking Space Plugin
    image_advtab: true,
    link_context_toolbar: true,
    // link_list: [
    //   { title: "My page 1", value: "http://www.tinymce.com" },
    //   { title: "My page 2", value: "http://www.moxiecode.com" },
    // ],
    link_class_list: [
      { title: '可点击', value: 'HEZHONG' },
      { title: 'None', value: '' },
    ],
    link_name_list: [
      { title: '可点击', value: 'clickable2' },
      // { title: 'None', value: '' },
    ],
    // image_list: [
    //   { title: "My page 1", value: "http://www.tinymce.com" },
    //   { title: "My page 2", value: "http://www.moxiecode.com" },
    // ],
    image_class_list: [
      { title: 'None', value: '' },
      { title: '图片浮于文字底部', value: 'class-name1' },
    ],
    importcss_append: true,
    image_caption: true,
    quickbars_selection_toolbar:
      'bold italic | quicklink h2 h3 blockquote quickimage quicktable',
    noneditable_noneditable_class: 'mceNonEditable',
    toolbar_mode: 'sliding',
    spellchecker_whitelist: ['Ephox', 'Moxiecode'],
    tinycomments_mode: 'embedded',
    content_style: '.mymention{ color: gray; }',
    contextmenu: 'link image imagetools table configurepermanentpen',
    a11y_advanced_options: true,
    extended_valid_elements: 'a[id|class]',
    mentions_selector: '.mymention',

    init_instance_callback: (editor) => {
      // 初始化实例回调
      if (props.modelValue) {
        editor.setContent(props.modelValue)
      }
      state.hasInit = true
      editor.on('NodeChange Change KeyUp SetContent', () => {
        state.hasChange = true
        emits('update:modelValue', editor.getContent())
      })
    },
    setup(editor) {
      editor.on('FullscreenStateChanged', (e) => {
        state.fullscreen = e.state
      })
    },

    // it will try to keep these URLs intact
    // https://www.tiny.cloud/docs-3x/reference/configuration/Configuration3x@convert_urls/
    // https://stackoverflow.com/questions/5196205/disable-tinymce-absolute-to-relative-url-conversions
    convert_urls: false,
    async images_upload_handler(blobInfo, success, failure, progress) {
      // const formData = new FormData()
      // formData.append('photos', blobInfo.blob())
      const blob = blobInfo.blob()
      const file = new window.File([blob], blob.name, { type: blob.type })
      try {
        // 1.获取图片上传路径
        const address = await getOssImgAddress('user')

        // 2.上传oss
        const uploadUrls = await uploadFileWithOss(address, [file])

        // 3.处理图片&压缩
        const resultData = await handleCompressImages('user', uploadUrls)
        console.log('🚀 ~ file: useImageUpload.ts:150 ~ resultData', resultData)
        if (resultData?.length) {
          success(resultData[0])
        } else {
          //
        }
      } catch {
        //
      }
    },
  })
}

function destroyTinymce() {
  // @ts-ignore

  const tinymce = window.tinymce.get(state.tinymceId)
  if (state.fullscreen) {
    tinymce.execCommand('mceFullScreen')
  }

  if (tinymce) {
    tinymce.destroy()
  }
}

function setContent(value) {
  // @ts-ignore

  window.tinymce.get(state.tinymceId).setContent(value)
}

function getContent() {
  // @ts-ignore

  window.tinymce.get(state.tinymceId).getContent()
}

function imageSuccessCBK(arr) {
  // @ts-ignore

  arr.forEach((v) =>
    window.tinymce
      .get(state.tinymceId)
      .insertContent(`<img class="wscnph" src="${v.url}" >`),
  )
}

onMounted(() => {
  init()
})

onActivated(() => {
  // @ts-ignore

  if (window.tinymce) {
    initTinymce()
  }
})
onDeactivated(() => {
  destroyTinymce()
})
onUnmounted(() => {
  destroyTinymce()
})
</script>

<style lang="scss" scoped>
.tinymce-container {
  position: relative;
  line-height: normal;
}

.tinymce-container {
  .mce-fullscreen {
    z-index: 10000;
  }
}

.tinymce-textarea {
  visibility: hidden;
  z-index: -1;
}

.editor-custom-btn-container {
  position: absolute;
  right: 4px;
  top: 4px;
  /*z-index: 2005;*/
}

.fullscreen .editor-custom-btn-container {
  z-index: 10000;
  position: fixed;
}

.editor-upload-btn {
  display: inline-block;
}
</style>
