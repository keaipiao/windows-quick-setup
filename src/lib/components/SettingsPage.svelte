<script lang="ts">
  import Icon from './Icon.svelte';
  import SettingCard from './SettingCard.svelte';
  import type { SettingDefinition, SettingDraft, SettingId } from '../contracts';

  export let settings: SettingDefinition[] = [];
  export let draft: SettingDraft;
  export let changedCount = 0;
  export let updateSetting: (id: SettingId, value: string | { ac: string; dc: string }) => void;
  export let cancelChanges: () => void;
  export let applyChanges: () => void;

  $: desktopSettings = settings.filter((setting) => setting.group === 'desktop');
  $: systemSettings = settings.filter((setting) => setting.group === 'system');
</script>

<div class="page settings-page">
  <header class="page-header settings-header"><div><p class="eyebrow">CUSTOMIZE YOUR WINDOWS</p><h1>系统设置</h1><p class="page-subtitle">选择你希望 Windows 记住的工作方式</p></div><div class="header-actions">{#if changedCount > 0}<button class="ghost-button" onclick={cancelChanges}>撤销修改</button>{/if}<button class="primary-button compact" disabled={changedCount === 0} onclick={applyChanges}><Icon name="check" size={17} /> 应用更改{#if changedCount > 0}<span class="button-count">{changedCount}</span>{/if}</button></div></header>

  <section class="settings-scroll" aria-label="系统设置选项">
    <div class="group-title"><span class="group-index">01</span><div><h2>桌面与任务栏</h2><p>让常用入口保持在顺手的位置</p></div></div>
    {#each desktopSettings as setting}<SettingCard {setting} selected={draft[setting.id]} update={(value) => updateSetting(setting.id, value)} />{/each}
    <div class="group-title group-gap"><span class="group-index">02</span><div><h2>更新与权限</h2><p>涉及系统行为的设置会在应用前再次确认</p></div></div>
    {#each systemSettings as setting}<SettingCard {setting} selected={draft[setting.id]} update={(value) => updateSetting(setting.id, value)} />{/each}
  </section>
</div>
