export namespace GknowDailyQuestionApi {
  export interface Option {
    id: string
    text: string
  }
  export interface Experiment {
    template: 'commute' | 'membership' | 'overtime' | 'runway'
    amount: number
    monthly?: number
    min: number
    max: number
    initial: number
    step: number
  }
  export interface Content {
    context: string
    options: Option[]
    note: string
    shareTitle: string
    extra?: { [key: string]: unknown }
    experiment?: Experiment
  }
  export interface Summary {
    questionKey: string
    questionType: string
    title: string
    displayOrder: number
    questionStatus: 1 | 2
    contentVersion: number
  }
  export interface GetListReq {
    offset?: number
    size?: number
    questionType?: string
    questionStatus?: 1 | 2
  }
  export interface GetListResp {
    offset: number
    size: number
    total: number
    list: Summary[]
  }
  export interface GetDetailReq {
    dayDate?: string
    questionKey?: string
  }
  export interface Day {
    dayDate: string
    dayStatus: 'normal' | 'empty' | 'withdrawn' | 'future'
    answered?: boolean
  }
  export interface Distribution {
    optionId: string
    count: number
    percentage: number
  }
  export interface Question {
    questionKey: string
    questionType: string
    title: string
    contentVersion: number
    context: string
    options: Option[]
    shareTitle: string
    optionId?: string
    chosenAt?: number
    total?: number
    distribution?: Distribution[]
    note?: string
    extra?: { [key: string]: unknown }
    experiment?: Experiment
  }
  export interface GetDetailResp {
    today?: string
    dayDate?: string
    dayStatus?: 'normal' | 'empty' | 'withdrawn' | 'future'
    week?: Day[]
    question?: Question
    summary?: Summary
    content?: Content
  }
  export interface CreateReq {
    questionKey: string
    questionType: string
    title: string
    displayOrder: number
    content: Content
  }
  export interface CreateResp {
    questionKey: string
    contentVersion: number
  }
  export interface UpdateReq {
    questionKey: string
    contentVersion: number
    title?: string
    displayOrder?: number
    questionType?: string
    questionStatus?: 1 | 2
    content?: Content
    withdrawDate?: string
  }
  export interface UpdateResp {
    questionKey: string
    contentVersion: number
  }
  export interface VoteReq {
    dayDate: string
    questionKey: string
    contentVersion: number
    optionId: string
  }
  export interface GetRecordsReq {
    offset?: number
    size?: number
  }
  export interface Record {
    questionKey: string
    title: string
    optionId: string
    choice: string
    chosenAt: number
    dayDate: string
    available: boolean
  }
  export interface GetRecordsResp {
    offset: number
    size: number
    total: number
    list: Record[]
  }
  export type VoteResp = GetDetailResp
}
