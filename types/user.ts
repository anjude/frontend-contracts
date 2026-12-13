import type { PaginationData } from './base'

export const LoginType = {
  MpCode: 1,
  QrCode: 2,
  Phone: 3,
  Sms: 4,
  Account: 5,
} as const
export type LoginType = (typeof LoginType)[keyof typeof LoginType]

export const VerifyType = {
  Unknown: 0,
  Pass: 1,
  Reject: 2,
} as const
export type VerifyType = (typeof VerifyType)[keyof typeof VerifyType]

export const SubscribeMsgType = {
  WeeklyCheckin: 1,
  ItemRemind: 2,
  CarbonSpaceRecover: 3,
} as const
export type SubscribeMsgType = (typeof SubscribeMsgType)[keyof typeof SubscribeMsgType]


export const UserPermission = { Admin: 1, AdFree: 2 } as const

export function hasUserPermission(value: number | undefined, flag: typeof UserPermission[keyof typeof UserPermission]): boolean {
  return ((value ?? 0) & flag) !== 0
}

export function userPermissionLabel(value: number): string {
  const labels: string[] = []
  if (hasUserPermission(value, UserPermission.Admin)) labels.push('管理员')
  if (hasUserPermission(value, UserPermission.AdFree)) labels.push('免广告')
  return labels.join(' · ') || '普通用户'
}

export namespace UserApi {
  export interface UserInfoView {
    openid: string
    nickName: string
    avatarUrl: string
    inviterOpenid?: string
    permission: number
    invitationCount: number
    createTime: number
    updateTime: number
    hasSub: boolean
  }

  export interface UserSubView {
    flowOpenid: string
    flowAvatarUrl: string
    flowNickName: string
  }

  export interface GetCodeReq {
    uniqueId: string
    secret: string
    envVersion?: 'release' | 'trial' | 'develop'
    scene?: 'mcp'
  }

  export interface GetCodeResp {
    code: string
    qrCode: string
  }

  export interface SetJwtReq {
    code: string
  }

  export interface SetJwtResp {}

  export interface GetJwtReq {
    code: string
    secret: string
  }

  export interface GetJwtResp {
    jwtToken: string
  }

  export interface LoginReq {
    loginType: LoginType
    mpCode?: string
    qrCodeParam?: string
    appId: string
    account?: string
    password?: string
  }

  export interface LoginResp {
    token: string
    openid: string
  }

  export interface GetUserReq {}

  export interface GetUserResp extends UserInfoView {}

  export interface GetByOpenidReq {
    openid: string
  }

  export interface GetByOpenidResp extends UserInfoView {}

  export interface GetUserListReq {
    offset?: number
    size?: number
  }

  export interface AdminUserListItem extends UserInfoView {
    appName: string
  }

  export interface GetUserListResp extends PaginationData<AdminUserListItem> {}

  export interface UpdateUserReq {
    nickName?: string
    avatarUrl?: string
    inviterOpenid?: string
    account?: string
    password?: string
  }

  export interface GetSubUserReq {
    openid?: string
  }

  export interface GetSubUserResp {
    list: UserSubView[]
    total: number
  }

  export interface AddSubUserReq {
    flowOpenid: string
  }

  export interface DelSubUserReq {
    flowOpenid: string
  }

  export interface GenerateAccountReq {
    appId: string
  }

  export interface GenerateAccountResp {
    account: string
    password: string
    token: string
    openid: string
  }

  export interface RegisterAccountReq {
    account: string
    password: string
    appId: string
  }

  export interface RegisterAccountResp {
    token: string
    openid: string
  }

  export interface CheckAccountReq {
    account: string
  }

  export interface CheckAccountResp {
    available: boolean
    message: string
  }

  export interface SubscribeMsgReq {
    messageTmpId: string
    content: string
    msgType: SubscribeMsgType
    triggerTime?: number
    enterPage?: string
    relationId?: number
  }
}
