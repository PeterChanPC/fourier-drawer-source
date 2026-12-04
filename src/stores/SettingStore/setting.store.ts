import { defineStore } from 'pinia'
import { ref, watchEffect } from 'vue'
import { Setting, SettingName, type ISetting } from './d'
import * as utils from '@/utils/utils'

function loadStoredSetting(storageKey: string): Setting {
  const setting = Setting
  const stored = localStorage.getItem(storageKey)

  if (stored) {
    try {
      const parsed = JSON.parse(stored)

      for (const name of Object.values(SettingName)) {
        if (
          Object.prototype.hasOwnProperty.call(parsed, name) &&
          typeof parsed[name] === 'number'
        ) {
          setting[name].val = utils.clip(parsed[name], setting[name].min, setting[name].max)
        }
      }

      return setting
    } catch (error) {
      console.error('Error parsing stored setting:', error, '\n- Fallback to Default Setting')
    }
  }

  return setting
}

function saveSetting(key: string, setting: Setting): void {
  const settingToStore: Record<SettingName, number> = {} as Record<SettingName, number>
  for (const name of Object.values(SettingName)) {
    settingToStore[name] = setting[name].val
  }

  localStorage.setItem(key, JSON.stringify(settingToStore))
}

export const useSettingStore = defineStore('setting', () => {
  const STORAGE_KEY = 'setting'
  const setting = ref<Setting>(loadStoredSetting(STORAGE_KEY))
  watchEffect(() => saveSetting(STORAGE_KEY, setting.value))

  function changeSetting(name: SettingName, val: number): void {
    setting.value[name].val = utils.clip(val, setting.value[name].min, setting.value[name].max)
  }

  return { setting, changeSetting }
})
