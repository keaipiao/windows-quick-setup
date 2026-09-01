<script lang="ts">
  import Icon from './Icon.svelte';
  export let targets: string[] = [];
  export let cancel: () => void;
  export let confirm: () => void;
</script>

<div class="dialog-backdrop" role="presentation">
  <dialog open class="risk-dialog" aria-labelledby="risk-title">
    <div class="dialog-header"><div class="dialog-shield"><Icon name="shield" size={27} /></div><div><span class="dialog-kicker">需要确认</span><h2 id="risk-title">高风险设置</h2></div><button class="icon-button" aria-label="关闭" onclick={cancel}><Icon name="close" size={20} /></button></div>
    <div class="dialog-divider"></div>
    <div class="dialog-body"><p>以下设置可能影响系统更新、安全提示或电源行为。确认后，应用会先保存应用前状态，完成验证后你仍可恢复。</p><div class="impact-box"><Icon name="info" size={20} /><div><strong>可能的影响</strong><span>Windows Update、UAC 或电源设置可能需要重新启动 Windows 才能完整生效。</span></div></div><div class="target-list"><span class="list-label">本次涉及</span>{#each targets as target}<span class="target-chip">{target}</span>{/each}</div></div>
    <div class="dialog-actions"><button class="secondary-button" onclick={cancel}>取消</button><button class="primary-button" onclick={confirm}><Icon name="check" size={17} /> 确认应用</button></div>
  </dialog>
</div>
