// 与 backend-superone game_dto 的 JSON 合同对应；请求适配层负责 camelCase/snake_case 转换。
export namespace GameApi {
  export type JsonValue = string | number | boolean | null | JsonObject | JsonValue[]
  export interface JsonObject { [key: string]: JsonValue }
  export interface Envelope {
    schemaVersion: number
    data: JsonObject
  }

  export type PlayContext = 'normal' | 'test'
  export type Outcome = 1 | 2 | 3 | 4
  export type RunState = 1 | 2 | 3 | 4
  export type RankMetric = 'score' | 'actions' | 'duration'
  export type RankType = 'none' | 'score_desc' | 'actions_asc' | 'duration_asc'
  export type RankPeriod = 'day' | 'week'
  export type PeriodType = 1 | 2 | 3
  export type FriendRank = 'all_time' | ''

  export interface StartReq {
    action: 'start'
    attemptId: string
    stageId: number
    ruleVersion: number
    playContext?: PlayContext
    runId?: never
    outcome?: never
    score?: never
    actions?: never
    activeMs?: never
    resultDetail?: never
  }
  export interface FinishReq {
    action: 'finish'
    /** 后端 int64 的十进制字符串，避免 JS number 精度丢失。 */
    runId: string
    attemptId: string
    outcome: Outcome
    score: number
    actions: number
    activeMs: number
    resultDetail: Envelope
    stageId?: never
    ruleVersion?: never
    playContext?: never
  }
  export type RunsReq = StartReq | FinishReq

  export interface ProgressReq {
    progress: Envelope
  }

  interface ProfileReqBase {
    action: 'set_public_profile'
  }
  export type ProfileReq = ProfileReqBase & (
    | { enabled: true; version: 1; nickName: string; avatarRef: string }
    | { enabled: true; version: 1; nickName?: never; avatarRef?: never }
    | { enabled: false; version: number; nickName?: never; avatarRef?: never }
  )
  export interface RankReq {
    stageId: number
    ruleVersion: number
    /** 公开日榜、周榜；内部历史好友最佳不是公开 rank 查询。 */
    periodType: 1 | 2
  }

  export interface Flags {
    sync: boolean
    rank: boolean
    analytics: boolean
    profilePublic: boolean
  }
  export interface Mode {
    id: number
    ruleVersion: number
    rankType: RankType
    rankPeriods: RankPeriod[]
    friendRank: FriendRank
  }
  export interface Record {
    stageId: number
    ruleVersion: number
    periodType: PeriodType
    periodKey: number
    score: number
    actions: number
    activeMs: number
    resultDetail: Envelope
  }
  export interface FriendSync {
    stageId: number
    ruleVersion: number
    rankMetric: RankMetric
    metricValue: number
    runId: string
  }
  export interface PublicProfile {
    enabled: boolean
    version: 1
    consentedAt?: number
    nickName?: string
    avatarRef?: string
  }
  export interface ProfileResp {
    publicProfile: PublicProfile
    displayName: string
    avatarRef: string
  }
  // operationId meUpdate 对应既有生成器的 MeUpdateResp 命名。
  export type MeUpdateResp = ProfileResp

  export interface ProgressResp {
    progress: Envelope
    records: Record[]
  }
  export interface MeResp extends ProgressResp, ProfileResp {
    gameKey: string
    publicNo: string
    modes: Mode[]
    serverTime: number
    flags: Flags
    configVersion: number
    friendSync: FriendSync[]
  }
  export interface StartResp {
    runId: string
    expiresAt: number
    ruleVersion: number
    isInternal: boolean
  }
  export interface FinishResp {
    runId: string
    state: RunState
    reason: string
    eligible: boolean
    dayKey: number
    weekKey: number
    friendSync: FriendSync[]
  }
  export type RunsResp = StartResp | FinishResp

  export interface RankRow {
    rank: number
    publicNo: string
    metricValue: number
    displayName: string
    avatarRef: string
  }
  export interface RankResp {
    periodKey: number
    rankMetric: RankMetric
    rankDirection: 'asc' | 'desc'
    rows: RankRow[]
    me: RankRow | null
    previous: RankRow | null
    asOf: number
  }
}
