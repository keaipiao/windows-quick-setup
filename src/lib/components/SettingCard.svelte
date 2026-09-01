<script lang="ts">
  import Icon from './Icon.svelte';
  import type { SettingDefinition } from '../contracts';

  export let setting: SettingDefinition;
  export let selected: string | { ac: string; dc: string };
  export let update: (value: string | { ac: string; dc: string }) => void;

  function changeSelect(event: Event, field: 'main' | 'secondary' = 'main') {
    const target = event.currentTarget;
    if (!(target instanceof HTMLSelectElement)) return;
    if (setting.kind === 'dual') {
      const current = typeof selected === 'object' ? selected : { ac: setting.value, dc: setting.secondaryValue ?? '' };
      update(field === 'main' ? { ...current, ac: target.value } : { ...current, dc: target.value });
      return;
    }
    update(target.value);
  }

  function choose(value: string) {
    update(value);
  }
</script>

<article class="setting-card">
  <div class="setting-icon"><Icon name={setting.icon} size={22} /></div>
  <div class="setting-copy">
    <div class="setting-title-line">
      <h3>{setting.title}</h3>
      {#if setting.badge}<span class:danger={setting.tone === 'high-risk'} class:experimental={setting.tone === 'experimental'} class="setting-badge"><span class="badge-dot"></span>{setting.badge}</span>{/if}
    </div>
    <p>{setting.description}</p>
    {#if setting.tone === 'high-risk'}<div class="risk-hint"><Icon name="info" size={14} /> 应用前会保存可恢复的状态</div>{/if}
  </div>

  <div class:dual-control={setting.kind === 'dual'} class="setting-control">
    {#if setting.kind === 'select'}
      <select aria-label={setting.title} value={typeof selected === 'string' ? selected : setting.value} onchange={changeSelect}>
        {#each setting.options ?? [] as option}<option value={option}>{option}</option>{/each}
      </select>
    {:else if setting.kind === 'dual'}
      <label><span>接通电源</span><select aria-label={`${setting.title}，接通电源`} value={typeof selected === 'object' ? selected.ac : setting.value} onchange={(event) => changeSelect(event, 'main')}>
        {#each setting.options ?? [] as option}<option value={option}>{option}</option>{/each}
      </select></label>
      <label><span>使用电池</span><select aria-label={`${setting.title}，使用电池`} value={typeof selected === 'object' ? selected.dc : setting.secondaryValue} onchange={(event) => changeSelect(event, 'secondary')}>
        {#each setting.secondaryOptions ?? [] as option}<option value={option}>{option}</option>{/each}
      </select></label>
    {:else}
      <div class="segmented" role="group" aria-label={setting.title}>
        {#each setting.options ?? [] as option}
          <button class:selected={selected === option} aria-pressed={selected === option} onclick={() => choose(option)}>{option}</button>
        {/each}
      </div>
    {/if}
  </div>
</article>
