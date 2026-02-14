import africanBg from './African-bg.png'
import arabianBg from './Arabian-bg.png'
import babylonianBg from './Babylonian-bg.png'
import egyptianBg from './Egyptian-bg.png'
import europeanBg from './European-bg.png'
import indianBg from './Indian-bg.png'
import japaneseBg from './japanese-bg.png'
import romanBg from './Roman-bg.png'
import bgTemp from './bg-temp.jpg'

/** Map civilization id to background image URL (for initial civs). */
export const CIV_BACKGROUNDS: Record<string, string> = {
  european: europeanBg,
  egyptian: egyptianBg,
  african: africanBg,
  japanese: japaneseBg,
  arabian: arabianBg,
  indian: indianBg,
  babylonian: babylonianBg,
  roman: romanBg,
}

/** Default/fallback background (e.g. for custom cards). */
export const DEFAULT_BG_URL = bgTemp

export function getBgUrl(backgroundImage: string): string {
  if (CIV_BACKGROUNDS[backgroundImage]) return CIV_BACKGROUNDS[backgroundImage]
  if (backgroundImage.startsWith('/') || backgroundImage.startsWith('http')) return backgroundImage
  return DEFAULT_BG_URL
}
