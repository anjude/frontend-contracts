export namespace AnalyticsApi {
  /** 项目自定义稳定事件标识，服务端校验 ^[a-z][a-z0-9_]{0,31}$，全部已登记项目共用此规则。 */
  export type EventName = string
  /** 项目自定义入口标识，服务端校验 ^[a-z][a-z0-9_]{0,23}$，全部已登记项目共用此规则。 */
  export type Source = string

  export interface FeatureEvent {
    eventId: string
    visitId: string
    /** 可选关联标识，提供时须为合法 UUID；所有事件适用，由各项目的数据字典约定关系。 */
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
    /** 旧回执码仍兼容解析；当前所有项目不查询业务 attempt、功能内容或业务白名单。 */
    reason?: 'invalid_event' | 'unknown_business' | 'unknown_feature_item' | 'invalid_time' | 'unknown_attempt'
  }

  export interface BatchResp {
    collectionEnabled: boolean
    results: Result[]
  }
}
