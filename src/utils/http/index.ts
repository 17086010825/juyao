import Axios, {
  AxiosInstance,
  AxiosRequestConfig,
  CustomParamsSerializer,
} from 'axios'
import {
  PureHttpError,
  RequestMethods,
  PureHttpResponse,
  PureHttpRequestConfig,
} from './types.d'
import { router } from '@/router'
import { ElNotification } from 'element-plus'
const { VITE_FETCH_URL } = import.meta.env
import { stringify } from 'qs'
import NProgress from '../progress'
import { getToken, formatToken, getHttpPrefixUrl } from '@/utils/auth'
import { useUserStoreHook } from '@/store/modules/user'
import { usePermissionStoreHook } from '@/store/modules/permission'

const loading = reactive([] as symbol[])
export const isLoading = computed(() => {
  return loading.length > 0
})

// 相关配置请参考：www.axios-js.com/zh-cn/docs/#axios-request-config-1
const defaultConfig: AxiosRequestConfig = {
  // 请求超时时间
  timeout: 10000,
  headers: {
    Accept: 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    deviceType: 'pc',
    serviceType: 3,
  },
  // 数组格式参数序列化（https://github.com/axios/axios/issues/5142）
  paramsSerializer: {
    serialize: stringify as unknown as CustomParamsSerializer,
  },
}

class PureHttp {
  constructor() {
    this.httpInterceptorsRequest()
    this.httpInterceptorsResponse()
  }

  /** token过期后，暂存待执行的请求 */
  private static requests = []

  /** 防止重复刷新token */
  private static isRefreshing = false

  /** 初始化配置对象 */
  private static initConfig: PureHttpRequestConfig = {}

  /** 保存当前Axios实例对象 */
  private static axiosInstance: AxiosInstance = Axios.create(defaultConfig)

  /** 重连原始请求 */
  private static retryOriginalRequest(config: PureHttpRequestConfig) {
    return new Promise((resolve) => {
      PureHttp.requests.push((token: string) => {
        config.headers['Authorization'] = formatToken(token)
        resolve(config)
      })
    })
  }

  /** 请求拦截 */
  private httpInterceptorsRequest(): void {
    PureHttp.axiosInstance.interceptors.request.use(
      async (config: PureHttpRequestConfig) => {
        // 开启进度条动画
        NProgress.start()

        // 优先判断post/get等方法是否传入回掉，否则执行初始化设置等回掉
        if (typeof config.beforeRequestCallback === 'function') {
          config.beforeRequestCallback(config)
          return config
        }
        if (PureHttp.initConfig.beforeRequestCallback) {
          PureHttp.initConfig.beforeRequestCallback(config)
          return config
        }

        // config.baseURL = "http://192.168.0.4:8000";
        // console.log('VITE_FETCH_URL:::', VITE_FETCH_URL)

        // 除(登录、退出登录、修改密码、刷新token)接口外，其余接口前缀都是根据后端动态返回的
        if (config.url.includes('/estateAuth/')) {
          config.baseURL = VITE_FETCH_URL
        } else {
          const baseUrl = getHttpPrefixUrl()
          if (baseUrl) config.baseURL = baseUrl
        }
        // TODO:这块

        const token = getToken()
        if (token) {
          config.headers['Authorization'] = `Bearer ${token}`
          return config
        } else {
          return config
        }

        /** 请求白名单，放置一些不需要token的接口（通过设置请求白名单，防止token过期后再请求造成的死循环问题） */
        // const whiteList = ["/refreshToken", "/login"];
        // return whiteList.some(v => config.url.indexOf(v) > -1)
        //   ? config
        //   : new Promise(resolve => {
        //       const data = getToken();
        //       if (data) {
        //         const now = new Date().getTime();
        //         const expired = parseInt(data.expires) - now <= 0;
        //         if (expired) {
        //           if (!PureHttp.isRefreshing) {
        //             PureHttp.isRefreshing = true;
        //             // token过期刷新
        //             useUserStoreHook()
        //               .handRefreshToken({ refreshToken: data.refreshToken })
        //               .then(res => {
        //                 const token = res.data.accessToken;
        //                 config.headers["Authorization"] = formatToken(token);
        //                 PureHttp.requests.forEach(cb => cb(token));
        //                 PureHttp.requests = [];
        //               })
        //               .finally(() => {
        //                 PureHttp.isRefreshing = false;
        //               });
        //           }
        //           resolve(PureHttp.retryOriginalRequest(config));
        //         } else {
        //           config.headers["Authorization"] = formatToken(
        //             data.accessToken
        //           );
        //           resolve(config);
        //         }
        //       } else {
        //         resolve(config);
        //       }
        //     });
      },
      (error) => {
        console.log(
          `%c httpInterceptorsRequest error:`,
          `background: #222; color: #bada55`,
          error,
        )
        return Promise.reject(error)
      },
    )
  }

  /** 响应拦截 */
  private httpInterceptorsResponse(): void {
    const instance = PureHttp.axiosInstance
    instance.interceptors.response.use(
      (response: PureHttpResponse) => {
        const $config = response.config
        const resData = response.data || {}

        // token失效, 请重新登录
        if (Number(resData.code) === 503) {
          sessionStorage.clear()
          ElNotification({
            title: 'Error',
            message: resData.message,
            type: 'error',
          })
          router.push('/login')
          return Promise.reject(resData.message)
        }

        // token过期, 刷新token
        if (Number(resData.code) === 503001) {
          // 关闭进度条动画
          NProgress.done()

          const token = getToken()
          if (token) {
            useUserStoreHook().handRefreshToken()
          }
          return Promise.reject(resData.message)
        }

        // 异常处理
        if (
          ![200].includes(Number(resData.code)) &&
          !['arraybuffer', 'blob'].includes(response.config.responseType)
        ) {
          // 关闭进度条动画
          NProgress.done()
          ElNotification({
            title: 'Error',
            message: resData.message,
            type: 'error',
          })
          return Promise.reject(resData.message)
        }

        // 关闭进度条动画
        NProgress.done()

        // 优先判断post/get等方法是否传入回掉，否则执行初始化设置等回掉
        if (typeof $config.beforeResponseCallback === 'function') {
          $config.beforeResponseCallback(response)
          return response.data
        }
        if (PureHttp.initConfig.beforeResponseCallback) {
          PureHttp.initConfig.beforeResponseCallback(response)
          return response.data
        }

        return response.data
      },
      (error: PureHttpError) => {
        const $error = error
        $error.isCancelRequest = Axios.isCancel($error)
        // 关闭进度条动画
        NProgress.done()
        // 所有的响应异常 区分来源为取消请求/非取消请求
        return Promise.reject($error)
      },
    )
  }

  /** 通用请求工具函数 */
  public request<T>(
    method: RequestMethods,
    url: string,
    param?: AxiosRequestConfig,
    axiosConfig?: PureHttpRequestConfig,
  ): Promise<T> {
    loading.push(Symbol())
    const config = {
      method,
      url,
      ...param,
      ...axiosConfig,
    } as PureHttpRequestConfig

    // 单独处理自定义请求/响应回掉
    return new Promise((resolve, reject) => {
      PureHttp.axiosInstance
        .request(config)
        .then((response: undefined) => {
          resolve(response)
        })
        .catch((error) => {
          reject(error)
        })
        .finally(() => {
          loading.pop()
        })
    })
  }

  /** 单独抽离的post工具函数 */
  public post<T, P>(
    url: string,
    params?: AxiosRequestConfig<T>,
    config?: PureHttpRequestConfig,
  ): Promise<P> {
    return this.request<P>('post', url, params, config)
  }

  /** 单独抽离的get工具函数 */
  public get<T, P>(
    url: string,
    params?: AxiosRequestConfig<T>,
    config?: PureHttpRequestConfig,
  ): Promise<P> {
    return this.request<P>('get', url, params, config)
  }

  /** 单独抽离的put工具函数 */
  public put<T, P = any>(
    url: string,
    params?: T,
    config?: PureHttpRequestConfig,
  ): Promise<P> {
    return this.request<P>('put', url, params, config)
  }

  /** 单独抽离的delete工具函数 */
  public delete<T, P = any>(
    url: string,
    params?: T,
    config?: PureHttpRequestConfig,
  ): Promise<P> {
    return this.request<P>('delete', url, params, config)
  }
}

export const http = new PureHttp()
