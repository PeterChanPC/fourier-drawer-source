import * as utils from '@/utils/utils'
import * as icons from '@/assets/img/d'

export enum SvgName {
  Signature = 'Signature',
  MusicNote = 'Music Note',
  Cat = 'Cat',
  Coffee = 'Coffee',
}

export interface ISvg {
  name: SvgName
  path: SVGPathElement | null
  viewboxWidth: number
  viewboxHeight: number
}

export type SvgRecord = Record<SvgName, ISvg>

export const Svg: SvgRecord = {
  [SvgName.Signature]: {
    name: SvgName.Signature,
    path: utils.getPathFromRawSvg(icons.signature),
    viewboxWidth: 400,
    viewboxHeight: 200,
  },
  [SvgName.MusicNote]: {
    name: SvgName.MusicNote,
    path: utils.getPathFromRawSvg(icons.musicNote),
    viewboxWidth: 200,
    viewboxHeight: 200,
  },
  [SvgName.Cat]: {
    name: SvgName.Cat,
    path: utils.getPathFromRawSvg(icons.cat),
    viewboxWidth: 300,
    viewboxHeight: 450,
  },
  [SvgName.Coffee]: {
    name: SvgName.Coffee,
    path: utils.getPathFromRawSvg(icons.coffee),
    viewboxWidth: 400,
    viewboxHeight: 500,
  },
}

export type Svg = typeof Svg
