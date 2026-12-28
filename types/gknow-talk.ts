export const TalkKind = { Talk: 1, Scene: 2, Topic: 3 } as const
export type TalkKind = (typeof TalkKind)[keyof typeof TalkKind]
export const TalkStatus = { Draft: 1, Published: 2, Withdrawn: 3 } as const
export type TalkStatus = (typeof TalkStatus)[keyof typeof TalkStatus]

export interface TalkContent {
  question: string; answer: string; follow: string; reply: string; close: string
  altLabel: string; altAnswer: string; shareTitle?: string
  sceneKeys: string[]; topicKeys: string[]; tags: string[]
}
export interface TalkGroupContent { name: string }
export namespace GknowTalkApi {
  export interface RecordBase { talkKey: string; kind: TalkKind; displayOrder: number; status: TalkStatus; contentVersion: number }
  export interface TalkRecord extends RecordBase { kind: typeof TalkKind.Talk; content: TalkContent }
  export interface GroupRecord extends RecordBase { kind: typeof TalkKind.Scene | typeof TalkKind.Topic; content: TalkGroupContent }
  export type Record = TalkRecord | GroupRecord
  export interface GroupSummary { talkKey: string; name: string; displayOrder: number; status: TalkStatus; contentVersion: number }
  export interface GetListReq { offset?: number; size?: number; includeUnpublished?: boolean }
  export interface GetListResp { offset: number; size: number; total: number; list: TalkRecord[]; scenes: GroupSummary[]; topics: GroupSummary[] }
  export interface GetDetailReq { talkKey: string; includeUnpublished?: boolean }
  export type GetDetailResp = Record
  export interface CreateReq { talkKey: string; kind: TalkKind; content: TalkContent | TalkGroupContent; displayOrder?: number }
  export interface UpdateReq { talkKey: string; expectedVersion: number; content?: TalkContent | TalkGroupContent; displayOrder?: number; status?: TalkStatus }
  export interface WriteResp { talkKey: string; contentVersion: number }
}
