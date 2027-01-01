// 与 backend-superone 疯狂大鹅领域的 JSON 合同对应；请求适配层负责 camelCase/snake_case 转换。
export namespace CrazyGooseApi {
  /** 客户端自行定义完整游戏进度与对局结果，服务端原样存取合法 JSON 字符串。 */
  export type Outcome = 1 | 2 | 3 | 4

  export interface StartReq {
    runAction: 'start'
    attemptId: string
    stageId: number
    ruleVersion: number
    runId?: never
    runOutcome?: never
    resultScore?: never
    rankEligible?: never
    resultData?: never
  }
  export interface ScoreReq {
    runAction: 'score'
    runId: string
    attemptId: string
    resultScore: number
    stageId?: never
    ruleVersion?: never
    runOutcome?: never
    runState: number
    rankEligible: boolean
    resultData?: never
  }
  export interface FinishReq {
    runAction: 'finish'
    /** 后端 int64 的十进制字符串，避免 JS number 精度丢失。 */
    runId: string
    attemptId: string
    runOutcome: Outcome
    resultScore: number
    rankEligible: boolean
    resultData: string
    stageId?: never
    ruleVersion?: never
  }
  export type RunsReq = StartReq | ScoreReq | FinishReq

  export interface ProgressReq {
    progressData: string
  }

  export interface RankReq {
    stageId: number
    ruleVersion: number
    /** 公开日榜、周榜；内部历史好友最佳不是公开 rank 查询。 */
    periodType: 1 | 2
  }
  export type ListRankReq = RankReq

  export interface Flags {
    syncEnabled: boolean
    rankEnabled: boolean
    analyticsEnabled: boolean
  }
  export interface BestRecord {
    stageId: number
    ruleVersion: number
    bestScore: number
  }
  export interface FriendSync {
    stageId: number
    ruleVersion: number
    rankMetric: 'score'
    metricValue: number
  }
  export interface ProgressResp {
    progressData: string
  }
  export interface MeResp extends ProgressResp {
    bestRecords: BestRecord[]
    publicNo: string
    ruleVersion: number
    gameFlags: Flags
    displayName: string
    avatarRef: string
    friendSync: FriendSync[]
  }
  export interface StartResp {
    runId: string
  }
  export interface ScoreResp {
    runId: string
    resultScore: number
    friendSync: FriendSync[]
  }
  export interface FinishResp {
    runId: string
    runState: 2
    rankEligible: boolean
    friendSync: FriendSync[]
  }
  export type RunsResp = StartResp | ScoreResp | FinishResp

  export interface RankRow {
    rankPosition: number // 榜单行1至100；本人有分数但未进入前100条时为0
    publicNo: string
    metricValue: number
    displayName: string
    avatarRef: string
  }
  export interface RankResp {
    rankRows: RankRow[]
    playerRank: RankRow | null // null表示本周期暂无成绩
    previousRank: RankRow | null // 仅榜内玩家可能有上一高分组
  }
}
