# objc-docs

Documentation Objective-C en français, construite à partir de mes notes quiet.md. Nuxt 4 + Nuxt Content 3, design inspiré de clerk.com/docs, thème clair et sombre.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm generate     # site statique dans .output/public
```

## Sections

| Dossier | Section |
| --- | --- |
| `content/1.langage` | Bases, classes, protocols, blocks… |
| `content/2.foundation` | NSString, NSArray, NSLog, fichiers… |
| `content/3.appkit` | Apps macOS |
| `content/4.iobluetooth` | Bluetooth classique sur Mac |
| `content/5.uikit` | Apps iOS |
| `content/6.c` | Bibliothèques C (sqlite3) |
| `content/7.langage-c` | Langage C (pointeurs, chaînes, malloc, printf, fichiers…) |
| `content/8.outils` | Outils interactifs (couleur, arrondi, bouton…) |
| `content/9.frameworks` | CoreBluetooth, notifications, trousseau, son, web… |

Le préfixe numérique (`03.nsstring.md`) fixe l'ordre dans la sidebar et disparaît de l'URL (`/foundation/nsstring`). Foundation, AppKit, UIKit et Autres frameworks sont rangés par thème dans `shared/nav-groups.mjs` : une nouvelle page s'ajoute dans un groupe, sinon elle s'affiche en bas de sa section.

## Écrire une page

~~~markdown
---
title: "NSString"
description: "Une phrase, affichée sous le titre et dans la recherche."
keywords: ["chaîne", "chaine", "texte", "string"]
---

### `length`

```objc decl
@property (readonly) NSUInteger length;
```

::param{name="index" type="NSUInteger"}
Description du paramètre.
::

::returns{type="NSUInteger"}
Ce que contient la valeur renvoyée.
::

```objc
NSUInteger n = [@"salut" length]; // 5
```

::callout{type="warning"}
`info`, `warning` ou `tip`.
::
~~~

`keywords` alimente la recherche : mets-y les mots qu'on taperait pour trouver la page.

### Exemple ou déclaration

Un mot après la langue dit au lecteur quoi faire du bloc. Sans mot, c'est un exemple.

| Bloc | Affiché comme | Pour |
| --- | --- | --- |
| ` ```objc ` | Exemple | du code à écrire dans son projet |
| ` ```objc decl ` | Déclaration | une signature d'Apple ou du C, à lire |
| ` ```objc forme ` | Forme générale | un modèle avec des noms à remplacer |
| ` ```objc faux ` | À ne pas faire | du code qui ne compile pas, plante ou se trompe |
| ` ```text ` | Résultat | ce que le programme affiche |

Avec un nom de fichier, le mot vient après : ` ```objc [Book.h] forme `. Une `@property` ou une méthode que le lecteur déclare dans **sa** classe est un exemple, pas une déclaration. Une signature et son utilisation vont dans deux blocs séparés.

Les exemples ont un cadre et un bouton de copie. Les déclarations et les formes générales n'en ont pas.

### Outils interactifs

Un outil est un composant de `app/components/content` (ses réglages dans `ToolPanel`, son code généré dans `app/utils`), posé dans une page avec `::hex-color` puis `::`. Il a sa page dans `content/8.outils` et apparaît aussi dans la page de la classe concernée.

## Recherche

`shared/search-core.mjs` est utilisé par le site (⌘K) et par le serveur MCP. La recherche est floue (fautes de frappe, accents, CamelCase découpé : « string » trouve `NSString`), avec un repli phonétique (« tablo » → tableau) et des synonymes français (« dico » → NSDictionary, « bdd » → sqlite3) définis dans `SYNONYMS`.

Sur le site, une page souvent ouverte remonte un peu entre des résultats proches. Les visites sont comptées dans le navigateur (`localStorage`, clé `visits`) et perdent la moitié de leur poids en 14 jours. Le bonus est plafonné à 20 % et le nom exact d'une page reste premier. Le serveur MCP ne s'en sert pas.

## Serveur MCP

```bash
claude mcp add objc-docs -- node ~/IdeaProjects/objc-docs/mcp/server.mjs
pnpm mcp --search "nsstrng lenght"   # tester la recherche sans IA
```

Outils : `search_docs`, `read_page`, `list_pages`. Le serveur lit directement `content/` : pas besoin de rebuild après une modification. `OBJC_DOCS_URL` change l'adresse des liens renvoyés (par défaut `http://localhost:3000`).

## Déployer sur OrbStack

```bash
pnpm docker
```

Génère le site statique puis reconstruit le conteneur `objc-docs`. L'image part de `scratch` et ne contient que le binaire `busybox` (son `httpd`) et le dossier `.output/public` (environ 15 Mo en tout).

Le conteneur rejoint le réseau `forgejo_default` et n'ouvre aucun port : c'est le Caddy de `~/forgejo` qui sert `docs.d3ller.moe` (bloc `{$DOCS_DOMAIN}` du `Caddyfile`, certificat mkcert dans `caddy/certs`). Sur un VPS, mettre une adresse e-mail dans `DOCS_TLS` pour passer à Let's Encrypt.

En local, il faut une ligne `127.0.0.1 docs.d3ller.moe` dans `/etc/hosts`.
