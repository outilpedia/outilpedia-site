---
layout: ../../layouts/Article.astro
title: "Tuto Cloudways : installer WordPress pas à pas (débutant, 2027)"
seoTitle: "Tuto Cloudways : installer WordPress pas à pas (2027)"
description: "Installer WordPress sur Cloudways en 15 minutes : créer le serveur, relier votre nom de domaine, activer le HTTPS gratuit et les bons réglages de départ. Guide pas à pas pour débutant."
category: creer-son-site
date: 2026-12-15
draft: false
methode: documente
---

Cloudways permet d'avoir un site WordPress rapide sur un vrai serveur cloud, **sans savoir administrer un serveur**. L'installation tient en quatre étapes : créer le serveur, ouvrir WordPress, relier votre nom de domaine, puis activer le HTTPS. Comptez environ 15 minutes, plus le temps que votre nom de domaine se mette à jour.

Ce guide suit l'ordre exact à respecter. Si vous hésitez encore entre Cloudways et un hébergement classique, lisez d'abord notre [avis complet sur Cloudways](/articles/avis-cloudways/) ou notre comparatif [Cloudways ou o2switch](/articles/cloudways-ou-o2switch/).

<figure class="video">
<div class="video-frame" data-yt="1LYv-WURBrY"><a class="video-play" href="https://www.youtube.com/watch?v=1LYv-WURBrY" title="Lire la vidéo" aria-label="Lire la vidéo : Créer un site WordPress ultra rapide en 15 minutes"><img src="https://i.ytimg.com/vi/1LYv-WURBrY/hqdefault.jpg" alt="Créer un site WordPress ultra rapide en 15 minutes" loading="lazy" decoding="async" width="480" height="360"><span class="video-btn" aria-hidden="true"></span></a></div>
<figcaption>En vidéo : Créer un site WordPress ultra rapide en 15 minutes</figcaption>
</figure>

## Ce qu'il vous faut avant de commencer

- **Un nom de domaine** (par exemple monsite.fr), acheté chez un registraire. Cloudways n'en vend pas.
- **Une adresse e-mail** pour créer le compte.
- **15 minutes**, et l'accès à l'espace client de votre registraire (pour modifier les DNS).

Pas besoin de carte bancaire pour commencer : Cloudways propose un **essai gratuit de 5 jours**. Vous ajouterez un moyen de paiement seulement si vous gardez le serveur.

<p><a class="btn" href="/go/cloudways/tuto-cloudways-haut" rel="sponsored nofollow" target="_blank">Démarrer l'essai gratuit Cloudways →</a></p>

## Étape 1 : créer votre compte et votre serveur

1. Créez votre compte Cloudways et confirmez votre adresse e-mail.
2. Cliquez sur **« Launch »** (lancer un serveur) et choisissez l'application **WordPress** (la version simple, sans WooCommerce, sauf si vous ouvrez une boutique).
3. Donnez un nom à l'application (le nom de votre site) et au serveur (par exemple « serveur-principal »).
4. Choisissez le **fournisseur** : **DigitalOcean** est le choix le plus simple pour débuter.
5. Choisissez la **taille du serveur** : le plus petit (environ 1 Go de mémoire) suffit pour un premier site. Vous pourrez l'agrandir plus tard en quelques clics, sans réinstaller.
6. Choisissez la **localisation** la plus proche de vos visiteurs : pour un public francophone en Europe, **Francfort**, **Amsterdam** ou **Londres** (selon les régions proposées par le fournisseur choisi).
7. Cliquez sur **« Launch Now »**.

Le serveur se prépare en quelques minutes. Le prix s'affiche avant de valider : à partir de 14 $ par mois pour le plus petit serveur DigitalOcean (relevé en décembre 2026), facturé à l'usage, sans engagement.

## Étape 2 : ouvrir WordPress

Une fois le serveur prêt :

1. Allez dans **Applications**, puis cliquez sur votre application.
2. Dans **Access Details**, vous trouvez l'**adresse temporaire** du site (une adresse du type ...cloudwaysapps.com) et les **identifiants de l'administration WordPress**.
3. Ouvrez l'adresse d'administration et connectez-vous.
4. Allez tout de suite dans votre **profil WordPress** et remplacez le mot de passe par un mot de passe long et unique. Notre [générateur de mot de passe gratuit](/outils/generateur-mot-de-passe/) en crée un en un clic.

Vous pouvez déjà construire votre site sur l'adresse temporaire, avant même de relier votre nom de domaine.

## Étape 3 : relier votre nom de domaine

C'est l'étape qui fait peur, mais elle se résume à deux réglages.

**Chez votre registraire :**

1. Récupérez l'**adresse IP publique** du serveur (dans Cloudways : onglet Servers, puis votre serveur).
2. Dans la zone DNS de votre domaine, créez ou modifiez un **enregistrement A** : nom « @ » (le domaine nu), valeur = l'adresse IP du serveur.
3. Créez un enregistrement **CNAME** pour « www » qui pointe vers votre domaine (ou un deuxième enregistrement A vers la même IP).

**Dans Cloudways :**

1. Ouvrez votre application, puis **Domain Management**.
2. Ajoutez votre domaine (sans « www ») et définissez-le comme **domaine principal** (« Make Primary »).
3. Ajoutez aussi la version avec « www ».

La mise à jour des DNS prend **de quelques minutes à 48 heures**. Pour savoir si c'est fait, tapez votre domaine dans un outil gratuit comme whatsmydns.net : il doit afficher l'IP de votre serveur.

## Étape 4 : activer le HTTPS gratuit

Le HTTPS (le cadenas dans la barre d'adresse) est indispensable : sans lui, les navigateurs affichent « Non sécurisé » et Google vous pénalise.

1. Dans votre application, ouvrez **SSL Certificate**.
2. Choisissez **Let's Encrypt** (gratuit).
3. Saisissez votre e-mail et vos domaines (avec et sans « www »), puis installez.
4. Vérifiez que le **renouvellement automatique** est activé, et activez la **redirection HTTPS** pour que tout le monde arrive sur la version sécurisée.

> **Erreur fréquente :** si l'installation échoue, c'est presque toujours que le DNS n'est pas encore à jour. Attendez un peu, vérifiez sur whatsmydns.net, puis recommencez.

Enfin, dans WordPress, allez dans **Réglages › Général** et vérifiez que les deux adresses du site commencent par **https://** et utilisent votre domaine.

## Étape 5 : les bons réglages de départ

- **Sauvegardes** : dans l'onglet de votre serveur, vérifiez que les sauvegardes automatiques sont actives et choisissez leur fréquence (une par jour suffit pour commencer).
- **Cache** : Cloudways installe l'extension **Breeze**. Gardez-la, et n'installez pas un deuxième plugin de cache par-dessus : ils se gêneraient.
- **Thème léger** : un site rapide commence par un thème léger. Voir notre sélection de [thèmes WordPress légers](/articles/theme-wordpress-leger/).
- **Extensions** : installez seulement l'essentiel (SEO, sécurité, formulaire). Notre liste des [meilleures extensions WordPress](/articles/meilleures-extensions-wordpress/) vous évite d'en mettre trop.
- **E-mails** : Cloudways n'inclut pas de boîte mail. Pour que WordPress envoie bien ses e-mails (formulaires, mots de passe oubliés), branchez un service SMTP.

## Combien ça coûte vraiment ?

Pendant l'essai de 5 jours : rien. Ensuite, Cloudways facture **à l'usage** : vous payez le serveur pour les heures où il tourne, sans engagement. Le plus petit serveur DigitalOcean démarre à 14 $ par mois et accueille sans problème un premier site, voire plusieurs petits sites. Ajoutez le prix de votre nom de domaine (environ 10 à 15 € par an selon l'extension) chez votre registraire.

Si votre site grandit, vous pouvez **agrandir le serveur** en quelques clics depuis l'onglet Vertical Scaling, sans migration.

<p><a class="btn" href="/go/cloudways/tuto-cloudways-bas" rel="sponsored nofollow" target="_blank">Essayer Cloudways gratuitement pendant 5 jours →</a></p>

## Questions fréquentes

### Peut-on installer plusieurs sites sur le même serveur Cloudways ?

Oui. Chaque site est une « application » sur le serveur. Le plus petit serveur peut accueillir quelques petits sites ; si vous en ajoutez beaucoup ou que le trafic monte, agrandissez le serveur.

### Faut-il un nom de domaine pour tester ?

Non. L'adresse temporaire fournie par Cloudways suffit pour construire et tester le site. Vous relierez votre domaine au moment de le mettre en ligne.

### Cloudways peut-il migrer mon site existant ?

Oui : une extension de migration gratuite (Cloudways WordPress Migrator) copie un site WordPress existant vers votre nouveau serveur. Après la migration, il reste à suivre les étapes 3 et 4 de ce guide (domaine et HTTPS).

### Que se passe-t-il à la fin de l'essai gratuit ?

Si vous n'ajoutez pas de moyen de paiement, vos serveurs d'essai sont arrêtés, puis supprimés au bout de quelques jours. Ajoutez un moyen de paiement avant la fin de l'essai si vous voulez garder votre site, ou exportez votre travail.
