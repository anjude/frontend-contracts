import type { GameApi } from '../types/game'
import type { HttpClient, RequestOptions } from '../request/client'

export const GameApiPaths = {
  me: '/api/so/game/me',
  meUpdate: '/api/so/game/me/update',
  progress: '/api/so/game/progress',
  runs: '/api/so/game/runs',
  rank: '/api/so/game/rank',
} as const

export const createGameApi = (http: HttpClient) => ({
  me: (params?: never, opts?: RequestOptions) =>
    http.get<GameApi.MeResp>(GameApiPaths.me, params, opts),
  meUpdate: (data: GameApi.ProfileReq, opts?: RequestOptions) =>
    http.post<GameApi.MeUpdateResp>(GameApiPaths.meUpdate, data, opts),
  progress: (data: GameApi.ProgressReq, opts?: RequestOptions) =>
    http.post<GameApi.ProgressResp>(GameApiPaths.progress, data, opts),
  runs: (data: GameApi.RunsReq, opts?: RequestOptions) =>
    http.post<GameApi.RunsResp>(GameApiPaths.runs, data, opts),
  rank: (params: GameApi.RankReq, opts?: RequestOptions) =>
    http.get<GameApi.RankResp>(GameApiPaths.rank, params, opts),
})
