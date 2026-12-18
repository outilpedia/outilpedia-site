---
layout: ../../layouts/Article.astro
title: "Comment accélérer un site WordPress en 2027 : 10 actions simples, sans coder"
seoTitle: "Accélérer un site WordPress : 10 actions sans coder (2027)"
description: "Site WordPress lent ? 10 actions classées par effet, avec nos mesures : 2 200 Ko réduits à 77 Ko par image, et un affichage passé de 6 à 1,6 seconde."
category: creer-son-site
date: 2026-12-05
updated: 2026-12-18
draft: false
---

Un site lent perd des visiteurs avant même qu'ils aient lu une ligne, et Google le sait : la vitesse fait partie des signaux qu'il observe. La bonne nouvelle, c'est qu'un site WordPress se rend rapide **sans écrire une ligne de code**. Voici les 10 actions qui comptent vraiment, **classées par ordre d'efficacité** : commencez par le haut de la liste.

**Si vous ne faites que deux choses aujourd'hui : activez un cache et réduisez vos images.** Sur notre propre site, adapter la taille de nos images a fait passer l'affichage de la page d'accueil de **6 secondes à 1,6 seconde**. Nos mesures sont à l'étape 3.

## Le résumé : par où commencer

| N° | Action | Effet sur la vitesse | Difficulté | Coût |
|---|---|---|---|---|
| 1 | Mesurer avant de toucher à quoi que ce soit | — | Très facile | Gratuit |
| 2 | Activer un cache de pages | Très fort | Facile | Gratuit |
| 3 | Alléger les images (WebP, bonne taille) | Très fort | Facile | Gratuit |
| 4 | Passer à une version récente de PHP | Fort | Facile | Gratuit |
| 5 | Choisir un thème léger | Fort | Moyenne | Gratuit |
| 6 | Faire le tri dans les extensions | Moyen à fort | Facile | Gratuit |
| 7 | Ajouter un CDN | Moyen | Facile | Souvent gratuit |
| 8 | Charger les vidéos et les images au bon moment | Moyen | Facile | Gratuit |
| 9 | Nettoyer la base de données | Faible à moyen | Facile | Gratuit |
| 10 | Changer d'hébergement si le serveur est trop faible | Très fort | Moyenne | Dès ~11 $ par mois |

**La règle d'or :** une modification à la fois, puis on mesure. Sinon, impossible de savoir ce qui a aidé ou ce qui a cassé.

<div class="note">
<p>🎁 <strong>Guide gratuit :</strong> la check-list sécurité WordPress en 25 points. Avant de modifier votre site, assurez-vous qu'il est sauvegardé et protégé.</p>
<p><a class="btn" href="https://outilpedia.gumroad.com/l/check-list-securite-wordpress" target="_blank" rel="noopener">Recevoir la check-list gratuite →</a></p>
</div>

<figure class="video">
<div class="video-frame" data-yt="KJQHbuSp_6g"><a class="video-play" href="https://www.youtube.com/watch?v=KJQHbuSp_6g" title="Lire la vidéo" aria-label="Lire la vidéo : Site WordPress lent ? 5 réglages gratuits pour l'accélérer (sans coder)"><img src="https://i.ytimg.com/vi/KJQHbuSp_6g/hqdefault.jpg" alt="Site WordPress lent ? 5 réglages gratuits pour l'accélérer (sans coder)" loading="lazy" decoding="async" width="480" height="360"><span class="video-btn" aria-hidden="true"></span></a></div>
<figcaption>En vidéo : Site WordPress lent ? 5 réglages gratuits pour l'accélérer (sans coder)</figcaption>
</figure>

## 1. Mesurer d'abord (5 minutes)

Ouvrez **PageSpeed Insights** (l'outil gratuit de Google) et testez votre page d'accueil, puis un article. Regardez surtout la version **mobile** et ces trois indicateurs, les « Core Web Vitals » :

- **LCP** (affichage du contenu principal) : bon en dessous de **2,5 secondes** ;
- **INP** (réaction aux clics) : bon en dessous de **200 millisecondes** ;
- **CLS** (éléments qui bougent pendant le chargement) : bon en dessous de **0,1**.

Notez les chiffres. Ne vous focalisez pas sur la note sur 100 : un site avec 75 sur mobile peut être très agréable à utiliser. Ce qui compte, c'est que les trois indicateurs soient au vert.

Avant toute modification, **faites une sauvegarde complète** (avec UpdraftPlus ou l'outil de votre hébergeur).

## 2. Activer un cache de pages

Sans cache, WordPress reconstruit chaque page à chaque visite : il interroge la base de données, assemble le thème et les extensions, puis envoie le résultat. Avec un cache, la page est préparée une fois et servie toute prête. C'est **le réglage qui a le plus d'effet**, et il est gratuit.

- **Chez Cloudways** : l'extension **Breeze**, conçue pour ses serveurs.
- **Sur un serveur LiteSpeed** (fréquent en hébergement mutualisé, dont Hostinger) : **LiteSpeed Cache**.
- **Ailleurs** : **WP Rocket** (payant, très simple) ou une extension gratuite comme WP Super Cache.

N'installez **qu'une seule** extension de cache. Deux caches en même temps se gênent. Notre liste des [meilleures extensions WordPress](/articles/meilleures-extensions-wordpress/) détaille ces choix.

## 3. Alléger les images

Sur la plupart des sites lents, ce sont les images qui pèsent le plus lourd. Trois réflexes :

1. **Redimensionner avant d'envoyer** : une photo de 4 000 pixels de large n'a rien à faire sur un site. 1 600 pixels suffisent pour une image en pleine largeur, 800 à 1 200 pour une image dans un article.
2. **Convertir au format WebP**, bien plus léger que le JPEG, à qualité égale. L'extension gratuite **Converter for Media** le fait automatiquement pour toutes vos images.
3. **Compresser** : Imagify ou ShortPixel réduisent encore le poids (avec un quota gratuit chaque mois).

### Nos mesures : ce que l'on gagne vraiment

Nous avons pris 3 de nos propres images (deux miniatures et un fond de vidéo, de 1 672 à 1 920 pixels de large) et mesuré leur poids moyen à chaque étape :

| Version de l'image | Poids moyen | Par rapport à l'original |
|---|---|---|
| PNG d'origine | 2 200 Ko | — |
| Convertie en JPEG, même taille | 236 Ko | 9 fois plus légère |
| Convertie en WebP, même taille | 120 Ko | 18 fois plus légère |
| WebP, réduite à 1 200 pixels | 77 Ko | 29 fois plus légère |
| WebP, réduite à 800 pixels (téléphone) | 47 Ko | 47 fois plus légère |

*Mesure faite le 18 décembre 2026, qualité 85 pour le JPEG et 80 pour le WebP. Vos résultats dépendront de vos images : une photo déjà en JPEG gagnera moins qu'un PNG.*

**Le coupable le plus fréquent est donc le PNG.** Gardez ce format pour les logos et les captures d'écran avec du texte, jamais pour une photo.

**Le résultat sur un vrai site :** l'image d'accueil d'Outilpedia pesait 140 Ko en 1 200 pixels, même sur téléphone. Nous avons ajouté une version de 800 pixels à 60 Ko. Dans notre navigateur, le contenu principal s'affichait en 6 secondes avant, et en 1,6 seconde après. Outilpedia n'est pas sous WordPress, mais la règle est la même : **c'est la grande image du haut de page qu'il faut traiter en premier**. WordPress crée déjà plusieurs tailles de chaque image : vérifiez que votre thème utilise la bonne.

## 4. Passer à une version récente de PHP

PHP est le langage qui fait tourner WordPress sur le serveur. Les versions récentes sont nettement plus rapides et reçoivent encore des correctifs de sécurité. WordPress recommande aujourd'hui **PHP 8.3 ou plus récent**. Si votre hébergeur le propose, prenez directement **PHP 8.4**, la version que l'équipe Hébergement de WordPress conseille pour les sites en ligne.

| Votre version | Que faire |
|---|---|
| 7.4 à 8.1 | Plus aucun correctif de sécurité : changez dès que possible |
| 8.2 | Correctifs de sécurité jusqu'au **31 décembre 2026** : changez maintenant |
| 8.3 | Correctifs de sécurité jusqu'à fin 2027 : correct |
| 8.4 ou 8.5 | À jour : 8.4 est le choix le plus sûr pour vos extensions |

Où le changer : dans le panneau de votre hébergeur (cPanel, hPanel, ou les réglages du serveur chez Cloudways). Dans WordPress, **Outils › Santé du site** vous indique la version utilisée et vous alerte si elle est trop ancienne.

Faites ce changement **après une sauvegarde**, puis vérifiez que tout fonctionne : une très vieille extension peut ne pas supporter une version récente. Si c'est le cas, c'est souvent le signe qu'il faut la remplacer.

## 5. Choisir un thème léger

Certains thèmes « tout-en-un », achetés sur des places de marché, chargent des dizaines de fichiers sur chaque page, même ceux que vous n'utilisez pas. Les thèmes légers comme **Astra**, **Kadence** ou **GeneratePress** sont pensés pour la vitesse et suffisent pour la grande majorité des sites, avec l'éditeur de blocs de WordPress. Notre comparatif des [thèmes WordPress légers](/articles/theme-wordpress-leger/) vous aide à choisir.

Changer de thème est une opération plus lourde : testez d'abord sur une **copie de votre site** (beaucoup d'hébergeurs proposent un « site de test » ou « staging » en un clic, c'est le cas de Cloudways).

## 6. Faire le tri dans les extensions

Ce n'est pas le nombre d'extensions qui ralentit un site, c'est leur qualité. Une seule extension mal faite peut peser plus lourd que dix extensions bien codées.

- **Supprimez** celles que vous n'utilisez plus (une extension désactivée reste sur le serveur, avec ses failles).
- **Évitez les doublons** : deux extensions de cache, de sécurité ou de SEO.
- **Méfiez-vous des gros constructeurs de pages** si vous n'en avez pas besoin.
- Pour repérer une extension gourmande, désactivez-les une à une **sur la copie de test** et refaites la mesure.

## 7. Ajouter un CDN

Un CDN copie vos fichiers (images, styles, scripts) sur des serveurs répartis dans le monde. Un visiteur de Montréal, de Bruxelles ou de Dakar les reçoit depuis un serveur proche de chez lui. C'est particulièrement utile pour un site francophone qui vise plusieurs pays.

**Cloudflare** propose une offre gratuite. Chez Cloudways, un CDN est proposé en option directement depuis le panneau de gestion.

## 8. Charger les éléments au bon moment

- **Images** : WordPress charge déjà en « différé » (lazy loading) les images situées plus bas dans la page. Gardez simplement la **première image visible** en chargement normal : c'est souvent elle qui compte pour le LCP.
- **Vidéos YouTube** : un lecteur YouTube intégré charge beaucoup de fichiers, même si personne ne clique. Préférez une **miniature cliquable** qui ne charge le lecteur qu'au clic. WP Rocket et plusieurs extensions de cache proposent cette option.
- **Polices** : limitez-vous à deux polices et quelques épaisseurs. Chaque variante est un fichier de plus à télécharger.

## 9. Nettoyer la base de données

Avec le temps, la base de données accumule des révisions d'articles, des brouillons automatiques, du spam et des données laissées par d'anciennes extensions. Des extensions comme **WP-Optimize** la nettoient en quelques clics (après une sauvegarde, toujours). L'effet est surtout visible sur les sites anciens ou très gros, et dans l'administration.

<div class="note">
<p>📘 <strong>Vous voulez un site WordPress rapide et sécurisé, sans coder ?</strong> Notre guide pas à pas : hébergement sans piège, thème léger, extensions indispensables, vitesse, sécurité et sauvegardes. 23 pages, check-list et plan sur 14 jours.</p>
<p><a class="btn" href="/formation-site-wordpress/">Découvrir le guide (29 €) →</a></p>
</div>

## 10. Si rien n'y fait : c'est l'hébergement

C'est la conclusion la plus fréquente, et celle que l'on repousse le plus. Vous avez activé le cache, allégé les images, changé de version de PHP, et le site met toujours plusieurs secondes à répondre ? Regardez dans PageSpeed Insights la ligne **« Temps de réponse initial du serveur »** (TTFB). S'il dépasse régulièrement **une seconde**, le serveur est trop faible ou trop chargé, et aucune extension ne pourra le compenser.

C'est typique des **hébergements mutualisés très bon marché** : des centaines de sites partagent la même machine, et votre site ralentit quand un voisin reçoit beaucoup de visites.

La solution est de passer à un **hébergement cloud géré**, comme **Cloudways** : un serveur dont les ressources sont réservées à vos sites, avec le cache, les sauvegardes automatiques, le certificat SSL et un site de test inclus, sans avoir à gérer le serveur vous-même. Et la migration de votre site existant est gratuite. Nous l'expliquons en détail dans notre [avis sur Cloudways](/articles/avis-cloudways/) et dans notre comparatif [hébergement mutualisé ou cloud](/articles/hebergement-wordpress-mutualise-ou-cloud/).

<p><a class="btn" href="/go/cloudways/accelerer-site-wordpress-texte" rel="sponsored nofollow" target="_blank">Tester Cloudways gratuitement (5 jours, sans carte) →</a></p>

## Les erreurs qui ralentissent au lieu d'accélérer

- **Empiler les extensions « d'optimisation »** : deux caches, plus une extension de minification, plus une autre de « vitesse »… Elles se contredisent et cassent parfois l'affichage.
- **Tout cocher dans les réglages du cache** : les options avancées (combiner ou retarder les scripts) peuvent casser un menu ou un formulaire. Activez-les une par une et vérifiez le site à chaque fois.
- **Chercher le 100 sur 100** au lieu de regarder les Core Web Vitals et le ressenti réel sur mobile.
- **Modifier le site en direct** sans sauvegarde ni copie de test.

## Questions fréquentes

### Combien de temps doit mettre un site à charger ?

Visez un contenu principal affiché en moins de **2,5 secondes** sur mobile (le seuil « bon » du LCP selon Google). En dessous de 2 secondes, la plupart des visiteurs ne remarquent plus la lenteur.

### Un site lent est-il pénalisé par Google ?

La vitesse fait partie des signaux de l'expérience de page que Google prend en compte, mais la qualité du contenu reste le critère principal. Un site rapide n'arrive pas premier grâce à sa vitesse seule, mais un site très lent perd des visiteurs, et donc des ventes.

### Faut-il payer WP Rocket ?

Pas si votre hébergeur fournit déjà une bonne extension de cache (Breeze chez Cloudways, LiteSpeed Cache sur les serveurs LiteSpeed). WP Rocket est surtout utile quand l'hébergeur ne propose rien, ou si vous voulez tout régler en quelques cases.

### Mon site est rapide sur ordinateur mais lent sur téléphone : pourquoi ?

Les téléphones ont des processeurs moins puissants et des connexions plus variables. PageSpeed Insights simule même un téléphone moyen sur une connexion lente. Les images trop lourdes et les scripts (vidéos intégrées, publicités, outils de chat) sont presque toujours en cause.

## Notre recommandation

Dans l'ordre : **mesurez**, activez **le cache de votre hébergeur**, passez vos **images en WebP**, mettez **PHP à jour**, puis faites le tri dans **le thème et les extensions**. Ces cinq étapes, gratuites, règlent la majorité des sites lents.

Si le temps de réponse du serveur reste élevé après tout ça, inutile de chercher plus loin : c'est l'hébergement. Un cloud géré comme **Cloudways** se teste gratuitement pendant 5 jours, sans carte bancaire, le temps de comparer la vitesse de votre site avant et après.

<p class="small">Informations vérifiées en décembre 2026 (recommandations officielles de WordPress.org, seuils des Core Web Vitals publiés par Google, pages des extensions) ; les outils et les prix peuvent évoluer. Certains liens de cette page sont des liens partenaires : si vous vous abonnez, nous touchons une commission, sans surcoût pour vous. <a href="/mention-affiliation/">En savoir plus</a>.</p>

## À lire aussi

- [Thème WordPress léger : lequel choisir en 2027 ?](/articles/theme-wordpress-leger/)
- [Les meilleures extensions WordPress en 2027](/articles/meilleures-extensions-wordpress/)
- [Hébergement WordPress : mutualisé ou cloud, lequel choisir ?](/articles/hebergement-wordpress-mutualise-ou-cloud/)
- [Avis Cloudways : notre test complet](/articles/avis-cloudways/)
- [Serveur cloud dédié ou mutualisé pour WordPress](/articles/serveur-cloud-wordpress/)
- [Google Search Console pour débutants](/articles/google-search-console-debutant/)
