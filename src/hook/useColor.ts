/*
 * @Description: 获取颜色class
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-09 09:04:58
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 15:51:08
 */
// 客源标签  1: '连环单',2: '合作',3: '发起合作',4: '即将逾期', 5: '带看',
const customerDemandLabel = [
  {
    code: 1,
    name: '连环单',
    class: 'jy-bg-blue',
  },
  {
    code: 2,
    name: '合作',
    class: 'jy-bg-green',
  },
  {
    code: 3,
    name: '发起合作',
    class: 'jy-bg-green',
  },
  {
    code: 4,
    name: '即将逾期',
    class: 'jy-bg-orange',
  },
  {
    code: 5,
    name: '带看',
    class: 'jy-bg-blue',
  },
]
const useColor = () => {
  let className = ''
  let name = ''
  const getName = (key, value) => {
    switch (key) {
      // 客源标签
      case 'customerDemandLabel':
        {
          const find = customerDemandLabel.find((v) => v.code === value)
          name = find.name
        }
        break
    }
    return name
  }

  const getColor = (key, value) => {
    switch (key) {
      // 客源标签
      case 'customerDemandLabel':
        {
          const find = customerDemandLabel.find((v) => v.code === value)
          className = find.class
        }
        break
    }
    return className
  }

  return {
    getColor,
    getName,
  }
}

export default useColor
