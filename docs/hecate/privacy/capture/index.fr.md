---
description: "Politique de confidentialité de Hecate Capture : quelles données d'objets, position GPS et identité d'appareil l'app traite, et pourquoi sans backend."
---

# Politique de confidentialité — Hecate Capture

**Date d'entrée en vigueur :** 29/12/2026
**Développeur :** Matthias Morath

Hecate est un outil de terrain pour le géoréférencement d'objets physiques. Il
ne collecte que ce qui est nécessaire pour identifier et localiser les assets
que vous enregistrez. Il n'existe **aucun backend exploité par le développeur**
et **aucun service d'analytique ou de suivi tiers**, d'aucune sorte. Ce que
Google ML Kit envoie dans l'app Android est décrit sous [Android](#android).

## Ce que nous collectons

Ce que l'application saisit est **entièrement défini par le profil** que
l'administrateur de votre organisation configure — un profil est un formulaire
personnalisable décrivant les champs et les scans d'un cas d'usage. **En tant que
développeur, nous ne créons pas ces profils et ne voyons ni les profils que vous
utilisez ni les données que vous saisissez à partir d'eux.** Ce qu'une
installation donnée collecte est donc décidé par *votre* administrateur, pas par
nous.

Pour un profil typique, l'application traite :

- **Les données de l'asset** que vous saisissez ou scannez (p. ex. numéro de
  série, numéro de commande, type).
- **La localisation précise (GPS)** au moment de la saisie — *uniquement si vous
  accordez l'autorisation de localisation*. Vous pouvez la refuser ou la révoquer
  à tout moment dans les Réglages iOS ; l'application fonctionne aussi sans.

## Où vont les données

Les données des assets sont publiées **uniquement vers le broker MQTT que vous
configurez**. Vous choisissez et contrôlez ce broker. Le développeur n'exploite
aucun serveur, ne reçoit aucune de vos données et ne voit ni les profils que
vous utilisez ni les assets que vous saisissez à partir d'eux. Il n'y a aucune
publicité, aucun profilage, ni aucun suivi inter-applications ou inter-sites.
« Tester la connexion » envoie au broker un petit message de test sans vos
données, qu'il ne conserve pas.

### Ce que reçoit Apple (iPhone, iPad, Mac)

- **Pour la carte.** Lorsque le détail d'un asset affiche une position, la carte
  charge ses tuiles auprès d'Apple. Chaque demande indique à Apple la partie de
  la carte affichée, donc à peu près où se trouve l'asset, et, comme toute
  requête sur Internet, votre adresse IP.
- **Une adresse recherchée.** Si vous définissez sur un Mac la position du poste
  de scan par la recherche d'adresse, le texte recherché est envoyé à Apple.
- **Pour l'achat.** L'abonnement passe par l'App Store. Apple traite le paiement
  et la preuve d'achat ; nous ne voyons aucune donnée de paiement.

## Stockage et sécurité

- Les assets sont stockés **sur votre appareil** jusqu'à ce que vous les
  supprimiez.
- Le **mot de passe du broker est conservé dans le trousseau iOS** — jamais en
  clair et jamais écrit dans les journaux.
- Les connexions au broker peuvent utiliser **TLS** (`mqtts`), afin que les
  données en transit soient chiffrées.
- Le **journal d'événements** reste sur l'appareil. Il ne contient ni mot de passe
  ni valeurs de champs d'assets, mais peut citer le nom, l'adresse et les topics
  d'un broker ainsi que des identifiants d'assets.

## Partage de données

Nous ne **vendons, ne louons ni ne partageons vos données** avec des tiers.
L'app ne transmet les données des assets qu'à **votre propre** broker MQTT, pour
votre compte et à votre demande. Ce que reçoivent Apple et, sur Android,
OpenFreeMap et Google pendant l'utilisation de l'app est décrit sur cette page.

## Vos choix

- **Localisation :** accordez, refusez ou révoquez à tout moment dans
  Réglages iOS → Confidentialité.
- **Photos :** aucune. Hecate Capture **ne peut pas** prendre de photo — la capacité a
  été supprimée, pas désactivée : une photo ne peut pas voyager vers un broker MQTT et
  Hecate n'exploite aucun backend d'images. Lire un QR code *depuis* une photo que vous
  choisissez est autre chose : l'image est décodée sur l'appareil, jamais stockée ni envoyée.
- **Suppression :** supprimez n'importe quel asset sur l'appareil à tout moment.
  Les données déjà publiées vers votre broker relèvent de la politique de
  conservation de *votre* broker.

## Rapport d'assistance

Il y a exactement une exception à tout ce qui précède, et la décision vous
revient à chaque fois :

Lorsque vous choisissez « Signaler l'erreur » ou « Envoyer à Hecate » dans
l'application, celle-ci crée un rapport sur le problème. Il contient
l'application et sa version, le type d'appareil et la version du système, la
langue, la région et le fuseau horaire, votre plan, les événements de la
dernière heure et, si vous utilisez une licence flottante de votre entreprise,
un identifiant d'assistance aléatoire du pool de licences. S'y ajoutent vos
réponses à deux questions facultatives et, si vous souhaitez une réponse, votre
adresse de réponse. Les mots de passe, identifiants de connexion, adresses de
broker, topics, identifiants d'actifs et d'appareils, noms de profils, photos,
positions et valeurs saisies ne figurent pas dans le rapport ou sont masqués au
préalable. Les fichiers de licence n'en font jamais partie.

Vous voyez le rapport complet avant qu'il ne quitte votre appareil, et vous
l'envoyez vous-même depuis votre messagerie à support@hecateapps.com.
L'application n'envoie rien d'elle-même. Il n'y a ni télémétrie ni données
d'utilisation.

Le courriel arrive dans la boîte de réception de Hecate et est repris dans notre
système de tickets (Odoo), qu'un hébergeur exploite pour nous. Un ticket y est
créé avec les informations du rapport afin que nous puissions traiter votre
demande. Un rapport qui ne peut pas être traité (endommagé, trop volumineux,
contradictoire) est conservé 30 jours au plus, puis supprimé. Nous supprimons le
rapport du ticket 24 mois après la clôture de votre demande.

Même un rapport masqué n'est pas anonyme : votre adresse électronique, votre
adresse de réponse et l'identifiant d'assistance sont des données personnelles
ou peuvent être rattachés à une personne. L'identifiant d'assistance n'est ni
une clé ni un mot de passe. Il ne donne ni licence, ni accès, ni information ;
nous l'utilisons seulement pour rattacher provisoirement votre demande au pool
de licences de votre entreprise, et une personne le confirme. Le courriel est
chiffré pendant le transport, mais pas de bout en bout.

La base juridique est l'art. 6, par. 1, point b) du RGPD lorsque vous nous
écrivez en tant que client sous contrat, sinon le point f) (notre intérêt
légitime à répondre à votre demande). Vos droits d'accès, de rectification et
d'effacement restent inchangés ; écrivez à info@hecateapps.com.

À quoi ressemble le rapport, étape par étape : [Comment fonctionne le rapport de l'app](https://hecateapps.tertius.agenterp.com/fr/hecate/support/report/).

## Android

Hecate Capture pour Android est disponible sur **Google Play** (téléphones) et,
distribué par votre service informatique, pour des terminaux comme le Honeywell
CT47. Tout ce qui précède s'y applique aussi, avec ces différences :

- **Position (facultatif) :** seulement si vous l'autorisez, à l'enregistrement
  d'une saisie et uniquement au premier plan, jamais en arrière-plan. Vous
  pouvez révoquer l'autorisation à tout moment dans les réglages Android ; sans
  elle, la saisie est enregistrée sans position.
- **Caméra (facultatif) :** uniquement pour scanner des codes. Les images sont
  décodées sur l'appareil et ne sont jamais enregistrées ni envoyées.
- **Google ML Kit :** lit les codes sur l'appareil et n'envoie à Google ni images
  ni contenu de codes. [Selon Google](https://developers.google.com/ml-kit/android-data-disclosure),
  il lui envoie toutefois des données techniques d'utilisation et de diagnostic :
  des informations sur l'appareil et l'app, un identifiant de cette
  installation, des mesures de performance et des codes d'erreur.
- **Carte et position :** Apple ne reçoit rien de l'app Android. La carte vient
  d'OpenFreeMap (ci-dessous) ; la position est déterminée par les services
  Google Play de l'appareil.
- **Mot de passe du broker :** chiffré avec une clé non exportable dans
  l'**Android Keystore**, jamais en clair. La sauvegarde automatique d'Android
  (Google Drive, transfert d'appareil) est désactivée pour l'app.

### La carte

Le détail d'un asset affiche sa position sur des tuiles vectorielles d'**OpenFreeMap**, exploité par Hyperknot
Software Kft. (Hongrie, UE) ; Cloudflare peut servir de CDN. Chaque requête de
tuile indique au service cartographique la zone affichée, et donc
approximativement où se trouve l'asset, ainsi que, comme toute requête sur le réseau, votre
adresse IP. Aucune donnée d'asset ni aucun identifiant de notre part n'est
transmis. Selon OpenFreeMap, les adresses IP ne sont pas journalisées, sauf
temporairement, jusqu'à 30 jours, lors d'incidents de sécurité. La carte est
dessinée par la bibliothèque libre MapLibre Native, sans télémétrie. Les tuiles ne sont chargées que tant qu'un détail d'asset avec position est ouvert ; un asset sans position ne charge aucune carte.

### Abonnement via Google Play

L'abonnement de la version Google Play passe par **Google Play Billing**. Le
paiement, votre compte Google et la preuve d'achat sont traités par Google selon
sa propre politique de confidentialité ; nous ne voyons aucune donnée de
paiement. L'app demande seulement à Google Play si un abonnement est actif. Rien
sur vos profils, vos saisies ou votre broker n'est envoyé à Google.

### Serveur de licences de votre entreprise (facultatif)

En plus de l'abonnement via Google Play, l'app peut occuper une place sur le
**serveur de licences de votre entreprise**. Vous saisissez pour cela l'adresse
du serveur et un jeton d'adhésion que votre service informatique vous remet (en
QR code, image, fichier ou à la main). L'app communique alors avec ce serveur
par une connexion chiffrée TLS et ne lui transmet que : l'app et sa version, un
identifiant aléatoire de cette installation, le jeton d'adhésion et le nom
d'appareil que vous confirmez lors de l'adhésion (prérempli avec le modèle de
l'appareil, modifiable). Aucune saisie, aucun profil, aucune position et aucun
identifiant du broker. **Le serveur de licences est exploité par le service
informatique de votre entreprise, pas par nous ; ces informations ne nous
parviennent jamais.** Le jeton d'adhésion est stocké chiffré (Android Keystore)
sur l'appareil. Sans serveur de licences, aucune de ces
connexions n'a lieu.

<!-- desktop-privacy:start — generated by tools/desktop_privacy.py from hecate-meta docs/specs/legal/fr.md; edit there, not here -->

## Application de bureau (Windows, macOS, Linux)

Ceci est la politique de confidentialité des applications desktop de Hecate,
Capture et Admin pour Windows, macOS et Linux. Il n'y a pas de backend hébergé
par nous : vos données vont au broker MQTT que vous saisissez, et c'est
l'exploitant de ce broker qui en est responsable.

### Ce que nous collectons

Les données d'actifs que vous saisissez ou scannez et — si vous la saisissez —
la position de la station, que vous fixez une fois à la main ; elle est jointe
à chaque saisie. L'application ne lit aucune position de l'appareil, ne prend
aucune photo et ne collecte aucun identifiant d'analyse ou de publicité.

### Autorisations

Les applications desktop ne demandent aucune autorisation : ni caméra, ni
position, ni Bluetooth, ni accès à vos photos. Un scanner se présente au
système d'exploitation comme un clavier ou un port série ; l'application ne lit
que ce qu'il lui envoie.

### Où vont les données

Les saisies et les profils vont uniquement au broker MQTT que vous saisissez —
chiffrés par TLS, sauf si vous désactivez vous-même TLS pour un broker sans
chiffrement. À chaque connexion, l'application y dépose un message d'état : en
ligne ou hors ligne, l'application, ses versions, le système d'exploitation et
un identifiant aléatoire. Le broker conserve ce message. « Tester la connexion »
lui envoie un petit message de test sans vos données, qu'il ne conserve pas. Il
n'y a pas de backend Hecate ni de service tiers d'analyse, de publicité ou de
pistage. Un fichier de licence est vérifié sans réseau. Si votre entreprise
exploite un serveur de licences, l'application lui demande une place par une
connexion chiffrée TLS et ne lui communique que l'application, un identifiant
aléatoire de cette installation et la clé d'accès de la configuration — ni
saisies, ni profils, ni nom d'utilisateur ou d'ordinateur. C'est votre
entreprise qui exploite le serveur de licences, pas Hecate. Ce qu'il advient des
données une fois sur votre broker relève de son exploitant, pas de Hecate. Un
rapport d'assistance n'arrive chez Hecate que si vous l'envoyez vous-même depuis
votre messagerie à support@hecateapps.com, après l'avoir vu en entier. Chez
nous, il est enregistré comme ticket dans notre système de tickets (voir «
Rapport d'assistance » et « Conservation et suppression »).

### Rapport d'assistance

Lorsque vous choisissez « Signaler l'erreur » ou « Envoyer à Hecate » dans
l'application, celle-ci crée un rapport sur le problème. Il contient
l'application et sa version, le type d'appareil et la version du système, la
langue, la région et le fuseau horaire, votre plan, les événements de la
dernière heure et, si vous utilisez une licence flottante de votre entreprise,
un identifiant d'assistance aléatoire du pool de licences. S'y ajoutent vos
réponses à deux questions facultatives et, si vous souhaitez une réponse, votre
adresse de réponse. Les mots de passe, identifiants de connexion, adresses de
broker, topics, identifiants d'actifs et d'appareils, noms de profils, photos,
positions et valeurs saisies ne figurent pas dans le rapport ou sont masqués au
préalable. Les fichiers de licence n'en font jamais partie.

Vous voyez le rapport complet avant qu'il ne quitte votre appareil, et vous
l'envoyez vous-même depuis votre messagerie à support@hecateapps.com.
L'application n'envoie rien d'elle-même. Il n'y a ni télémétrie ni données
d'utilisation.

Le courriel arrive dans la boîte de réception de Hecate et est repris dans notre
système de tickets (Odoo), qu'un hébergeur exploite pour nous. Un ticket y est
créé avec les informations du rapport afin que nous puissions traiter votre
demande. Un rapport qui ne peut pas être traité (endommagé, trop volumineux,
contradictoire) est conservé 30 jours au plus, puis supprimé. Nous supprimons le
rapport du ticket 24 mois après la clôture de votre demande.

Même un rapport masqué n'est pas anonyme : votre adresse électronique, votre
adresse de réponse et l'identifiant d'assistance sont des données personnelles
ou peuvent être rattachés à une personne. L'identifiant d'assistance n'est ni
une clé ni un mot de passe. Il ne donne ni licence, ni accès, ni information ;
nous l'utilisons seulement pour rattacher provisoirement votre demande au pool
de licences de votre entreprise, et une personne le confirme. Le courriel est
chiffré pendant le transport, mais pas de bout en bout.

La base juridique est l'art. 6, par. 1, point b) du RGPD lorsque vous nous
écrivez en tant que client sous contrat, sinon le point f) (notre intérêt
légitime à répondre à votre demande). Vos droits d'accès, de rectification et
d'effacement restent inchangés ; écrivez à info@hecateapps.com.

### La carte

Le détail d'un actif affiche sa position sur des tuiles vectorielles
d'OpenFreeMap, exploité par Hyperknot Software Kft. (Hongrie, UE) ; Cloudflare
peut servir de CDN. Capture demande à OpenFreeMap la version actuelle de la
carte et les tuiles, et seulement tant qu'un détail est ouvert ; la liste et la
saisie ne demandent aucune tuile. Chaque demande de tuile indique au service de
cartes la partie de la carte affichée, donc à peu près où se trouve l'actif, et,
comme toute requête sur Internet, votre adresse IP. OpenFreeMap déclare ne
conserver aucune adresse IP, sauf jusqu'à 30 jours lors d'incidents de sécurité.
La demande ne porte aucun identifiant de cette installation, seulement le nom de
l'application et sa version. Si l'actif n'a pas de position, aucune tuile n'est
demandée. Les tuiles chargées se trouvent dans le dossier de cache du système
d'exploitation, qui peut le vider à tout moment. « Ouvrir dans le navigateur »
transmet la position de l'actif à openstreetmap.org, et seulement quand vous le
choisissez.

### Stockage et sécurité

Les réglages, les profils, vos saisies, la licence ou la dernière place obtenue
et le journal des événements sont des fichiers dans votre dossier utilisateur
sur cet ordinateur. Le mot de passe du broker et l'accès au serveur de licences
sont conservés dans le trousseau du système d'exploitation — le trousseau macOS,
le gestionnaire d'identification Windows ou le Secret Service sous Linux —,
jamais en clair dans un fichier et jamais dans le journal. Le journal des
événements reste sur l'ordinateur jusqu'à ce que vous l'enregistriez et le
transmettiez vous-même ; les mots de passe et identifiants sont alors remplacés.

### Conservation et suppression

Vous contrôlez la conservation sur l'ordinateur : supprimez une saisie ou un
profil et il est retiré du stockage local ; supprimer une saisie annule aussi
ses envois en attente. Le journal des événements garde au plus deux fichiers
d'environ un mégaoctet chacun et écrase le plus ancien. Ce qui a déjà atteint
votre broker y est conservé selon sa configuration ; Hecate ne peut pas l'y
supprimer pour vous. Un rapport d'assistance que vous nous avez envoyé est
conservé comme ticket jusqu'à 24 mois après la clôture de votre demande ; un
rapport qui ne peut pas être traité reste en quarantaine 30 jours au plus. Rien
n'est supprimé sur votre appareil ; seul vous pouvez le supprimer de votre
dossier d'envoi.

### Tiers

Capture est construit à partir de bibliothèques Rust open source, dont rumqttc
pour la connexion au broker et walkers pour la carte du détail d'un actif ; la
liste complète avec leurs licences et l'attribution des données cartographiques
figurent sous « À propos ». Aucune bibliothèque d'analyse, de publicité ou de
pistage n'est incluse. Les seules destinations réseau sont le broker que vous
saisissez, le service de cartes OpenFreeMap et — si votre entreprise en exploite
un — son serveur de licences.

### Vos droits

Comme vos données se trouvent sur votre ordinateur et sur votre broker, vous
pouvez exercer directement la plupart des droits — consulter et modifier les
entrées dans l'application, les supprimer de l'ordinateur et gérer la
conservation sur votre broker (accès, rectification, effacement). Pour le reste,
contactez le responsable indiqué ci-dessous. Selon votre lieu de résidence, vous
avez aussi le droit d'introduire une réclamation auprès d'une autorité de
protection des données. Pour un rapport d'assistance que vous nous avez envoyé,
vous pouvez demander l'accès, la rectification et l'effacement
(info@hecateapps.com). Comme l'adresse d'expéditeur d'un courriel ne prouve pas
qui l'a écrit, nous vérifions d'abord que la demande vient de vous.

### Responsable et contact

Hecate est développé par MMM Software & Consulting. Lorsque vous utilisez Hecate
avec votre propre broker, vous (ou votre organisation) êtes responsable des
données que vous saisissez. Questions sur cette politique : par e-mail à
info@hecateapps.com. Dernière mise à jour : décembre 2026.

<!-- desktop-privacy:end -->

## Enfants

Hecate est un utilitaire professionnel / de terrain et ne s'adresse pas aux
enfants.

## Modifications de cette politique

Si le traitement des données de l'application change, cette page et l'écran
intégré **Réglages → Confidentialité** seront mis à jour conjointement.
