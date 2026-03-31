/*
 * @Description: 跳转详情页
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-13 09:24:33
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 19:56:20
 */
import router from '@/router'
import staticRouter from '../router/modules/static'
import { useMultiTagsStoreHook } from '@/store/modules/multiTags'

const useJump = () => {
  /**
   * 跳转项目内菜单
   * @param {string} name
   * @param {*} query
   */
  const jumpMenu = (name: string, query) => {
    router.push({ name, query })
  }
  /**
   * query方式跳转
   * url: /static/customerDetail
   * @param {string} name
   * @param {*} query
   */
  const jumpQuery = (name: string, query) => {
    const findRouter = staticRouter.children.find((v) => v.name === name)
    if (!findRouter) {
      throw new Error('useJump.ts line 20 ~ findRouter: name和static中的name不匹配!')
    }

    useMultiTagsStoreHook().handleTags('push', {
      path: findRouter.path,
      name,
      query,
      meta: {
        title: findRouter.meta.title,
      },
    })
    // 路由跳转
    router.push({ name, query })
  }

  /**
   * params 方式跳转
   * url: /static/customerDetail/:id
   * @param {string} name
   * @param {string} id
   */
  const jumpParams = (name: string, id: string) => {
    const findRouter = staticRouter.children.find((v) => v.name === name)
    if (!findRouter) {
      throw new Error('useJump.ts line 38 ~ findRouter: name和static中的name不匹配!')
    }
    useMultiTagsStoreHook().handleTags('push', {
      path: findRouter.path,
      name,
      params: { id },
      meta: {
        title: findRouter.meta.title,
      },
    })
    router.push({ name, params: { id } })
  }

  /**
   *  关闭指定标签页
   * @param {*} tagPath
   */
  const closeTag = (tagPath) => {
    const multiTags = useMultiTagsStoreHook()?.multiTags
    useMultiTagsStoreHook().handleTags('splice', tagPath)
    router.push({
      path: multiTags[(multiTags as any).length - 1].path,
    })
  }

  return {
    jumpQuery,
    jumpParams,
    jumpMenu,
    closeTag,
  }
}

export default useJump
