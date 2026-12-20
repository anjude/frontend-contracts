export namespace GknowFireApi {
  export interface EasyState { values: string[]; pick: number; goalAge?: number; factors: number[]; fixed: (number | null)[] }
  export interface PromptSummary { promptKey: string; title: string; summary: string }
  export interface ListResp { list: PromptSummary[] }
  export interface PrepareReq { promptKey: string; answers?: Record<string, string> }
  export interface PrepareResp { promptKey: string; title: string; text: string; missingFields: string[] }
  export interface EasyCurrentResp { easy: EasyState; saved: boolean; updateTime?: number }
  export interface EasySaveReq { easy: EasyState }
  export interface EasySaveResp { saved: boolean; updateTime: number }
}
