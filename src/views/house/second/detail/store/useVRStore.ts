
/*
 * @Description: VR及图片人
 * @Date: 2023-01-14 16:30:14
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-21 08:54:46
 * @FilePath: \juyao-business\src\views\house\second\detail\store\useVRStore.ts
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/house/second/detail'
import axios from 'axios'
import FileSaver from 'file-saver'
import JSZip from 'jszip'
import { useJump } from '@/hook'

export const useVRStore = defineStore('VRImg', () => {
  const { jumpQuery } = useJump()

  const VRImgState = reactive({
    id: '',
    active: 'baseInfo',
    dialog: false,
    houseImg: [],
    buttonAuth: {},//按钮权限
  })
  const dialogState = reactive({
    title: '',
    houseLoading: false,
    houseTypeList: [], //修改房屋类型
  })
  const VRlist = reactive([
    {
      id: 1,
      src: 'http://139.215.226.91/3911/second/2022/08/21/2060649778962859_1661049730740.jpg',
      vrUrl: 'http://139.215.226.91//3911/vr/2022/08/21/FY-20-348287/vtour/tour.html',
    },
    {
      id: 2,
      src: 'http://139.215.226.91/3911/second/2022/08/21/2060649778962859_1661049730740.jpg',
      vrUrl: 'http://139.215.226.91//3911/vr/2022/08/21/FY-20-348287/vtour/tour.html',
    },
    {
      id: 3,
      src: 'http://139.215.226.91/3911/second/2022/08/21/2060649778962859_1661049730740.jpg',
      vrUrl: 'http://139.215.226.91//3911/vr/2022/08/21/FY-20-348287/vtour/tour.html',
    },
    {
      id: 4,
      src: 'http://139.215.226.91/3911/second/2022/08/21/2060649778962859_1661049730740.jpg',
      vrUrl: 'http://139.215.226.91//3911/vr/2022/08/21/FY-20-348287/vtour/tour.html',
    },
  ])

  // 跳转VR
  const VRDetail = (item) => {
    // views/house/second/detail/components/VR/Preview
    jumpQuery('preview', {
      type: 'single',
      info: item,
    })
  }
  // 获取房屋图片
  const getHouseList = async () => {
    dialogState.houseLoading = true
    const res = await api.houseSecondImages(VRImgState.id).catch(() => {
      dialogState.houseLoading = false
    })
    VRImgState.houseImg = res.data || []
    dialogState.houseLoading = false
  }
  // 获取按钮权限
  const getButton = () => {
    api.imageButton(VRImgState.id).then(res => {
      console.log("🚀 ~ file: useVRStore.ts:55 ~ api.imageButton ~ res:", res)
      VRImgState.buttonAuth = res.data || {}
    })
  }
  // 上传房屋图片
  const uploadHouseImg = () => {
    dialogState.title = '上传房屋图片'
    VRImgState.dialog = true
    dialogState.houseTypeList = []
  }
  // 修改房屋图片类型
  const changeHouseImg = (e) => {
    dialogState.title = '修改房屋图片类型'
    VRImgState.dialog = true
    dialogState.houseTypeList = e
  }

  // 上传相关图片
  const uploadRelevant = () => {
    dialogState.title = '上传相关图片'
    VRImgState.dialog = true
    dialogState.houseTypeList = []
  }
  // 下载
  const moreLoad = (arr, message, moreLoad) => {
    const zip = new JSZip()
    const cache = {}
    const promises = []
    arr.forEach((item) => {
      console.log('🚀 ~ file: useVRStore.ts:95 ~ arr.forEach ~ item', item)
      if (moreLoad) {
        item.floorLayersList?.forEach((e) => {
          getZip(promises, e.imageUrl, zip, cache)
        })
      } else {
        getZip(promises, item.imageUrl, zip, cache)
      }
    })
    Promise.all(promises).then(() => {
      zip
        .generateAsync({ type: 'blob' })
        .then((content) => {
          // 生成二进制流
          FileSaver.saveAs(content, message) // 利用file-saver保存文件  自定义文件名
        })
        .catch(() => {
          ElMessage.error('下载失败')
        })
    })
  }
  // zip聚合
  const getZip = (promises, imageUrl, zip, cache) => {
    const promise = getImgArrayBuffer(imageUrl).then((data) => {
      zip.file(`img/${data.size}.webp`, data, {
        binary: true,
      }) // 逐个添加文件
      cache[`img/${data.size}.webp`] = data
    })
    promises.push(promise)
  }

  // 通过url 转为blob格式的数据(下载图片)
  const getImgArrayBuffer = (url) => {
    return new Promise((resolve, reject) => {
      // 通过请求获取文件blob格式
      const xmlhttp = new XMLHttpRequest()
      xmlhttp.open('GET', url, true)
      xmlhttp.responseType = 'blob'
      xmlhttp.onload = function (res) {
        if (xmlhttp.status == 200) {
          resolve(xmlhttp.response)
        } else {
          reject(xmlhttp.status)
        }
      }
      xmlhttp.send()
    })
  }
  return {
    VRImgState,
    VRlist,
    VRDetail,
    getHouseList,
    uploadHouseImg,
    dialogState,
    moreLoad,
    changeHouseImg,
    uploadRelevant,
    getButton
  }
})
