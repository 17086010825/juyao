/*
 * @Description: 上传图片
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-28 13:21:19
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-16 14:08:18
 */
import OSS from 'ali-oss'
import * as commonApi from '@/api/common'
import { ElImageViewer, ElMessage } from 'element-plus'

const useImageUpload = () => {
  const client = new OSS({
    region: 'oss-cn-hangzhou',
    accessKeyId: 'LTAI5tSZpXVVr3VCcTPxamXH',
    accessKeySecret: 'BTCyacFFA9nykKG3YC22eElGz8ewlu',
    bucket: 'hzfc-test',
  })

  const ossHeaders = {
    // 指定Object的存储类型。
    'x-oss-storage-class': 'Standard',
    // 指定Object的访问权限。
    'x-oss-object-acl': 'private',
    // 设置Object的标签，可同时设置多个标签。
    'x-oss-tagging': 'Tag1=1&Tag2=2',
    // 指定PutObject操作时是否覆盖同名目标Object。此处设置为true，表示禁止覆盖同名Object。
    'x-oss-forbid-overwrite': 'true',
  }

  // 获取oss实际存储地址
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
  const handleCompressImages = async (fileType, uploadUrls: string[]) => {
    try {
      const res = await commonApi.commonUploadImage(fileType, uploadUrls)
      ElMessage.success('上传成功!')
      return res.data || []
    } catch (err) {
      ElMessage.error(err.msg || '上传失败!')
    }
  }

  // 校验图片尺寸是否符合规定大小
  const validateImg = (file: any, props) => {
    return new Promise((resolve) => {
      const url = window.URL.createObjectURL(file)
      const image = new Image()
      image.src = url
      image.onload = () => {
        if (props.limitWidth === null && props.limitHeight === null) {
          // 限制最小宽度
          if (props.minWidth) {
            if (image.width < props.minWidth) {
              return resolve(0)
            } else {
              return resolve(1)
            }
          }
          // 限制图片尺寸
          if (props.maxSize) {
            // 单位：M
            if (props.maxSizeUnit === 'M') {
              if (file.size / 1024 / 1024 > props.maxSize) {
                resolve(0)
              } else {
                resolve(1)
              }
            }

            // 单位：Kb
            if (props.maxSizeUnit === 'Kb') {
              if (file.size / 1024 > props.maxSize) {
                resolve(0)
              } else {
                resolve(1)
              }
            }
          }
        } else {
          // 仅限制长度
          if (props.limitWidth && !props.limitHeight) {
            if (image.width === props.limitWidth) {
              resolve(1)
            } else {
              resolve(0)
            }
          }

          // 仅限制宽度
          if (!props.limitWidth && props.limitHeight) {
            if (image.height === props.limitHeight) {
              resolve(1)
            } else {
              resolve(0)
            }
          }

          // 长度和宽度都限制
          if (props.limitWidth && props.limitHeight) {
            if (
              image.width === props.limitWidth &&
              image.height === props.limitHeight
            ) {
              resolve(1)
            } else {
              resolve(0)
            }
          }
        }
      }
    }).catch((err) => {
      // eslint-disable-next-line no-console
      console.log('validateImg err:>>', err)
    })
  }

  // 限制图片尺寸上传尺寸
  const checkImageSize = async (e: Event, props) => {
    let isPassed = true

    // @ts-ignore
    const files = e.target.files || []
    const flags = []
    for (const file of files) {
      const result = await validateImg(file, props)
      console.log(
        '🚀 ~ file: useImageUpload.ts:148 ~ checkImageSize ~ result:',
        result,
      )
      flags.push(result)
    }

    if (flags.includes(0)) isPassed = false
    return isPassed
  }

  // 上传图片并返回格式化好的图片集合
  const handleChange = async (
    e: Event,
    props,
    emits,
    uploadRef,
    izUseEmits: boolean = true,
  ) => {
    const target = e.target as HTMLInputElement
    const uploadFile = target.files || []

    if (uploadFile.length === 0) return
    const isPassed = await checkImageSize(e, props)
    if (!isPassed) {
      let message = ``

      if (props.limitWidth === null && props.limitHeight === null) {
        if (props.maxSize !== 999) {
          message = `图片大小应小于${props.maxSize}${props.maxSizeUnit}!`
        } else if (props.minWidth) {
          console.log(789)
          message = `图片宽度应大于${props.minWidth}px!`
        }
      } else {
        if (props.limitWidth && !props.limitHeight) {
          message = `图片横向尺寸必须为${props.limitWidth}px`
        } else if (!props.limitWidth && props.limitHeight) {
          message = `图片纵向尺寸必须为${props.limitHeight}px`
        } else if (props.limitWidth && props.limitHeight) {
          message = `图片尺寸必须为${props.limitWidth}px * ${props.limitHeight}px`
        } else if (props.maxSize !== 999) {
          message = `图片大小应小于${props.maxSize}${props.maxSizeUnit}!`
        }
      }

      // 清空已选择文件
      uploadRef.value = null

      ElMessage.error(message)
      return false
    }

    // 1.获取图片上传路径
    const address = await getOssImgAddress(props.fileType)

    // 2.上传oss
    const uploadUrls = await uploadFileWithOss(address, uploadFile)

    // 3.处理图片&压缩
    const resultData = await handleCompressImages(props.fileType, uploadUrls)
    console.log('🚀 ~ file: useImageUpload.ts:150 ~ resultData', resultData)

    // let resultList = []
    // if (resultData && resultData?.urlPaths?.length > 0) {
    //   // resultList = (resultData.urlPaths || []).map((v) => resultData.urlPrefix + v)
    //   resultList = (resultData.urlPaths || []).map((v) => v)
    // }
    console.log('resultList::::', resultData)
    const original = props.imgList || []
    const current: string[] = [...original, ...resultData]
    if (izUseEmits) {
      emits('upload', current)
    }
    return current
  }

  return {
    client,
    handleChange,
  }
}

export default useImageUpload
