/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-25 10:59:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-25 16:32:35
 */
import { cdn } from './cdn'
import vue from '@vitejs/plugin-vue'
import { viteBuildInfo } from './info'
import svgLoader from 'vite-svg-loader'
import vueJsx from '@vitejs/plugin-vue-jsx'
// 生产环境该插件必须删除
// import { viteMockServe } from "vite-plugin-mock";
import { configCompressPlugin } from './compress'
// import ElementPlus from "unplugin-element-plus/vite";
import { visualizer } from 'rollup-plugin-visualizer'
import removeConsole from 'vite-plugin-remove-console'
import themePreprocessorPlugin from '@pureadmin/theme'
import DefineOptions from 'unplugin-vue-define-options/vite'
import { genScssMultipleScopeVars } from '../src/layout/theme'
import AutoImport from 'unplugin-auto-import/vite'

export function getPluginsList(command: string, VITE_CDN: boolean, VITE_COMPRESSION: ViteCompression) {
  const prodMock = true
  const lifecycle = process.env.npm_lifecycle_event
  return [
    vue(),
    // jsx、tsx语法支持
    vueJsx(),
    VITE_CDN ? cdn : null,
    configCompressPlugin(VITE_COMPRESSION),
    DefineOptions(),
    // 线上环境删除console
    removeConsole({ external: ['src/assets/iconfont/iconfont.js'] }),
    viteBuildInfo(),
    // 自定义主题
    themePreprocessorPlugin({
      scss: {
        multipleScopeVars: genScssMultipleScopeVars(),
        extract: true,
      },
    }),
    // svg组件化支持
    svgLoader(),
    // ElementPlus({}),
    // FIXME: mock支持(仅适用于开发环境，生产环境需要删除)
    // viteMockServe({
    //   mockPath: "mock",
    //   localEnabled: command === "serve",
    //   prodEnabled: command !== "serve" && prodMock,
    //   injectCode: `
    //       import { setupProdMockServer } from './mockProdServer';
    //       setupProdMockServer();
    //     `,
    //   logger: false
    // }),
    // 打包分析
    lifecycle === 'report' ? visualizer({ open: true, brotliSize: true, filename: 'report.html' }) : null,
    AutoImport({
      //注册
      imports: ['vue'],
      dts: 'src/auto-import.d.ts',
    }),
  ]
}
