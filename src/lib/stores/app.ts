import { writable, derived } from 'svelte/store';
import type { Page, SettingDefinition, SettingDraft } from '../contracts';

export const currentPage = writable<Page>('overview');
export const settings = writable<SettingDefinition[]>([]);
export const draft = writable<SettingDraft>({} as SettingDraft);
export const isLoading = writable(true);

export const changedCount = derived([settings, draft], ([$settings, $draft]) => {
  return $settings.reduce((count, setting) => {
    const value = $draft[setting.id];
    const current = setting.kind === 'dual' ? { ac: setting.value, dc: setting.secondaryValue ?? '' } : setting.value;
    return JSON.stringify(value) !== JSON.stringify(current) ? count + 1 : count;
  }, 0);
});
