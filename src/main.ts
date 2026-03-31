import App from './App.vue'
import router from './router'
import { setupStore } from '@/store'
import ElementPlus from 'element-plus'
import { useTable } from '../src/plugins/vxe-table'
import { getServerConfig } from './config'
import { createApp, Directive } from 'vue'
import { MotionPlugin } from '@vueuse/motion'
// import { useEcharts } from "@/plugins/echarts";
import { injectResponsiveStorage } from '@/utils/responsive'

// 打印dom
import print from 'vue3-print-nb'
import hzLibrary from '@hz_org/hz-library'
import PdfView from '@/components/RePdf/PdfView.vue'
import FileUpload from '@/components/ReUpload/FileUpload.vue'
import ImageUpload from '@/components/ReUpload/ImageUpload.vue'
import ImageViewer from '@/components/ReUpload/ImageViewer.vue'
import ReCascader from '@/components/ReCascader/index.vue'
import ReTransfer from '@/components/ReTransfer/index.vue'
import mitt from 'mitt'
import QueryBox from '@/components/QueryBox/index.vue'
import QueryItem from '@/components/QueryBox/QueryItem.vue'
import InputBox from '@/components/InputBox'
import TableBox from '@/components/TableBox/index.vue'
import TitleBar from '@/components/TitleBar/index.vue'
import CheckDotStatus from '@/components/CheckDotStatus/CheckDotStatus.vue'
// TODO:@wdy 这个组件重新命名
import Bill2 from '@/views/material/components/common/Bill2.vue'
import StatusBar from '@/views/material/components/common/StatusBar.vue'
import AreaSearch from '@/components/linkage/AreaSearch.vue'
import AreaSearchWithAuth from '@/components/linkage/AreaSearchWithAuth.vue'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import TextItem from '@/components/TextItem/TextItem.vue'
import InvalidSearch from '@/components/linkage/InvalidSearch.vue'
import TaoBaoSearch from '@/components/linkage/TaoBaoSearch.vue'
import IntervalSearch from '@/components/IntervalSearch/index.vue'
import PopoverPanel from '@/components/RePopover/PopoverPanel.vue'

// 引入svg
import svgIcon from '@/components/SvgIcon/index.vue'
import 'virtual:svg-icons-register'

// import Table from "@pureadmin/table";
// import PureDescriptions from "@pureadmin/descriptions";

import 'ant-design-vue/dist/antd.css'

// // 全局注册`@iconify/vue`图标库
// import { FontIcon, IconifyIconOffline, IconifyIconOnline } from './components/ReIcon'
import 'animate.css'

// 引入重置样式
import './style/reset.scss'
// 导入公共样式
import './style/index.scss'
import './style/print.scss'
// 一定要在main.ts中导入tailwind.css，防止vite每次hmr都会请求src/style/index.scss整体css文件导致热更新慢的问题
import './style/tailwind.css'
import 'element-plus/dist/index.css'
// 导入字体图标
import './assets/iconfont/iconfont.js'
import './assets/iconfont/iconfont.css'
// 导入jy flex布局简写
import './style/jy-flex.scss'
import '@hz_org/hz-library/es/index.min.css'

const app = createApp(App)

// 自定义指令
import * as directives from '@/directives'
import { PERM } from '@/directives/permission/Perm'
Object.keys(directives).forEach((key) => {
  app.directive(key, (directives as { [key: string]: Directive })[key])
})

// 全局注册`@iconify/vue`图标库
import {
  IconifyIconOffline,
  IconifyIconOnline,
  FontIcon,
} from './components/ReIcon'
app.component('IconifyIconOffline', IconifyIconOffline)
app.component('IconifyIconOnline', IconifyIconOnline)
app.component('FontIcon', FontIcon)
app.component('FileUpload', FileUpload)
app.component('ImageUpload', ImageUpload)
app.component('ImageViewer', ImageViewer)
app.component('PdfView', PdfView)
app.component('IconifyIconOffline', IconifyIconOffline)
app.component('IconifyIconOnline', IconifyIconOnline)
app.component('ReCascader', ReCascader)
app.component('ReTransfer', ReTransfer)
app.component('QueryBox', QueryBox)
app.component('QueryItem', QueryItem)
app.component('InputBox', InputBox)
app.component('TableBox', TableBox)
app.component('FontIcon', FontIcon)
app.component('StatusBar', StatusBar)
app.component('Bill2', Bill2)
app.component('AreaSearch', AreaSearch)
app.component('AreaSearchWithAuth', AreaSearchWithAuth)
app.component('TitleBar', TitleBar)
app.component('CheckDotStatus', CheckDotStatus)
app.component('PeopleSearch', PeopleSearch)
app.component('DeptSearch', DeptSearch)
app.component('InvalidSearch', InvalidSearch)
app.component('TaoBaoSearch', TaoBaoSearch)
app.component('TextItem', TextItem)
app.component('IntervalSearch', IntervalSearch)
app.component('SvgIcon', svgIcon)
app.component('PopoverPanel', PopoverPanel)
app.provide('PERM', PERM)

app.use(hzLibrary)
app.use(print)
app.config.globalProperties.$bus = mitt()

// 全局注册按钮级别权限组件
import { Auth } from '@/components/ReAuth'
app.component('Auth', Auth)

getServerConfig(app).then(async (config) => {
  app.use(router)
  await router.isReady()
  injectResponsiveStorage(app, config)
  setupStore(app)
  app.use(MotionPlugin).use(ElementPlus).use(useTable)
  // .use(useEcharts);
  // .use(Table);
  // .use(PureDescriptions);
  app.mount('#app')
})
