export type Page = 'overview' | 'settings' | 'recovery' | 'apply';

export type SettingId =
  | 'context-menu'
  | 'tray-icons'
  | 'taskbar-position'
  | 'search'
  | 'task-view'
  | 'widgets'
  | 'alt-tab'
  | 'windows-update'
  | 'uac'
  | 'power-mode'
  | 'screen-timeout'
  | 'sleep-timeout'
  | 'hibernate'
  | 'clock-seconds';

export type SettingKind = 'select' | 'binary' | 'dual';
export type SettingTone = 'standard' | 'experimental' | 'high-risk';

export interface SettingDefinition {
  id: SettingId;
  group: 'desktop' | 'system';
  icon: string;
  title: string;
  description: string;
  kind: SettingKind;
  value: string;
  options?: string[];
  secondaryValue?: string;
  secondaryOptions?: string[];
  tone?: SettingTone;
  badge?: string;
}

export type SettingDraft = Record<SettingId, string | { ac: string; dc: string }>;

export interface Snapshot {
  id: string;
  createdAt: string;
  label: string;
  settingCount: number;
  status: 'success';
  summary: string;
}

export type ApplyRowState = 'pending' | 'applying' | 'verifying' | 'completed' | 'failed';

export interface ApplyLogEntry {
  id: string;
  label: string;
  icon: string;
  state: ApplyRowState;
  detail?: string;
}

export interface ApplyResult {
  status: 'success' | 'partial' | 'failed';
  needsRestart: boolean;
  snapshotId: string;
  completedCount: number;
  totalCount: number;
}

export interface SystemState {
  windowsVersion: string;
  build: string;
  architecture: string;
  settings: SettingDefinition[];
}
