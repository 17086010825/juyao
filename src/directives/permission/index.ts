/*
 * @Descriptive: 校验按钮指令
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-05-07 11:31:58
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 10:19:10
 */
import type { Directive, DirectiveBinding, VNode } from 'vue'
import { useGlobalStore } from '@/store/useGlobalStore'
import { nanoid } from '@/utils/uuid'

/**
 * @description:校验权限
 * @param {*} permCodes 当前用户拥有的权限code列表
 * @param {*} btnCode 按钮对应的权限code
 * @return {*}
 */
const examinePerm = (permCodes, btnCode) => {
  return permCodes?.includes(btnCode)
}
// table-column操作按钮 保存的父元素
const nodeList = new Map()

const examine = (
  el: HTMLElement,
  binding: DirectiveBinding,
  vNode: any,
  lifecycle: 'mounted' | 'updated',
) => {
  const { value } = binding

  if (value) {
    if (value.length === 1) {
      // 单独按钮校验
      // 按钮权限名称
      const btnPermName = value[0]
      if (btnPermName === 'noPerm' || localStorage.getItem('permSkip')) {
        return
      }
      // 校验后端返回的权限列表里是否包含当前按钮的权限名称
      const hasAuth =
        useGlobalStore().afterLoginInfo?.perms?.includes(btnPermName)
      // 没有权限
      if (!hasAuth) {
        // 因为按钮权限不像是table-column的操作权限需要动态变化 所以直接移除
        // 没有这个btn权限 移除dom
        el.parentNode?.removeChild(el)
      }
    } else if (value.length === 2) {
      if (localStorage.getItem('permSkip')) {
        return
      }
      // table-column操作按钮校验
      // 把所有使用按钮权限el的父元素都存上; 生成nanoid作为唯一值存入map中和元素dataset中,值为对应的父元素
      if (!el.dataset.authId) {
        el.dataset.authId = nanoid(10)
        nodeList.set(el.dataset.authId, el.parentNode)
      }

      // table 按钮校验
      // 后端返回的许可code
      const permCode = value[0]
      // 按钮code
      const btnCode = value[1]
      // 校验许可code 和 btn code 后判断是否有权限
      const hasAuth = examinePerm(permCode, btnCode)

      if (!hasAuth) {
        // 模拟v-if
        // 没有权限
        // 创建一个注释元素
        const comment = document.createComment(' No permission button ')
        // 设置value值
        Object.defineProperty(comment, 'setAttribute', {
          value: () => undefined,
        })
        // 用注释节点替换 当前页面元素
        vNode.elm = comment
        // 下面作为初始化操作 赋值为空
        vNode.text = ' '
        vNode.isComment = true
        vNode.context = undefined
        vNode.tag = undefined
        vNode.dirs = undefined
        // 判断当前元素是否是组件  如果是组件的话也替换成 注释元素
        if (vNode.componentInstance) {
          vNode.componentInstance.$el = comment
        }
        // 判断当前元素是否是文档节点或者是文档碎片节点
        if (el.parentNode) {
          // 从 DOM 树中删除 node 节点，除非它已经被删除了。
          el.parentNode.replaceChild(comment, el)
        }
      } else {
        // 有权限
        // 更新状态下 把想要展示的节点添加到 上次保存的父元素里
        if (lifecycle === 'updated') {
          nodeList.get(el.dataset.authId).appendChild(el)
        }
      }
    }
  } else {
    throw new Error('need roles! Like v-auth="[row.butPcPerm,PERM.xxx]"')
  }
}

export const auth: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding, vNode: any) {
    examine(el, binding, vNode, 'mounted')
  },
  updated(el: HTMLElement, binding: DirectiveBinding, vNode: any) {
    examine(el, binding, vNode, 'updated')
  },
}

/**
 * @description: 用于权限判断隐藏tab标签页
 * @param {*} permName
 * @return {*}
 */
export const authFn = (permName) => {
  if (permName === 'noPerm') {
    return
  }
  // 校验后端返回的权限列表里是否包含当前按钮的权限名称
  const hasAuth = useGlobalStore().afterLoginInfo?.perms?.includes(permName)
  // 没有权限
  if (!hasAuth) {
    // 因为按钮权限不像是table-column的操作权限需要动态变化 所以直接移除
    // 没有这个btn权限 移除dom
    return false
  }
  return true
}
