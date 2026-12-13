import type { GknowDailyQuestionApi } from '../types/gknow-daily-question'
import type { HttpClient, RequestOptions } from '../request/client'

export const GknowDailyQuestionApiPaths = {
  getList: '/api/so/gknow/daily_question/list',
  getDetail: '/api/so/gknow/daily_question/detail',
  create: '/api/so/gknow/daily_question/create',
  update: '/api/so/gknow/daily_question/update',
  vote: '/api/so/gknow/daily_question/vote',
  getRecords: '/api/so/gknow/daily_question/record/list',
} as const

export const createGknowDailyQuestionApi = (http: HttpClient) => ({
  getList: (data: GknowDailyQuestionApi.GetListReq, opts?: RequestOptions) =>
    http.post<GknowDailyQuestionApi.GetListResp>(GknowDailyQuestionApiPaths.getList, data, opts),
  getDetail: (params: GknowDailyQuestionApi.GetDetailReq, opts?: RequestOptions) =>
    http.get<GknowDailyQuestionApi.GetDetailResp>(GknowDailyQuestionApiPaths.getDetail, params, opts),
  create: (data: GknowDailyQuestionApi.CreateReq, opts?: RequestOptions) =>
    http.post<GknowDailyQuestionApi.CreateResp>(GknowDailyQuestionApiPaths.create, data, opts),
  update: (data: GknowDailyQuestionApi.UpdateReq, opts?: RequestOptions) =>
    http.post<GknowDailyQuestionApi.UpdateResp>(GknowDailyQuestionApiPaths.update, data, opts),
  vote: (data: GknowDailyQuestionApi.VoteReq, opts?: RequestOptions) =>
    http.post<GknowDailyQuestionApi.VoteResp>(GknowDailyQuestionApiPaths.vote, data, opts),
  getRecords: (data: GknowDailyQuestionApi.GetRecordsReq, opts?: RequestOptions) =>
    http.post<GknowDailyQuestionApi.GetRecordsResp>(GknowDailyQuestionApiPaths.getRecords, data, opts),
})
