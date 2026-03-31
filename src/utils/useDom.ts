/*
 * @Description: dom相关计算
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-05 11:16:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-21 17:10:29
 */

/**
 * 获取元素顶部到页面底部距离
 * @param el 元素
 * @param space 元素底部距离页面底部的距离
 * @returns
 */
export function getElHeight(el: HTMLElement, space = 0) {
  const otherNum = space || 0
  const res = getClientHeight() - getOffsetTop(el) - otherNum
  return res < 300 ? 300 : res
}

// 获取浏览器可视区域高度
function getClientHeight() {
  return document.documentElement.clientHeight
}
// 获取元素距离页面顶部距离
function getOffsetTop(that) {
  return that.getBoundingClientRect().top
}
// 获取元素样式
function getStyle(dom, attr) {
  if (!dom) {
    return 0
  }
  const res = dom.currentStyle ? dom.currentStyle[attr] : getComputedStyle(dom, false)[attr]
  return Number.parseInt(res)
}
// 当前页导出
export const handleDownLoadExcel = (tableID, fileName, addRow, col) => {
  const base64 = (content) => window.btoa(unescape(encodeURIComponent(content)))

  // fixed header for download repeat
  const parentFixed = document.querySelector(`#${tableID} .el-table__fixed`)
  const headerFixed = document.querySelector(`#${tableID} .el-table__fixed .el-table__fixed-header-wrapper`)
  const tbodyFixed = document.querySelector(`#${tableID} .el-table__fixed .el-table__fixed-body-wrapper`)
  if (parentFixed && headerFixed && tbodyFixed) {
    parentFixed.removeChild(headerFixed)
    parentFixed.removeChild(tbodyFixed)
  }

  // fixed-right header for download repeat
  const parentFixedRight = document.querySelector(`#${tableID} .el-table__fixed-right`)
  const headerRightFixed = document.querySelector(`#${tableID} .el-table__fixed-right .el-table__fixed-header-wrapper`)
  const tbodyRightFixed = document.querySelector(`#${tableID} .el-table__fixed-right .el-table__fixed-body-wrapper`)
  if (parentFixedRight && headerRightFixed && tbodyRightFixed) {
    parentFixedRight.removeChild(headerRightFixed)
    parentFixedRight.removeChild(tbodyRightFixed)
  }
  const excelContent = document.querySelector(`#${tableID}`).innerHTML

  let excelFile =
    "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:x='urn:schemas-microsoft-com:office:excel' xmlns='http://www.w3.org/TR/REC-html40'>"
  excelFile +=
    '<head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>sheet</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head>'
  excelFile += `<body><style>.main{background-color: #dadada;}table{border-collapse:collapse;margin:0 auto;text-align:center;}table td,table th{border:1px solid #cad9ea;color:#666;height:30px}table thead th{background-color:#F1F1F1;}table tr{background:#fff} td{mso-number-format:'';}</style><table><tr><th style="color:#333;font-size:30px;height:auto;text-align: center;" colspan=${col}>${addRow}</th></tr>`
  excelFile += excelContent
  excelFile += '</table></body>'
  excelFile += '</html>'

  if (parentFixed && headerFixed && headerFixed) {
    parentFixed.appendChild(headerFixed)
    parentFixed.appendChild(tbodyFixed)
  }

  if (parentFixedRight && headerRightFixed && tbodyRightFixed) {
    parentFixedRight.appendChild(headerRightFixed)
    parentFixedRight.appendChild(tbodyRightFixed)
  }

  const link = `data:application/msword;base64,${base64(excelFile)}`
  const a = document.createElement('a')
  a.download = `${fileName}_${new Date().toLocaleString()}` + `.xls` // 文件 = 姓名 + 当前时间
  a.href = link
  a.click()
}
