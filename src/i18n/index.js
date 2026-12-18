import { ko } from './ko'
import { en } from './en'
import { ja } from './ja'

const dictionaries = { ko, en, ja }

export function getDictionary(locale = 'ko') {
  const dict = dictionaries[locale] ?? ko
  // 내부 링크 조립(localizedPath)에 쓰도록 현재 로케일을 dict 에 함께 실어둡니다.
  return { ...dict, locale }
}
