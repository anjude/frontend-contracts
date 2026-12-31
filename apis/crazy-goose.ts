import type { CrazyGooseApi } from '../types/crazy-goose'
import type { HttpClient, RequestOptions } from '../request/client'

export const CrazyGooseApiPaths = {
  getPlayerDetail: '/api/so/crazy_goose/player/detail',
  updatePlayerProgress: '/api/so/crazy_goose/player/progress/update',
  runAction: '/api/so/crazy_goose/run/action',
  listRank: '/api/so/crazy_goose/rank/list',
} as const

export const createCrazyGooseApi = (http: HttpClient) => ({
  getPlayerDetail: (params?: never, opts?: RequestOptions) =>
    http.get<CrazyGooseApi.MeResp>(CrazyGooseApiPaths.getPlayerDetail, params, opts),
  updatePlayerProgress: (data: CrazyGooseApi.ProgressReq, opts?: RequestOptions) =>
    http.post<CrazyGooseApi.ProgressResp>(CrazyGooseApiPaths.updatePlayerProgress, data, opts),
  runAction: (data: CrazyGooseApi.RunsReq, opts?: RequestOptions) =>
    http.post<CrazyGooseApi.RunsResp>(CrazyGooseApiPaths.runAction, data, opts),
  listRank: (params: CrazyGooseApi.ListRankReq, opts?: RequestOptions) =>
    http.get<CrazyGooseApi.RankResp>(CrazyGooseApiPaths.listRank, params, opts),
})
