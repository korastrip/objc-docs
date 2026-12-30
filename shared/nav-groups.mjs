export const NAV_GROUPS = {
  foundation: [
    ['Bases', ['nsobject', 'nslog', 'nserror', 'nsexception', 'nsassert', 'nsnull', 'nsuuid', 'autoreleasepool']],
    ['Texte', ['nsstring', 'nsmutablestring', 'nscharacterset', 'nsregularexpression', 'nsdatadetector', 'nsscanner', 'nslocale', 'nslistformatter', 'nsformatter']],
    ['Nombres et mesures', ['nsnumber', 'nsdecimalnumber', 'nsnumberformatter', 'nsrange', 'nsvalue', 'nsmeasurement', 'nsbytecountformatter']],
    ['Collections', ['nsarray', 'nsmutablearray', 'nsdictionary', 'nsmutabledictionary', 'nsset', 'nsorderedset', 'nscountedset', 'nsindexset', 'nsindexpath', 'nsenumerator', 'nssortdescriptor', 'nspredicate', 'nscompoundpredicate', 'nsorderedcollectiondifference', 'nscache', 'nsmaptable', 'nspointerarray']],
    ['Dates', ['nsdate', 'nsdateformatter', 'nscalendar', 'nsdatecomponents', 'nstimezone', 'nsdatecomponentsformatter', 'nsrelativedatetimeformatter', 'nsiso8601dateformatter', 'nsdateinterval']],
    ['Fichiers et données', ['fichiers', 'nsfilemanager', 'nsdirectoryenumerator', 'nsfilecoordinator', 'nsfilehandle', 'nsstream', 'nsmetadataquery', 'nsdata', 'nsmutabledata', 'nsuserdefaults', 'property-lists', 'nsjsonserialization', 'nskeyedarchiver', 'nsxmlparser', 'nsbundle']],
    ['Réseau', ['nsurl', 'nsurlcomponents', 'nsurlsession', 'nsurlrequest', 'nsurlresponse', 'nsurlsessionconfiguration', 'nsurlcache', 'nsurlauthenticationchallenge', 'nsurlsessionwebsockettask']],
    ['Threads et temps', ['gcd', 'nsoperationqueue', 'nsthread', 'nslock', 'nstimer', 'nsrunloop', 'nsprogress']],
    ['Système et messages', ['nsnotification', 'nsdistributednotificationcenter', 'nsprocessinfo', 'nstask', 'nspipe', 'nsapplescript', 'nsundomanager', 'nsuseractivity', 'nsitemprovider', 'nsinvocation', 'nsvaluetransformer', 'nsxpcconnection']],
  ],
  appkit: [
    ['Application', ['nsapplication', 'nsrunningapplication', 'nsworkspace', 'nsdocktile', 'nsdocument']],
    ['Fenêtres et réglages', ['nswindow', 'nswindowcontroller', 'nswindowtabgroup', 'nstitlebaraccessoryviewcontroller', 'fenetre-de-reglages', 'nspanel', 'nsalert', 'nspopover', 'nsopenpanel', 'nssavepanel', 'nsscreen']],
    ['Écrans et onglets', ['nsviewcontroller', 'nsnib', 'nsarraycontroller', 'nssplitviewcontroller', 'nssplitview', 'nstabviewcontroller', 'nstabview']],
    ['Mise en page', ['nsview', 'nsstackview', 'nsgridview', 'nslayoutconstraint', 'nslayoutguide', 'nsscrollview', 'nsbox', 'nsvisualeffectview', 'nsglasseffectview']],
    ['Menus et barres', ['nsmenu', 'nsmenuitem', 'nsstatusitem', 'nstoolbar', 'nstoolbaritem']],
    ['Boutons et choix', ['nsbutton', 'nscombobutton', 'nssegmentedcontrol', 'nsswitch', 'nspopupbutton', 'nscombobox', 'nsslider', 'nsstepper', 'nsdatepicker', 'nscolorwell', 'nslevelindicator', 'nsprogressindicator', 'nspathcontrol', 'nscontrol']],
    ['Champs et texte', ['nstextfield', 'nssecuretextfield', 'nssearchfield', 'nstokenfield', 'nstextview', 'nsattributedstring', 'nsparagraphstyle', 'nstextattachment', 'nstextfinder', 'nsfont', 'nsfontdescriptor', 'nsfontmanager', 'nslayoutmanager']],
    ['Listes', ['nstableview', 'nstablecellview', 'nsoutlineview', 'nscollectionview', 'nsbrowser']],
    ['Souris et clavier', ['nsresponder', 'nsevent', 'nsgesturerecognizer', 'nstrackingarea', 'nscursor', 'nshapticfeedbackmanager', 'nsdraggingsession']],
    ['Images et dessin', ['nsimage', 'nsimageview', 'nscolor', 'nscolorsampler', 'nsappearance', 'nsbezierpath', 'nsgradient', 'nsshadow', 'nsgraphicscontext', 'nsbitmapimagerep', 'nsanimationcontext']],
    ['Partage et système', ['nspasteboard', 'nspasteboarditem', 'nssharingservicepicker', 'nsprintoperation', 'nssound', 'nsaccessibility']],
  ],
  uikit: [
    ['Application et système', ['uiapplication', 'uiwindow', 'uidevice', 'uiscreen', 'uitraitcollection', 'uipasteboard', 'uiapplicationshortcutitem', 'uiaccessibility']],
    ['Écrans', ['uiviewcontroller', 'uinib', 'uinavigationcontroller', 'uitabbarcontroller', 'uisplitviewcontroller', 'uipageviewcontroller', 'uisheetpresentationcontroller', 'uipopoverpresentationcontroller', 'uicontentunavailableconfiguration', 'uialertcontroller', 'uiactivityviewcontroller', 'uidocumentpickerviewcontroller']],
    ['Barres et menus', ['uibarbuttonitem', 'uitoolbar', 'uisearchcontroller', 'uimenu', 'uieditmenuinteraction', 'uibarappearance']],
    ['Mise en page', ['uiview', 'uistackview', 'uiscrollview', 'uikeyboardlayoutguide', 'uivisualeffectview']],
    ['Boutons et choix', ['uibutton', 'uiswitch', 'uisegmentedcontrol', 'uislider', 'uistepper', 'uidatepicker', 'uicalendarview', 'uipickerview', 'uicolorpickerviewcontroller', 'uiprogressview', 'uiactivityindicatorview', 'uicontrol']],
    ['Texte', ['uilabel', 'uitextfield', 'uitextview', 'uifont']],
    ['Listes', ['uitableview', 'uitableviewcell', 'uitableviewcontroller', 'uicontextualaction', 'uirefreshcontrol', 'uicollectionview', 'uicollectionviewlayout', 'uidiffabledatasource']],
    ['Toucher et clavier', ['uigesturerecognizer', 'uiresponder', 'uikeycommand', 'uidraginteraction', 'uifeedbackgenerator']],
    ['Images et dessin', ['uiimage', 'uiimageview', 'uiimagepickercontroller', 'uicolor', 'uibezierpath', 'uiviewpropertyanimator', 'uidynamicanimator']],
  ],
  frameworks: [
    ['Données', ['coredata', 'keychain', 'commoncrypto', 'uttype', 'oslog']],
    ['Système', ['usernotifications', 'servicemanagement', 'localauthentication', 'corebluetooth', 'network', 'eventkit']],
    ['Médias', ['avfoundation', 'avcapturesession', 'phpicker', 'webkit', 'pdfkit', 'quicklook']],
    ['Cartes', ['corelocation', 'mapkit']],
    ['Dessin et animation', ['calayer', 'caanimation', 'coregraphics', 'coreimage']],
  ],
}

// Nuxt Content prend « nsindexset » pour l'index d'un dossier et l'emballe dans un groupe
const unwrap = (item) => (item.children?.length === 1 && item.children[0].path === item.path ? item.children[0] : item)

const slug = (path) => path.split('/').pop()

export function groupNavigation(sections) {
  return sections.map((section) => {
    const groups = NAV_GROUPS[section.path.slice(1)]
    if (!groups || !section.children) return section
    const pages = new Map(section.children.map(unwrap).filter((p) => p.path !== section.path).map((p) => [slug(p.path), p]))
    const children = section.children.filter((p) => p.path === section.path)
    for (const [title, slugs] of groups) {
      const items = slugs.filter((s) => pages.has(s)).map((s) => pages.get(s))
      slugs.forEach((s) => pages.delete(s))
      if (items.length) children.push({ title, path: `${section.path}#${title}`, page: false, collapsed: true, children: items })
    }
    return { ...section, children: [...children, ...pages.values()] }
  })
}

export function flattenNavigation(items) {
  return items.flatMap((item) => (item.children?.length ? flattenNavigation(item.children) : [item]))
}
