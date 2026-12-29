export interface DocSection {
  key: string
  title: string
  description: string
  path: string
}

export const DOC_SECTIONS: DocSection[] = [
  { key: 'langage', title: 'Langage', description: 'Syntaxe, classes, protocols, blocks', path: '/langage' },
  { key: 'foundation', title: 'Foundation', description: 'NSString, NSArray, NSLog, fichiers', path: '/foundation' },
  { key: 'appkit', title: 'AppKit', description: 'Applications macOS', path: '/appkit' },
  { key: 'iobluetooth', title: 'IOBluetooth', description: 'Bluetooth classique sur Mac', path: '/iobluetooth' },
  { key: 'uikit', title: 'UIKit', description: 'Applications iOS', path: '/uikit' },
  { key: 'c', title: 'Bibliothèques C', description: 'sqlite3 et autres libs C', path: '/c' },
  { key: 'langage-c', title: 'Langage C', description: 'fopen et la bibliothèque standard', path: '/langage-c' },
  { key: 'outils', title: 'Outils', description: 'Couleur hexadécimale, calcul d’arrondi', path: '/outils' },
]

export function sectionFromPath(path: string) {
  const key = path.split('/')[1]
  return DOC_SECTIONS.find((s) => s.key === key)
}

export function useDocsNavigation() {
  return useAsyncData('navigation', () => queryCollectionNavigation('docs'), { default: () => [] })
}
