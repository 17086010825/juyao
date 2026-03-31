/*
 * @Author: bowen
 * @Date: 2022-09-08 14:34:52
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-08 15:04:19
 * @Description: file content
 */
import router from '@/router'
export const jumpSXYDetail = (path, params = {}) => {
  const pathName = `/businessSchool/broker/${path}`
  router.push({
    path: pathName,
    query: {
      ...params,
      t: Date.now(),
      // activeName: num,
      // path: this.$route.path,
    },
  })
}
