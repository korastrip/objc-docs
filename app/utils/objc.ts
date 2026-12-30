export interface CodeBlock {
  label?: string
  code: string
}

export function objcString(text: string) {
  return `@"${text.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n')}"`
}

export function hexDigits(input: string) {
  const raw = input.trim().replace(/^(#|0x)/i, '')
  if (!/^([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(raw)) return null
  return raw.length === 3 ? [...raw].map((c) => c + c).join('') : raw
}

export function colorComponents(digits: string) {
  const parts = digits.match(/../g)!.map((pair) => Math.round((parseInt(pair, 16) / 255) * 1000) / 1000)
  const [red = 0, green = 0, blue = 0, alpha = 1] = parts
  return { red, green, blue, alpha }
}

function colorCode(start: string, hex: string) {
  const { red, green, blue, alpha } = colorComponents(hexDigits(hex) ?? '000000')
  return `${start}Red:${red} green:${green} blue:${blue} alpha:${alpha}]`
}

export function objcMessage(start: string, args: [string, string][]) {
  const [first, ...rest] = args
  const head = `${start}${first![0]}:`
  return [head + first![1], ...rest.map(([name, value]) => `${name}:`.padStart(head.length) + value)].join('\n') + '];'
}

export const TOOL_ICONS = [
  { symbol: 'plus', label: 'Ajouter' },
  { symbol: 'trash', label: 'Supprimer' },
  { symbol: 'star', label: 'Favori' },
  { symbol: 'heart', label: "J'aime" },
  { symbol: 'cart', label: 'Panier' },
]

const iconLabel = (symbol: string) => TOOL_ICONS.find((i) => i.symbol === symbol)?.label ?? symbol

export interface MacButton {
  kind: 'standard' | 'glass' | 'layer' | 'checkbox' | 'radio'
  title: string
  secondTitle: string
  icon: string
  size: 'Mini' | 'Small' | 'Regular' | 'Large' | 'ExtraLarge'
  shape: 'Automatic' | 'Capsule' | 'RoundedRectangle' | 'Circle'
  isDefault: boolean
  enabled: boolean
  checked: boolean
  background: string
  textColor: string
  radius: number
  width: number
  height: number
}

export function macButtonCode(o: MacButton): CodeBlock[] {
  const action: [string, string][] = [
    ['target', 'self'],
    ['action', '@selector(buttonClicked:)'],
  ]
  const add = (name: string) => `[self.window.contentView addSubview:${name}];`
  const setup: string[] = []

  if (o.kind === 'radio') {
    setup.push(
      objcMessage('NSButton *first = [NSButton radioButton', [['WithTitle', objcString(o.title)], ...action]),
      objcMessage('NSButton *second = [NSButton radioButton', [['WithTitle', objcString(o.secondTitle)], ...action]),
      'first.state = NSControlStateValueOn;',
    )
    if (!o.enabled) setup.push('first.enabled = NO;', 'second.enabled = NO;')
    setup.push(
      '[first setFrameOrigin:NSMakePoint(20, 44)];',
      '[second setFrameOrigin:NSMakePoint(20, 20)];',
      add('first'),
      add('second'),
    )
  } else if (o.kind === 'checkbox') {
    setup.push(objcMessage('NSButton *button = [NSButton checkbox', [['WithTitle', objcString(o.title)], ...action]))
    if (o.checked) setup.push('button.state = NSControlStateValueOn;')
    if (!o.enabled) setup.push('button.enabled = NO;')
    setup.push('[button setFrameOrigin:NSMakePoint(20, 20)];', add('button'))
  } else {
    if (o.icon) {
      setup.push(
        objcMessage('NSImage *icon = [NSImage image', [
          ['WithSystemSymbolName', objcString(o.icon)],
          ['accessibilityDescription', objcString(o.title || iconLabel(o.icon))],
        ]),
      )
    }
    const args: [string, string][] = []
    if (o.title) args.push(['WithTitle', objcString(o.title)])
    if (o.icon) args.push([o.title ? 'image' : 'WithImage', 'icon'])
    setup.push(objcMessage('NSButton *button = [NSButton button', [...args, ...action]))

    if (o.kind === 'layer') {
      setup.push(
        'button.bordered = NO;',
        'button.wantsLayer = YES;',
        `button.layer.cornerRadius = ${o.radius};`,
        `button.layer.backgroundColor = ${colorCode('[NSColor colorWithSRGB', o.background)}.CGColor;`,
        `button.contentTintColor = ${colorCode('[NSColor colorWithSRGB', o.textColor)};`,
      )
    } else {
      if (o.kind === 'glass') {
        setup.push('button.bezelStyle = NSBezelStyleGlass;')
        if (o.shape !== 'Automatic') setup.push(`button.borderShape = NSControlBorderShape${o.shape};`)
      }
      if (o.size !== 'Regular') setup.push(`button.controlSize = NSControlSize${o.size};`)
    }
    if (o.isDefault) setup.push('button.keyEquivalent = @"\\r"; // la touche Entrée')
    if (!o.enabled) setup.push('button.enabled = NO;')
    if (o.kind === 'layer') setup.push(`button.frame = NSMakeRect(20, 20, ${o.width}, ${o.height});`)
    else setup.push('[button sizeToFit];', '[button setFrameOrigin:NSMakePoint(20, 20)];')
    setup.push(add('button'))
  }

  const log =
    o.kind === 'checkbox'
      ? 'NSLog(@"%@", sender.state == NSControlStateValueOn ? @"coché" : @"décoché");'
      : o.kind === 'radio'
        ? 'NSLog(@"Choix : %@", sender.title);'
        : 'NSLog(@"Clic");'
  return [
    { label: 'Créer et afficher', code: setup.join('\n') },
    { label: 'La méthode appelée au clic', code: `- (void)buttonClicked:(NSButton *)sender {\n    ${log}\n}` },
  ]
}

export interface IosButton {
  kind: 'plain' | 'gray' | 'tinted' | 'filled' | 'glass' | 'prominentGlass'
  title: string
  subtitle: string
  icon: string
  placement: 'Leading' | 'Trailing' | 'Top' | 'Bottom'
  corner: 'Dynamic' | 'Small' | 'Medium' | 'Large' | 'Capsule'
  size: 'Mini' | 'Small' | 'Medium' | 'Large'
  color: string | null
  loading: boolean
  enabled: boolean
}

export function iosButtonCode(o: IosButton): CodeBlock[] {
  const setup = [`UIButtonConfiguration *config = [UIButtonConfiguration ${o.kind}ButtonConfiguration];`]
  if (o.title) setup.push(`config.title = ${objcString(o.title)};`)
  if (o.subtitle) setup.push(`config.subtitle = ${objcString(o.subtitle)};`)
  if (o.icon) {
    setup.push(`config.image = [UIImage systemImageNamed:${objcString(o.icon)}];`)
    if (o.placement !== 'Leading') setup.push(`config.imagePlacement = NSDirectionalRectEdge${o.placement};`)
    if (o.title || o.subtitle) setup.push('config.imagePadding = 8;')
  }
  if (o.size !== 'Medium') setup.push(`config.buttonSize = UIButtonConfigurationSize${o.size};`)
  if (o.corner !== 'Dynamic') setup.push(`config.cornerStyle = UIButtonConfigurationCornerStyle${o.corner};`)
  if (o.color) {
    const filled = o.kind === 'filled' || o.kind === 'prominentGlass'
    setup.push(`config.base${filled ? 'Background' : 'Foreground'}Color = ${colorCode('[UIColor colorWith', o.color)};`)
  }
  if (o.loading) setup.push('config.showsActivityIndicator = YES;')
  setup.push('', 'UIButton *button = [UIButton buttonWithConfiguration:config primaryAction:nil];')
  if (!o.title && !o.subtitle && o.icon) setup.push(`button.accessibilityLabel = ${objcString(iconLabel(o.icon))};`)
  if (!o.enabled) setup.push('button.enabled = NO;')
  setup.push(
    objcMessage('[button add', [
      ['Target', 'self'],
      ['action', '@selector(buttonTapped:)'],
      ['forControlEvents', 'UIControlEventTouchUpInside'],
    ]),
    '',
    'button.translatesAutoresizingMaskIntoConstraints = NO;',
    '[self.view addSubview:button];',
    '[NSLayoutConstraint activateConstraints:@[',
    '    [button.centerXAnchor constraintEqualToAnchor:self.view.centerXAnchor],',
    '    [button.centerYAnchor constraintEqualToAnchor:self.view.centerYAnchor],',
    ']];',
  )
  return [
    { label: 'Dans viewDidLoad', code: setup.join('\n') },
    { label: 'La méthode appelée au toucher', code: '- (void)buttonTapped:(UIButton *)sender {\n    NSLog(@"Touché");\n}' },
  ]
}

export interface StackSettings {
  vertical: boolean
  alignment: 'start' | 'center' | 'end'
  distribution: 'GravityAreas' | 'Fill' | 'FillEqually' | 'EqualSpacing'
  spacing: number
  margin: number
}

export function stackAlignment(vertical: boolean, alignment: StackSettings['alignment']) {
  const names = vertical
    ? { start: 'Leading', center: 'CenterX', end: 'Trailing' }
    : { start: 'Top', center: 'CenterY', end: 'Bottom' }
  return `NSLayoutAttribute${names[alignment]}`
}

export function stackCode(o: StackSettings): CodeBlock[] {
  const lines = [
    'NSStackView *stack = [NSStackView stackViewWithViews:@[first, second, third]];',
    `stack.orientation = NSUserInterfaceLayoutOrientation${o.vertical ? 'Vertical' : 'Horizontal'};`,
    `stack.alignment = ${stackAlignment(o.vertical, o.alignment)};`,
    `stack.distribution = NSStackViewDistribution${o.distribution};`,
    `stack.spacing = ${o.spacing};`,
  ]
  if (o.margin) lines.push(`stack.edgeInsets = NSEdgeInsetsMake(${Array(4).fill(o.margin).join(', ')});`)
  if (o.distribution === 'Fill') {
    lines.push(
      '',
      "// second est la vue qui s'étire",
      objcMessage('[second set', [
        ['ContentHuggingPriority', '1'],
        ['forOrientation', `NSLayoutConstraintOrientation${o.vertical ? 'Vertical' : 'Horizontal'}`],
      ]),
    )
  }
  lines.push(
    '',
    'NSView *parent = self.window.contentView;',
    '[parent addSubview:stack];',
    '[NSLayoutConstraint activateConstraints:@[',
    ...['top', 'bottom', 'leading', 'trailing'].map((a) => `    [stack.${a}Anchor constraintEqualToAnchor:parent.${a}Anchor],`),
    ']];',
  )
  return [{ code: lines.join('\n') }]
}

export const STACK_PARENT = { width: 360, height: 240 }
export const STACK_VIEWS = [
  { name: 'first', width: 48, height: 24 },
  { name: 'second', width: 80, height: 40 },
  { name: 'third', width: 64, height: 32 },
]

export function stackLayout(o: StackSettings) {
  const [main, cross] = o.vertical ? (['height', 'width'] as const) : (['width', 'height'] as const)
  const sizes = STACK_VIEWS.map((v) => v[main])
  const gaps = o.spacing * (sizes.length - 1)
  const innerMain = STACK_PARENT[main] - 2 * o.margin
  const innerCross = STACK_PARENT[cross] - 2 * o.margin
  const free = innerMain - gaps - sizes.reduce((a, b) => a + b, 0)
  let gap = o.spacing
  if (o.distribution === 'Fill') sizes[1]! += free
  if (o.distribution === 'FillEqually') sizes.fill((innerMain - gaps) / sizes.length)
  if (o.distribution === 'EqualSpacing') gap += free / (sizes.length - 1)

  let position = o.margin
  return STACK_VIEWS.map((v, i) => {
    const slack = innerCross - v[cross]
    const across = o.margin + { start: 0, center: slack / 2, end: slack + o.margin }[o.alignment]
    const size = sizes[i]!
    const at = position
    position += size + gap
    return o.vertical
      ? { name: v.name, x: across, y: at, width: v.width, height: size }
      : { name: v.name, x: at, y: across, width: size, height: v.height }
  })
}

export type DateLocale = 'fr_FR' | 'en_US' | 'en_US_POSIX'

export function dateFormatCode(format: string, locale: DateLocale, utc: boolean): CodeBlock[] {
  const lines = ['NSDateFormatter *formatter = [[NSDateFormatter alloc] init];']
  lines.push(`formatter.locale = [NSLocale localeWithLocaleIdentifier:@"${locale}"];`)
  if (utc) lines.push('formatter.timeZone = [NSTimeZone timeZoneForSecondsFromGMT:0];')
  lines.push(`formatter.dateFormat = ${objcString(format)};`, '', 'NSString *text = [formatter stringFromDate:[NSDate date]];')
  return [{ code: lines.join('\n') }]
}
