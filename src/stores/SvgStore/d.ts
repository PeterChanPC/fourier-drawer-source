import * as utils from '@/utils/utils'
import * as icons from '@/assets/img/d'

export enum SvgName {
  Signature = 'Signature',
  MusicNote = 'Music Note',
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
}

export type Svg = typeof Svg
