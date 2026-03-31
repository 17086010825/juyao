/*
 * @Description:上传组件参数
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-18 10:41:11
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-06 13:10:16
 */
import { getHttpPrefixUrl, getToken } from '@/utils/auth'

const useUpload = () => {
  console.log('getHttpPrefixUrl:::::::::', getHttpPrefixUrl())
  const action = `${getHttpPrefixUrl()}commons/files/path/uploadImage`
  const fileAction = `${getHttpPrefixUrl()}commons/files/fileUploadMore`
  const token = `Bearer ${getToken()}`
  const diyPath = (src) => {
    return `${getHttpPrefixUrl()}${src}`
  }
  return {
    token,
    action,
    fileAction,
    diyPath,
  }
}
export default useUpload
