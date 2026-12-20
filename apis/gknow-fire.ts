import type { GknowFireApi } from '../types/gknow-fire'
import type { HttpClient, RequestOptions } from '../request/client'

export const GknowFireApiPaths = {
  promptList: '/api/so/gknow/fire/prompt/list',
  promptPrepare: '/api/so/gknow/fire/prompt/prepare',
  easyCurrent: '/api/so/gknow/fire/easy/current',
  easySave: '/api/so/gknow/fire/easy/save',
} as const

export const createGknowFireApi = (http: HttpClient) => ({
  promptList: (opts?: RequestOptions) => http.post<GknowFireApi.ListResp>(GknowFireApiPaths.promptList, {}, opts),
  promptPrepare: (data: GknowFireApi.PrepareReq, opts?: RequestOptions) => http.post<GknowFireApi.PrepareResp>(GknowFireApiPaths.promptPrepare, data, opts),
  easyCurrent: (opts?: RequestOptions) => http.post<GknowFireApi.EasyCurrentResp>(GknowFireApiPaths.easyCurrent, {}, opts),
  easySave: (data: GknowFireApi.EasySaveReq, opts?: RequestOptions) => http.post<GknowFireApi.EasySaveResp>(GknowFireApiPaths.easySave, data, opts),
})
