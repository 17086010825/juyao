/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-25 10:59:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-27 13:48:14
 */
// export default {
//   path: "/",
//   name: "Home",
//   component: Layout,
//   redirect: "/welcome",
//   meta: {
//     icon: "homeFilled",
//     title: "首页",
//     rank: 0
//   },
//   children: [
//     {
//       path: "/welcome",
//       name: "Welcome",
//       component: () => import("@/views/welcome/index.vue"),
//       meta: {
//         title: "首页"
//       }
//     }
//   ]
// } as RouteConfigsTable;

export default {
  path: '/tabs',
  meta: {
    icon: 'IF-pure-iconfont-tabs',
    title: '标签页操作',
    rank: 13,
    showLink: false,
  },
  children: [
    {
      path: '/tabs/index',
      name: 'Tabs',
      meta: {
        title: '标签页操作',
        roles: ['admin', 'common'],
      },
      component: () => import('@/views/tabs/index.vue'),
    },
    // query 传参模式
    {
      path: '/tabs/query-detail',
      name: 'TabQueryDetail',
      meta: {
        // 不在menu菜单中显示
        showLink: false,
        title: 'query 传参模式',
        roles: ['admin', 'common'],
      },
      component: () => import('@/views/tabs/query-detail.vue'),
    },
    // params 传参模式
    {
      path: '/tabs/params-detail/:id',
      // component: "params-detail",
      name: 'TabParamsDetail',
      meta: {
        // 不在menu菜单中显示
        showLink: false,
        title: 'params 传参模式',
        roles: ['admin', 'common'],
      },
      component: () => import('@/views/tabs/params-detail.vue'),
    },
  ],
} as RouteConfigsTable
