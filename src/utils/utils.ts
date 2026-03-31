/*
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-05 15:47:16
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 20:31:53
 */
import { deepClone } from '@/utils/common'
import * as api from '@/api/export'

/**
 * @desc 保留两位小数
 * @param val
 * @returns
 */
export function toFixedTwo(val) {
  const n = Number(val)
  if (!Number.isNaN(n)) {
    const split = String(n.toFixed(2)).split('.')
    const intNum = Number.parseInt(split[0])
    return `${intNum.toLocaleString()}.${split[1]}`
  } else {
    return '-'
  }
}

export function timeFilter(createTime1) {
  let dateTime = ''
  if (!createTime1) {
    return ''
  }
  const createTime = String(createTime1)
  if (createTime.length == 8) {
    dateTime = `${createTime.slice(0, 4)}-${createTime.slice(
      4,
      6,
    )}-${createTime.slice(6, 8)}`
  } else if (createTime.length == 14) {
    dateTime = `${createTime.slice(0, 4)}-${createTime.slice(
      4,
      6,
    )}-${createTime.slice(6, 8)} ${createTime.slice(8, 10)}:${createTime.slice(
      10,
      12,
    )}:${createTime.slice(12, 14)}`
  }

  return dateTime
}

/**
 * 树转数组扁平化结构
 * 深度优先遍历  递归
 */
export function formatFlatteningTree(data) {
  const result = []
  data.forEach((item) => {
    const loop = (data) => {
      result.push({
        uuid: data.uuid,
        id: data.id,
        name: data.name,
        parentId: data.parentId,
      })
      const child = data.children
      if (child) {
        for (const element of child) {
          loop(element)
        }
      }
    }
    loop(item)
  })
  return result
}

/**
 * 数组转树形结构（UUID）
 * @param {*} arr
 * @param {*} pid
 * @return {*}
 */
export const arrayToTreeByUUID = (arr, pid) => {
  const result = []
  arr.forEach((item) => {
    if (item.pid === pid) {
      const itemChildren = arrayToTreeByUUID(arr, item.uuid)
      if (itemChildren.length) {
        item.children = itemChildren
      }
      result.push(item)
    }
  })
  return result
}

/**
 * 数组转树形结构
 * @param {*} arr
 * @param {*} pid
 * @return {*}
 */
export const arrayToTree = (arr, pid) => {
  const result = []
  arr.forEach((item) => {
    if (item.pid === pid) {
      const itemChildren = arrayToTree(arr, item.id)
      if (itemChildren.length) {
        item.children = itemChildren
      }
      result.push(item)
    }
  })
  return result
}

/**
 * 伪数组对象转平铺数组
 * @param {*} data
 * @param {*} result
 * @param {*} pid
 * @return {*}
 */
export const formatObjectToFlatArray = (data, result, pid) => {
  if (data.child) {
    result.push({
      uuid: data.uuid,
      id: data.id,
      pid,
      deptName: data.deptName,
    })
    formatObjectToFlatArray(data.child, result, data.uuid)
  } else {
    result.push({
      uuid: data.uuid,
      id: data.id,
      pid,
      deptName: data.deptName,
    })
  }
  return result
}

/**
 * 伪数组对象转平铺数组
 * @param {*} data
 * @param {*} result
 * @param {*} pid
 * @return {*}
 */
export const formatObjectToFlatArrayWithUUID = (data, result, pid) => {
  if (data.child) {
    result.push({
      uuid: data.uuid,
      id: data.id,
      pid,
      deptName: data.deptName,
      isPrivate: data.isPrivate || 0,
    })
    formatObjectToFlatArrayWithUUID(data.child, result, data.uuid)
  } else {
    result.push({
      uuid: data.uuid,
      id: data.id,
      pid,
      deptName: data.deptName,
      isPrivate: data.isPrivate || 0,
    })
  }
  return result
}

/**
 * 伪数组对象转树结构
 * @param {*} obj
 * @return {*}
 */
export const objectConvertTree = (obj) => {
  const pid = 111111
  const flatArr = formatObjectToFlatArrayWithUUID(obj, [], pid)
  console.log('🚀 ~ file: utils.ts:135 ~ flatArr', flatArr)
  const tree = arrayToTreeByUUID(flatArr, pid)
  console.log('🚀 ~ file: utils.ts:137 ~ tree', tree)
  return tree
}

// 对象数组去重
export function objArrUnique(arr = [], uniId = 'id') {
  const res = new Map()
  return arr.filter((item) => !res.has(item[uniId]) && res.set(item[uniId], 1))
}

/**
 * 获取tree节点数据
 * @param {*} tree
 * @param {*} searchText 搜索内容
 * @param {*} field 搜索的字段
 * @return {*}
 */
export function findTreeNode(tree, searchText, field, node = null) {
  tree.forEach((item) => {
    if (item[field] === searchText) {
      node = item
    }
    if (item.children && item.children.length) {
      const findChildren = findTreeNode(item.children, searchText, field, node)
      if (findChildren) {
        node = findChildren
      }
    }
  })
  return node
}

/**
 * 获取tree叶子节点的路径
 *
 * @param {*} tree
 * @param {*} value
 * @param {*} fields
 * @return {*}
 */
export const getTreeNodePath = (tree, value, fields) => {
  if (!Array.isArray(tree) || tree.length === 0) {
    return []
  }
  const path = []
  const treeFindPath = (tree, value, path) => {
    for (const item of tree) {
      path.push(item[fields])
      if (item[fields] === value) {
        return path
      }
      if (item.children) {
        const findChildren = treeFindPath(item.children, value, path)
        if (findChildren.length) {
          return findChildren
        }
      }
      path.pop()
    }
    return []
  }
  return treeFindPath(tree, value, path)
}

/**
 * 将区域树Tree转换成数组
 * @param {*} tree
 * @return {*}
 */
export const areaTreeToArray = (treeData) => {
  const tree = deepClone(treeData)
  const stack = tree
  const result = []
  while (stack.length !== 0) {
    const pop = stack.pop()
    result.push({
      villageCode: pop.code,
      villageName: pop.name,
      regionCode: pop.level === 1 ? pop.code : pop.regionCode,
      regionName: pop.level === 1 ? pop.name : pop.regionName,
      areaCode: pop.level === 2 ? pop.code : pop.areaCode,
      areaName: pop.level === 2 ? pop.name : pop.areaName,
      level: pop.level,
      address: pop.address,
      flagOpenTung: pop.flagOpenTung,
      coordX: pop.coordX,
      coordY: pop.coordY,
      flagNearMetroB: pop.flagNearMetroB,
    })
    const children = pop.children
    if (children) {
      for (let i = children.length - 1; i >= 0; i--) {
        stack.push(children[i])
      }
    }
  }
  return result
}

/**
 * 将部门Tree转换成数组
 * @param {*} tree
 * @return {*}
 */
export const peopleTreeToArray = (tree) => {
  const stack = tree,
    result = []
  while (stack.length !== 0) {
    const pop = stack.pop()
    result.push({
      ...pop,
      id: pop.id,
      deptAllName: pop.deptAllName,
      deptName: pop.deptName,
      deptOrd: pop.deptOrd,
      flagDept: pop.flagDept,
      pid: pop.parentId,
      userName: pop.flagDept === 1 ? null : pop.deptName,
      idCard: pop.flagDept === 1 ? null : pop.idCard,
    })
    const children = pop.children
    if (children) {
      for (let i = children.length - 1; i >= 0; i--) {
        stack.push(children[i])
      }
    }
  }
  return result
}

/**
 * 将人员Tree转换成数组
 * @param {*} tree
 * @return {*}
 */
export const treeToArray = (tree) => {
  const stack = tree,
    result = []
  while (stack.length !== 0) {
    const pop = stack.pop()
    result.push({
      id: pop.id,
      deptAllName: pop.deptAllName,
      deptName: pop.deptName,
      deptOrd: pop.deptOrd,
      flagDept: pop.flagDept,
      pid: pop.parentId,
    })
    const children = pop.children
    if (children) {
      for (let i = children.length - 1; i >= 0; i--) {
        stack.push(children[i])
      }
    }
  }
  return result
}

// 日期筛选组件日期格式
export const shortcuts = [
  {
    text: '近一周',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
      return [start, end]
    },
  },
  {
    text: '近一月',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
      return [start, end]
    },
  },
  {
    text: '近三个月',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
      return [start, end]
    },
  },
]

// 下载图片
export const downloadImage = (url, fileName) => {
  // 下载图片地址和图片名
  var image = new Image()
  // 解决跨域 Canvas 污染问题
  image.setAttribute('crossOrigin', 'anonymous')
  image.onload = function () {
    var canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    var context = canvas.getContext('2d')
    context.drawImage(image, 0, 0, image.width, image.height)
    var url = canvas.toDataURL('image/png') // 得到图片的base64编码数据

    var a = document.createElement('a') // 生成一个a元素
    var event = new MouseEvent('click') // 创建一个单击事件
    a.download = fileName + '_' + new Date().toLocaleString() || 'photo' // 设置图片名称
    a.href = url // 将生成的URL设置为a.href属性
    a.dispatchEvent(event) // 触发a的单击事件
  }
  image.src = url
}

export const downloadExcel = (fetchFn, fileName, data = null) => {
  if (!api[`${fetchFn}`]) {
    console.error(
      `%c 请在export.ts中定义导出函数:`,
      `background: #222; color: #bada55`,
    )
    return
  }
  api[`${fetchFn}`](data).then((res) => {
    const blob = new Blob([res])
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = fileName + '.xls'
    link.href = url
    link.click()
  })
}

// 手机号格式化成158****2931
export const formatTelStar = (tel: string) => {
  if (!tel || tel.length !== 11) return tel
  return `${tel.slice(0, 3)}****${tel.slice(7, 11)}`
}

/**
 * 获取元素距离body的偏移量
 * @param element 需要一个dom对象
 */
export function offset(element) {
  let l = null
  let t = null
  // l和t上累加
  l += element.offsetLeft // 先把element本身的偏移累加
  t += element.offsetTop
  let parent = element.offsetParent // 这个变量的值有可能是body也有可能是element的已经定位的祖先元素
  while (parent) {
    // parent: 1 : outer, 2 : outer.offsetParent
    if (/*不是ie8*/ !window.navigator.userAgent.includes('MSIE 8')) {
    }
    if (!/MSIE 8/.test(window.navigator.userAgent)) {
      l += parent.clientLeft
      t += parent.clientTop
    }
    l += parent.offsetLeft
    t += parent.offsetTop
    parent = parent.offsetParent // 这行代码就是保证能一直获取到body的。=> 迭代parent这个循环条件
  }
  return { left: l, top: t }
}
