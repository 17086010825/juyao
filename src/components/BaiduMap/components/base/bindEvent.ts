/*
 * @Author: bowen
 * @Date: 2022-11-16 08:49:35
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-16 09:06:14
 * @Description: 绑定事件
 */
import events from './events'

/**
 * @description: 绑定事件
 * @param {*} instance 实例
 * @param {*} instanceName 组件名称
 * @param {*} attrs 组件透传事件
 * @return {*}
 */
export default function (instance, componentName, attrs) {
  const ev = events[componentName]
  ev &&
    ev.forEach((event) => {
      // 事件名称 去除on后转为小写
      const hasOn = event.slice(0, 2) === 'on'
      const eventName = (hasOn ? event.slice(2) : event).toLowerCase()
      // 透传过来的方法
      const listenerFn: any = attrs[event]
      // 透传过来的方法存在时 对实例绑定监听事件
      listenerFn && instance.addEventListener(eventName, listenerFn)
    })
}
