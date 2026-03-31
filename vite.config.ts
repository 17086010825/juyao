import path, { resolve } from 'path'
import dayjs from 'dayjs'
import pkg from './package.json'
import { warpperEnv } from './build'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { getPluginsList } from './build/plugins'
import { include, exclude } from './build/optimize'
import { UserConfigExport, ConfigEnv, loadEnv } from 'vite'

/** 当前执行node命令时文件夹的地址（工作目录） */
const root: string = process.cwd()

/** 路径查找 */
const pathResolve = (dir: string): string => {
  return resolve(__dirname, '.', dir)
}

/** 设置别名 */
const alias: Record<string, string> = {
  '@': pathResolve('src'),
  '@build': pathResolve('build'),
}

const { dependencies, devDependencies, name, version } = pkg
const __APP_INFO__ = {
  pkg: { dependencies, devDependencies, name, version },
  lastBuildTime: dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss'),
}

export default ({ command, mode }: ConfigEnv): UserConfigExport => {
  const { VITE_CDN, VITE_PORT, VITE_COMPRESSION, VITE_PUBLIC_PATH } = warpperEnv(loadEnv(mode, root))
  return {
    base: VITE_PUBLIC_PATH,
    root,
    resolve: {
      alias,
    },
    // FIXME:版本1
    // css: {
    //   // https://github.com/vitejs/vite/issues/5833
    //   postcss: {
    //     plugins: [
    //       {
    //         postcssPlugin: "internal:charset-removal",
    //         AtRule: {
    //           charset: atRule => {
    //             if (atRule.name === "charset") {
    //               atRule.remove();
    //             }
    //           }
    //         }
    //       }
    //     ]
    //   }
    // },
    // 服务端渲染
    server: {
      // 是否开启 https
      https: false,
      // 端口号
      port: VITE_PORT,
      host: true,
      // 本地跨域代理 https://cn.vitejs.dev/config/server-options.html#server-proxy
      proxy: {
        // FIXME:版本1
        // VITE_PROXY_DOMAIN_REAL.length > 0
        //   ? {
        //       [VITE_PROXY_DOMAIN]: {
        //         target: VITE_PROXY_DOMAIN_REAL,
        //         // ws: true,
        //         changeOrigin: true,
        //         rewrite: (path: string) => regExps(path, VITE_PROXY_DOMAIN),
        //       },
        //     }
        //   : null,

        // 本地开发配置跨域代理
        '^/api/.*': {
          // 这里填写后端地址
          target: 'http://192.168.0.4:8000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    plugins: [
      getPluginsList(command, VITE_CDN, VITE_COMPRESSION),
      createSvgIconsPlugin({
        // 指定需要缓存的图标文件夹
        iconDirs: [path.resolve(process.cwd(), 'src/assets/svg')],
        // 指定symbolId格式
        symbolId: 'icon-[dir]-[name]',
      })
    ],
    optimizeDeps: {
      include,
      exclude,
    },
    build: {
      sourcemap: false,
      // 消除打包大小超过500kb警告
      chunkSizeWarningLimit: 4000,
      rollupOptions: {
        input: {
          index: pathResolve('index.html'),
        },
        // 静态资源分类打包
        output: {
          chunkFileNames: 'static/js/[name]-[hash].js',
          entryFileNames: 'static/js/[name]-[hash].js',
          assetFileNames: 'static/[ext]/[name]-[hash].[ext]',
        },
      },
    },
    define: {
      __INTLIFY_PROD_DEVTOOLS__: false,
      __APP_INFO__: JSON.stringify(__APP_INFO__),
    },
  }
}
