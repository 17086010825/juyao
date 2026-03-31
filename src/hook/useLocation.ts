/**
 * @Path src\hook\useLocation.ts
 * @Description 调用地址栏的方法
 * @verson: 1.0
 * @Author: wudongyu
 * @LastDate: 2022-11-29  14:35
 * @LastEditors: dongyu.wu
 * @Date:  2022-11-29  14:35
 */

const useLocation = () => {
  //@ts-ignore
  // 地址栏?后面的参数
  const params = Object.fromEntries(new URLSearchParams(`?${location.href.split('?')[1]}`)) as any
  return {
    params,
  }
}

export default useLocation
