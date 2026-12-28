import type { GknowTalkApi } from '../types/gknow-talk'
import type { HttpClient, RequestOptions } from '../request/client'

export const GknowTalkApiPaths = {
  getList: '/api/so/gknow/talk/list', getDetail: '/api/so/gknow/talk/detail',
  create: '/api/so/gknow/talk/create', update: '/api/so/gknow/talk/update',
} as const
export const createGknowTalkApi = (http: HttpClient) => ({
  getList: (data: GknowTalkApi.GetListReq, opts?: RequestOptions) => http.post<GknowTalkApi.GetListResp>(GknowTalkApiPaths.getList, data, opts),
  getDetail: (params: GknowTalkApi.GetDetailReq, opts?: RequestOptions) => http.get<GknowTalkApi.GetDetailResp>(GknowTalkApiPaths.getDetail, params, opts),
  create: (data: GknowTalkApi.CreateReq, opts?: RequestOptions) => http.post<GknowTalkApi.WriteResp>(GknowTalkApiPaths.create, data, opts),
  update: (data: GknowTalkApi.UpdateReq, opts?: RequestOptions) => http.post<GknowTalkApi.WriteResp>(GknowTalkApiPaths.update, data, opts),
})
