export namespace AnalyticsApi {
  /** 项目自定义稳定事件标识，服务端校验 ^[a-z][a-z0-9_]{0,31}$；gknow 保留既有四类事件。 */
  export type EventName = string
  /** 项目自定义入口标识，服务端校验 ^[a-z][a-z0-9_]{0,23}$；gknow 保留既有五类来源。 */
  export type Source = string

  export interface FeatureEvent {
    eventId: string
    visitId: string
    /** 可选关联标识（UUID）；通用 feature_start/feature_complete 必填，feature_open/feature_share_intent 省略，其他事件可选。 */
    attemptId?: string
    eventName: EventName
    businessKey: string
    featureKey: string
    itemKey: string
    source: Source
    contentVersion?: number
    appVersion: string
    occurredAt: number
  }

  export interface BatchReq {
    projectKey: string
    schemaVersion: 1
    events: FeatureEvent[]
  }

  export interface Result {
    index: number
    status: 'accepted' | 'rejected'
    /** 旧回执码仍兼容解析；通用项目不查询业务 attempt 或功能内容。 */
    reason?: 'invalid_event' | 'unknown_business' | 'unknown_feature_item' | 'invalid_time' | 'unknown_attempt'
  }

  export interface BatchResp {
    collectionEnabled: boolean
    results: Result[]
  }
}
