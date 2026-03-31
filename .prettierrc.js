/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-25 10:59:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-17 17:50:31
 */
module.exports = {
  // 行尾不需要有分号
  "semi": false,
  // 使用单引号
  "singleQuote": true,
   // 不使用缩进符，而使用空格
  "useTabs": false,
   // 尾随逗号
  "trailingComma": 'all',
  // 大括号内的首尾需要空格
  "bracketSpacing": true,
  "endOfLine": "auto",
  "overrides": [
    {
      "files": ".prettierrc",
      "options": {
        "parser": "json"
      }
    }
  ]
};
