<script lang="ts">
  import { onMount } from 'svelte';
  import Sidebar from './lib/components/Sidebar.svelte';
  import OverviewPage from './lib/components/OverviewPage.svelte';
  import SettingsPage from './lib/components/SettingsPage.svelte';
  import RecoveryPage from './lib/components/RecoveryPage.svelte';
  import ApplyPage from './lib/components/ApplyPage.svelte';
  import RiskDialog from './lib/components/RiskDialog.svelte';
  import { applyChangePlan, listSnapshots, readSystemState } from './lib/ipc/mock';
  import { changedCount, currentPage, draft, isLoading, settings } from './lib/stores/app';
  import type { ApplyLogEntry, ApplyResult, Page, SettingDefinition, SettingDraft, SettingId, Snapshot } from './lib/contracts';

  let snapshots: Snapshot[] = [];
  let showRiskDialog = false;
  let pendingApplyAll = false;
  let isRunning = false;
  let progress = 0;
  let logs: ApplyLogEntry[] = [];
  let result: ApplyResult | null = null;
  let activeSnapshotId = '';

  function makeDraft(items: SettingDefinition[]): SettingDraft {
    return items.reduce((values, setting) => {
      values[setting.id] = setting.kind === 'dual' ? { ac: setting.value, dc: setting.secondaryValue ?? '' } : setting.value;
      return values;
    }, {} as SettingDraft);
  }

  onMount(async () => {
    const state = await readSystemState();
    settings.set(state.settings);
    draft.set(makeDraft(state.settings));
    snapshots = await listSnapshots();
    isLoading.set(false);
  });

  function navigate(page: Page) {
    if (page !== 'apply') currentPage.set(page);
  }

  function updateSetting(id: SettingId, value: string | { ac: string; dc: string }) {
    draft.update((current) => ({ ...current, [id]: value }));
  }

  function currentValue(setting: SettingDefinition) {
    return setting.kind === 'dual' ? { ac: setting.value, dc: setting.secondaryValue ?? '' } : setting.value;
  }

  function isChanged(setting: SettingDefinition) {
    return JSON.stringify($draft[setting.id]) !== JSON.stringify(currentValue(setting));
  }

  function cancelChanges() {
    draft.set(makeDraft($settings));
  }

  function requestApply(applyAll = false) {
    pendingApplyAll = applyAll;
    const targets = applyAll ? $settings : $settings.filter(isChanged);
    if (targets.length === 0) return;
    const hasRisk = targets.some((setting) => setting.tone === 'high-risk');
    if (hasRisk) {
      showRiskDialog = true;
      return;
    }
    void beginApply();
  }

  function applyTargets() {
    if (pendingApplyAll) return $settings;
    return $settings.filter(isChanged);
  }

  function createLogs(items: SettingDefinition[], prefix = ''): ApplyLogEntry[] {
    return items.map((setting) => ({ id: setting.id, label: `${prefix}${setting.title}`, icon: setting.icon, state: 'pending' }));
  }

  async function beginApply() {
    showRiskDialog = false;
    const targets = applyTargets();
    if (targets.length === 0) return;
    activeSnapshotId = `snapshot-${Date.now()}`;
    logs = createLogs(targets);
    result = null;
    progress = 4;
    isRunning = true;
    currentPage.set('apply');
    for (let index = 0; index < logs.length; index += 1) {
      logs = logs.map((log, logIndex) => logIndex === index ? { ...log, state: 'applying' } : log);
      progress = Math.round((index / logs.length) * 82) + 8;
      await pause(145);
      logs = logs.map((log, logIndex) => logIndex === index ? { ...log, state: 'verifying' } : log);
      await pause(110);
      logs = logs.map((log, logIndex) => logIndex === index ? { ...log, state: 'completed' } : log);
    }
    const applied = await applyChangePlan($draft, activeSnapshotId);
    progress = 100;
    await pause(250);
    isRunning = false;
    result = { ...applied, totalCount: targets.length, completedCount: targets.length };
    const targetIds = new Set(targets.map((setting) => setting.id));
    const nextSettings = $settings.map((setting) => {
      if (!targetIds.has(setting.id)) return setting;
      const nextValue = $draft[setting.id];
      if (setting.kind === 'dual' && typeof nextValue === 'object') {
        return { ...setting, value: nextValue.ac, secondaryValue: nextValue.dc };
      }
      return typeof nextValue === 'string' ? { ...setting, value: nextValue } : setting;
    });
    settings.set(nextSettings);
    draft.set(makeDraft(nextSettings));
    snapshots = [{ id: activeSnapshotId, createdAt: '刚刚', label: '应用前快照', settingCount: targets.length, status: 'success', summary: '本次应用的设置目标' }, ...snapshots];
    pendingApplyAll = false;
  }

  function pause(milliseconds: number) {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
  }

  function restoreSnapshot(snapshot: Snapshot) {
    activeSnapshotId = snapshot.id;
    logs = [{ id: 'restore', label: '恢复应用前状态', icon: 'history', state: 'pending' }];
    result = null;
    progress = 4;
    isRunning = true;
    currentPage.set('apply');
    void runRestore();
  }

  function restoreDefault() {
    activeSnapshotId = 'windows-default';
    logs = [{ id: 'restore-default', label: '恢复 Windows 默认', icon: 'windows', state: 'pending' }];
    result = null;
    progress = 4;
    isRunning = true;
    currentPage.set('apply');
    void runRestore();
  }

  async function runRestore() {
    for (const state of ['applying', 'verifying', 'completed'] as const) {
      logs = logs.map((log) => ({ ...log, state }));
      progress = state === 'applying' ? 42 : state === 'verifying' ? 78 : 100;
      await pause(300);
    }
    isRunning = false;
    result = { status: 'success', needsRestart: false, snapshotId: activeSnapshotId, completedCount: 1, totalCount: 1 };
  }

  $: selectedApplyTargets = pendingApplyAll ? $settings : $settings.filter(isChanged);
  $: riskTargets = selectedApplyTargets.filter((setting) => setting.tone === 'high-risk').map((setting) => setting.title);
</script>

<svelte:head><meta name="description" content="Windows 11 settings made clear, reversible and calm." /></svelte:head>

<div class="app-shell">
  <Sidebar active={$currentPage} {navigate} />
  <main class="main-content">
    {#if $isLoading}
      <div class="loading-state"><div class="loading-spinner"></div><p>正在读取系统状态…</p></div>
    {:else if $currentPage === 'overview'}
      <OverviewPage settings={$settings} {snapshots} navigate={(page) => navigate(page)} applyAll={() => requestApply(true)} />
    {:else if $currentPage === 'settings'}
      <SettingsPage settings={$settings} draft={$draft} changedCount={$changedCount} {updateSetting} {cancelChanges} applyChanges={() => requestApply(false)} />
    {:else if $currentPage === 'recovery'}
      <RecoveryPage {snapshots} restore={restoreSnapshot} {restoreDefault} />
    {:else}
      <ApplyPage {isRunning} {progress} {logs} {result} restore={() => restoreSnapshot({ id: activeSnapshotId, createdAt: '刚刚', label: '应用前快照', settingCount: logs.length, status: 'success', summary: '本次应用的设置目标' })} navigate={(page) => navigate(page)} />
    {/if}
  </main>
  {#if showRiskDialog}<RiskDialog targets={riskTargets.length > 0 ? riskTargets : ['系统设置']} cancel={() => (showRiskDialog = false)} confirm={() => void beginApply()} />{/if}
</div>
