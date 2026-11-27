import { defineStore } from 'pinia'
import { ref, watchEffect } from 'vue'
import { Setting, SettingName } from './d'
import * as utils from '@/utils/utils'

function loadStoredSetting(storageKey: string): Setting {
  const setting = Setting
  const stored = localStorage.getItem(storageKey)

  if (stored) {
    try {
      const parsed = JSON.parse(stored)

      if (typeof parsed !== typeof Setting) return setting
      return parsed
    } catch (error) {
      console.error('Error parsing stored setting:', error, '\n- Fallback to Default Setting')
    }
  }

  return setting
}

function saveSetting(key: string, setting: Setting): void {
  localStorage.setItem(key, JSON.stringify(setting))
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
