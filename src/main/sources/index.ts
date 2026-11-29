import { standalone } from './standalone'
import { portable } from './portable'
import { gitSource } from './git'
import { desktop } from './desktop'
import type { SourcePlugin } from '../types/sources'

const sources: SourcePlugin[] = [
  standalone,
  portable,
  gitSource,
  desktop,
]

export default sources
