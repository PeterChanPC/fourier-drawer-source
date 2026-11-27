export enum SettingName {
  N = 'N',
  Speed = 'Speed',
  Scale = 'Scale',
  CircleStrokeWidth = 'Circle Stroke Width',
  CircleStrokeOpacity = 'Circle Stroke Opacity',
  VectorStrokeWidth = 'Vector Stroke Width',
  VectorStrokeOpacity = 'Vector Stroke Opacity',
  PathStrokeWidth = 'Path Stroke Width',
  PathStrokeOpacity = 'Path Stroke Opacity',
}

export interface ISetting {
  name: SettingName
  val: number
  min: number
  max: number
  step: number
}

export type SettingRecord = Record<SettingName, ISetting>

export const Setting: SettingRecord = {
  [SettingName.N]: {
    name: SettingName.N,
    val: 100,
    min: 2,
    max: 500,
    step: 2,
  },
  [SettingName.Speed]: {
    name: SettingName.Speed,
    val: 0.1,
    min: 0.01,
    max: 1,
    step: 0.01,
  },
  [SettingName.Scale]: {
    name: SettingName.Scale,
    val: 1,
    min: 0.1,
    max: 5,
    step: 0.1,
  },
  [SettingName.CircleStrokeWidth]: {
    name: SettingName.CircleStrokeWidth,
    val: 0.3,
    min: 0.1,
    max: 5,
    step: 0.1,
  },
  [SettingName.CircleStrokeOpacity]: {
    name: SettingName.CircleStrokeOpacity,
    val: 0.3,
    min: 0.1,
    max: 1,
    step: 0.1,
  },
  [SettingName.VectorStrokeWidth]: {
    name: SettingName.VectorStrokeWidth,
    val: 0.3,
    min: 0.1,
    max: 5,
    step: 0.1,
  },
  [SettingName.VectorStrokeOpacity]: {
    name: SettingName.VectorStrokeOpacity,
    val: 0.3,
    min: 0.1,
    max: 1,
    step: 0.1,
  },
  [SettingName.PathStrokeWidth]: {
    name: SettingName.PathStrokeWidth,
    val: 1,
    min: 0.1,
    max: 5,
    step: 0.1,
  },
  [SettingName.PathStrokeOpacity]: {
    name: SettingName.PathStrokeOpacity,
    val: 1,
    min: 0.1,
    max: 1,
    step: 0.1,
  },
}

export type Setting = typeof Setting
