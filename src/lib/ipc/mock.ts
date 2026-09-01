import type { ApplyResult, SettingDefinition, SettingDraft, Snapshot, SystemState } from '../contracts';

const settings: SettingDefinition[] = [
  { id: 'context-menu', group: 'desktop', icon: 'menu', title: '右键菜单显示方式', description: '经典菜单或精简菜单', kind: 'select', value: '完整菜单', options: ['完整菜单', '精简菜单'] },
  { id: 'tray-icons', group: 'desktop', icon: 'tray', title: '托盘图标', description: '让现有和新注册的图标全部显示', kind: 'binary', value: '全部显示', options: ['保持分布', '全部显示'], badge: '实验性', tone: 'experimental' },
  { id: 'taskbar-position', group: 'desktop', icon: 'windows', title: '开始按钮位置', description: '任务栏上的开始按钮对齐方式', kind: 'select', value: '左对齐', options: ['左对齐', '居中'] },
  { id: 'search', group: 'desktop', icon: 'search', title: '搜索显示方式', description: '选择任务栏上搜索的显示形式', kind: 'select', value: '图标和标签', options: ['隐藏', '仅图标', '图标和标签', '搜索框'] },
  { id: 'task-view', group: 'desktop', icon: 'stack', title: '任务视图按钮', description: '在任务栏显示任务视图入口', kind: 'binary', value: '显示', options: ['隐藏', '显示'] },
  { id: 'widgets', group: 'desktop', icon: 'widgets', title: '小组件按钮', description: '在任务栏显示小组件入口', kind: 'binary', value: '显示', options: ['隐藏', '显示'] },
  { id: 'alt-tab', group: 'desktop', icon: 'tabs', title: 'Alt+Tab Edge 标签', description: '控制最近 Edge 标签的展示数量', kind: 'select', value: '每个窗口一个项目', options: ['每个窗口一个项目', '最近 3 个', '最近 5 个', '所有标签'], badge: '实验性', tone: 'experimental' },
  { id: 'windows-update', group: 'system', icon: 'refresh', title: 'Windows Update', description: '停止更新至 2099-12-31；恢复后继续正常更新', kind: 'binary', value: '正常更新', options: ['正常更新', '停止更新'], badge: '高风险', tone: 'high-risk' },
  { id: 'uac', group: 'system', icon: 'shield', title: 'UAC 提示级别', description: '控制管理员提升时的确认提示', kind: 'select', value: '默认提示', options: ['默认提示', '不提示管理员提升'], badge: '高风险', tone: 'high-risk' },
  { id: 'power-mode', group: 'system', icon: 'bolt', title: '电源模式', description: '选择设备的性能与能效倾向', kind: 'select', value: '平衡', options: ['最佳性能', '平衡', '最佳能效'] },
  { id: 'screen-timeout', group: 'system', icon: 'display', title: '屏幕关闭时间', description: '分别设置接通电源和使用电池', kind: 'dual', value: '15 分钟', options: ['永不', '15 分钟', '30 分钟', '1 小时'], secondaryValue: '5 分钟', secondaryOptions: ['永不', '5 分钟', '15 分钟', '30 分钟'] },
  { id: 'sleep-timeout', group: 'system', icon: 'moon', title: '睡眠时间', description: '分别设置接通电源和使用电池', kind: 'dual', value: '30 分钟', options: ['永不', '15 分钟', '30 分钟', '1 小时'], secondaryValue: '15 分钟', secondaryOptions: ['永不', '15 分钟', '30 分钟', '1 小时'], tone: 'high-risk' },
  { id: 'hibernate', group: 'system', icon: 'power', title: '休眠', description: '关闭后可能影响快速启动', kind: 'binary', value: '开启', options: ['关闭', '开启'], tone: 'high-risk' },
  { id: 'clock-seconds', group: 'system', icon: 'clock', title: '任务栏时钟秒数', description: '在系统时钟中显示秒数', kind: 'binary', value: '显示', options: ['不显示', '显示'] }
];

const snapshots: Snapshot[] = [
  { id: 'snapshot-20260830-1024', createdAt: '今天 10:24', label: '应用前快照', settingCount: 9, status: 'success', summary: '任务栏、更新与电源设置' },
  { id: 'snapshot-20260828-1640', createdAt: '8 月 28 日 16:40', label: '应用前快照', settingCount: 4, status: 'success', summary: '任务栏布局与显示' }
];

export async function readSystemState(): Promise<SystemState> {
  await new Promise((resolve) => setTimeout(resolve, 180));
  return { windowsVersion: 'Windows 11 Pro', build: '24H2 · 26100.6584', architecture: 'x64', settings: structuredClone(settings) };
}

export async function listSnapshots(): Promise<Snapshot[]> {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return structuredClone(snapshots);
}

export async function applyChangePlan(_draft: SettingDraft, snapshotId: string): Promise<ApplyResult> {
  await new Promise((resolve) => setTimeout(resolve, 240));
  return { status: 'success', needsRestart: false, snapshotId, completedCount: 14, totalCount: 14 };
}
