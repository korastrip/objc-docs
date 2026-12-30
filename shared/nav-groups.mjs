export const NAV_GROUPS = {
  foundation: [
    ['Bases', ['nsobject', 'nslog', 'nserror', 'nsexception', 'nsnull', 'nsuuid', 'autoreleasepool']],
    ['Texte', ['nsstring', 'nsmutablestring', 'nscharacterset', 'nsregularexpression', 'nsdatadetector', 'nsscanner', 'nslocale']],
    ['Nombres et mesures', ['nsnumber', 'nsdecimalnumber', 'nsnumberformatter', 'nsrange', 'nsvalue', 'nsmeasurement', 'nsbytecountformatter']],
    ['Collections', ['nsarray', 'nsmutablearray', 'nsdictionary', 'nsmutabledictionary', 'nsset', 'nsorderedset', 'nscountedset', 'nsindexset', 'nsindexpath', 'nsenumerator', 'nssortdescriptor', 'nspredicate', 'nscache', 'nsmaptable']],
    ['Dates', ['nsdate', 'nsdateformatter', 'nscalendar', 'nsdatecomponents', 'nstimezone', 'nsdatecomponentsformatter', 'nsrelativedatetimeformatter']],
    ['Fichiers et données', ['fichiers', 'nsfilemanager', 'nsdirectoryenumerator', 'nsfilehandle', 'nsdata', 'nsmutabledata', 'nsuserdefaults', 'property-lists', 'nsjsonserialization', 'nskeyedarchiver', 'nsxmlparser', 'nsbundle']],
    ['Réseau', ['nsurl', 'nsurlcomponents', 'nsurlsession', 'nsurlrequest', 'nsurlresponse', 'nsurlsessionconfiguration']],
    ['Threads et temps', ['gcd', 'nsoperationqueue', 'nsthread', 'nslock', 'nstimer', 'nsrunloop', 'nsprogress']],
    ['Système et messages', ['nsnotification', 'nsprocessinfo', 'nstask', 'nspipe', 'nsapplescript', 'nsundomanager', 'nsuseractivity', 'nsinvocation', 'nsvaluetransformer', 'nsxpcconnection']],
  ],
  appkit: [
    ['Application', ['nsapplication', 'nsrunningapplication', 'nsworkspace', 'nsdocktile', 'nsdocument']],
    ['Fenêtres et réglages', ['nswindow', 'nswindowcontroller', 'fenetre-de-reglages', 'nspanel', 'nsalert', 'nspopover', 'nsopenpanel', 'nssavepanel', 'nsscreen']],
    ['Écrans et onglets', ['nsviewcontroller', 'nssplitviewcontroller', 'nssplitview', 'nstabviewcontroller', 'nstabview']],
    ['Mise en page', ['nsview', 'nsstackview', 'nsgridview', 'nslayoutconstraint', 'nslayoutguide', 'nsscrollview', 'nsbox', 'nsvisualeffectview', 'nsglasseffectview']],
    ['Menus et barres', ['nsmenu', 'nsmenuitem', 'nsstatusitem', 'nstoolbar', 'nstoolbaritem']],
    ['Boutons et choix', ['nsbutton', 'nscombobutton', 'nssegmentedcontrol', 'nsswitch', 'nspopupbutton', 'nscombobox', 'nsslider', 'nsstepper', 'nsdatepicker', 'nscolorwell', 'nslevelindicator', 'nsprogressindicator', 'nspathcontrol', 'nscontrol']],
    ['Champs et texte', ['nstextfield', 'nssecuretextfield', 'nssearchfield', 'nstokenfield', 'nstextview', 'nsattributedstring', 'nsparagraphstyle', 'nsfont', 'nsfontmanager', 'nslayoutmanager']],
    ['Listes', ['nstableview', 'nstablecellview', 'nsoutlineview', 'nscollectionview']],
    ['Souris et clavier', ['nsresponder', 'nsevent', 'nsgesturerecognizer', 'nstrackingarea', 'nscursor', 'nsdraggingsession']],
    ['Images et dessin', ['nsimage', 'nsimageview', 'nscolor', 'nsappearance', 'nsbezierpath', 'nsgradient', 'nsshadow', 'nsgraphicscontext', 'nsbitmapimagerep', 'nsanimationcontext']],
    ['Partage et système', ['nspasteboard', 'nssharingservicepicker', 'nsprintoperation', 'nssound', 'nsaccessibility']],
  ],
  uikit: [
    ['Application et système', ['uiapplication', 'uiwindow', 'uidevice', 'uiscreen', 'uitraitcollection', 'uipasteboard']],
    ['Écrans', ['uiviewcontroller', 'uinavigationcontroller', 'uitabbarcontroller', 'uisplitviewcontroller', 'uipageviewcontroller', 'uisheetpresentationcontroller', 'uialertcontroller', 'uiactivityviewcontroller', 'uidocumentpickerviewcontroller']],
    ['Barres et menus', ['uibarbuttonitem', 'uitoolbar', 'uisearchcontroller', 'uimenu']],
    ['Mise en page', ['uiview', 'uistackview', 'uiscrollview', 'uivisualeffectview']],
    ['Boutons et choix', ['uibutton', 'uiswitch', 'uisegmentedcontrol', 'uislider', 'uistepper', 'uidatepicker', 'uipickerview', 'uiprogressview', 'uiactivityindicatorview', 'uicontrol']],
    ['Texte', ['uilabel', 'uitextfield', 'uitextview', 'uifont']],
    ['Listes', ['uitableview', 'uitableviewcell', 'uitableviewcontroller', 'uirefreshcontrol', 'uicollectionview', 'uicollectionviewlayout', 'uidiffabledatasource']],
    ['Toucher', ['uigesturerecognizer', 'uiresponder', 'uifeedbackgenerator']],
    ['Images et dessin', ['uiimage', 'uiimageview', 'uicolor', 'uibezierpath', 'uiviewpropertyanimator']],
  ],
  frameworks: [
    ['Données', ['coredata', 'keychain', 'uttype', 'oslog']],
    ['Système', ['usernotifications', 'servicemanagement', 'localauthentication', 'corebluetooth', 'network']],
    ['Médias', ['avfoundation', 'phpicker', 'webkit']],
    ['Cartes', ['corelocation', 'mapkit']],
    ['Dessin et animation', ['calayer', 'caanimation', 'coregraphics']],
  ],
}

const slug = (path) => path.split('/').pop()

export function groupNavigation(sections) {
  return sections.map((section) => {
    const groups = NAV_GROUPS[section.path.slice(1)]
    if (!groups || !section.children) return section
    const pages = new Map(section.children.filter((p) => p.path !== section.path).map((p) => [slug(p.path), p]))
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
