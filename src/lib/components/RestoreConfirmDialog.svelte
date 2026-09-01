<script lang="ts">
  import Icon from './Icon.svelte';
  import type { Snapshot } from '../contracts';

  export let kind: 'snapshot' | 'default' = 'snapshot';
  export let snapshot: Snapshot | null = null;
  export let cancel: () => void;
  export let confirm: () => void;

  $: isDefault = kind === 'default';
  $: title = isDefault ? '确认恢复 Windows 默认' : '确认恢复此快照';
  $: description = isDefault
    ? '应用会按照当前 Windows 版本的可验证基线恢复默认行为。开始前会保留当前状态，便于撤销这次恢复。'
    : '应用会把受此快照记录的设置恢复到应用前状态。开始前会保留当前状态，便于撤销这次恢复。';
</script>

<div class="dialog-backdrop" role="presentation">
  <dialog open class="risk-dialog restore-dialog" aria-labelledby="restore-title">
    <div class="dialog-header">
      <div class="dialog-shield"><Icon name={isDefault ? 'windows' : 'archive'} size={27} /></div>
      <div>
        <span class="dialog-kicker">开始前确认</span>
        <h2 id="restore-title">{title}</h2>
      </div>
      <button class="icon-button" aria-label="关闭" onclick={cancel}><Icon name="close" size={20} /></button>
    </div>
    <div class="dialog-divider"></div>
    <div class="dialog-body">
      <p>{description}</p>
      <div class="restore-summary">
        <Icon name={isDefault ? 'shield' : 'check'} size={19} />
        <div>
          <strong>{isDefault ? '恢复目标' : snapshot?.label ?? '应用前快照'}</strong>
          <span>{isDefault ? '不使用当前电脑的猜测值' : `${snapshot?.createdAt ?? '刚刚'} · ${snapshot?.settingCount ?? 0} 个设置目标`}</span>
        </div>
      </div>
    </div>
    <div class="dialog-actions">
      <button class="secondary-button" onclick={cancel}>取消</button>
      <button class="primary-button" onclick={confirm}><Icon name="play" size={17} /> 开始执行</button>
    </div>
  </dialog>
</div>
