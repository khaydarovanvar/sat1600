/* Staff side of SAT1600 Connect. Every call is checked on the server against the staff member's
 * real role (admin_roles) and every change is written to the audit log there. */
import { sb } from "./cloud";
import { cErrCode } from "./connect";

async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  if (!sb) throw new Error("off");
  const { data, error } = await sb.rpc(fn, args);
  if (error) throw new Error(cErrCode(error.message));
  return data as T;
}

export interface CnPerson { id: string; username: string | null; name: string | null; avatar: string | null; restricted: boolean; staff: boolean }
export interface CnOverview {
  profiles: number; friendships: number; pending: number; messages_7d: number; groups: number; battles_7d: number; battles_done: number;
  battles_open: number; reports_open: number; reports_7d: number; restricted: number; questions: number; by_reason: Record<string, number>;
}
export type ReportStatus = "open" | "reviewing" | "resolved" | "dismissed";
export interface CnReport {
  id: string; kind: string; reason: string; detail: string | null; status: ReportStatus; at: string; resolved_at: string | null; resolution: string | null;
  reporter: CnPerson | null; target: CnPerson | null; against: number;
}
export interface CnReportDetail extends Omit<CnReport, "against"> {
  context: string | null; resolved_by: CnPerson | null; has_chat: boolean;
  restriction: { until: string | null; reason: string; at: string } | null;
  history: { id: string; reason: string; status: ReportStatus; at: string }[];
  messages: { id: number; from: "reporter" | "target"; body: string; at: string; deleted: boolean }[];
}
export interface CnUser extends CnPerson {
  joined: string; discoverable: boolean; friends: number; reports: number; open_reports: number; messages_7d: number; battles: number;
  until: string | null; restricted_reason: string | null;
}
export interface CnGroup {
  id: string; name: string; emoji: string; program: string; privacy: string; description: string; created_at: string; owner: CnPerson | null;
  max: number; members: number; pending: number; messages_7d: number; reports: number;
}
export interface CnBattle {
  id: string; mode: string; program: string; sub: string; fmt: string; ranked: boolean; status: string; created_at: string; done_at: string | null; n: number;
  winner: string | null; invitee: CnPerson | null;
  players: (CnPerson & { correct: number | null; ms: number | null; finished: boolean; xp: number | null; dr: number | null })[];
}
export interface CnQuestion { id: string; program: string; sub: string; difficulty: string; level: string | null; stem: string; choices: string[]; answer: number; active: boolean; used: number }
export interface CnLog { id: number; at: string; action: string; detail: Record<string, unknown>; actor: CnPerson | null; target: CnPerson | null }

export const acnOverview = () => rpc<CnOverview>("adm_cn_overview");
export const acnReports = (status: "open" | ReportStatus | "all") => rpc<CnReport[]>("adm_cn_reports", { p_status: status, p_limit: 100 });
export const acnReport = (id: string) => rpc<CnReportDetail>("adm_cn_report", { p_id: id });
export const acnReportSet = (id: string, status: ReportStatus, resolution?: string) => rpc<void>("adm_cn_report_set", { p_id: id, p_status: status, p_resolution: resolution ?? null });
export const acnRestrict = (user: string, days: number | null, reason: string) => rpc<void>("adm_cn_restrict", { p_user: user, p_days: days, p_reason: reason });
export const acnUnrestrict = (user: string) => rpc<void>("adm_cn_unrestrict", { p_user: user });
export const acnUsers = (q: string, filter: "all" | "reported" | "restricted") => rpc<CnUser[]>("adm_cn_users", { p_q: q, p_filter: filter, p_limit: 100 });
export const acnHideMessage = (id: number, report?: string) => rpc<void>("adm_cn_message_hide", { p_id: id, p_report: report ?? null });
export const acnGroups = (q: string) => rpc<CnGroup[]>("adm_cn_groups", { p_q: q, p_limit: 100 });
export const acnGroupClose = (id: string, reason: string) => rpc<void>("adm_cn_group_close", { p_id: id, p_reason: reason });
export const acnBattles = (status: string) => rpc<CnBattle[]>("adm_cn_battles", { p_status: status, p_limit: 100 });
export const acnBattleCancel = (id: string, reason: string) => rpc<void>("adm_cn_battle_cancel", { p_id: id, p_reason: reason });
export const acnQuestions = (program: string, sub: string, q: string) =>
  rpc<{ counts: Record<string, number>; rows: CnQuestion[] }>("adm_cn_questions", { p_program: program, p_sub: sub, p_q: q, p_limit: 300 });
export const acnQuestionSet = (id: string, active: boolean) => rpc<void>("adm_cn_question_set", { p_id: id, p_active: active });
export const acnLog = () => rpc<CnLog[]>("adm_cn_log", { p_limit: 150 });
export const cnMyRestriction = () => rpc<{ until: string | null; reason: string } | null>("connect_my_restriction");
