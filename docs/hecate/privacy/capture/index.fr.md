# Politique de confidentialité — Hecate Capture

**Date d'entrée en vigueur :** 11/06/2026
**Développeur :** Matthias Morath

Hecate est un outil de terrain pour le géoréférencement d'objets physiques. Il ne
collecte que ce qui est nécessaire pour identifier et localiser les assets que
vous enregistrez. Il n'existe **aucun backend exploité par le développeur** et
**aucun service d'analytique ou de suivi tiers**, d'aucune sorte.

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
aucun serveur, ne reçoit aucune de vos données et ne voit ni les profils que vous
utilisez ni les assets que vous saisissez à partir d'eux. Il n'y a aucune
publicité, aucun profilage, ni aucun suivi inter-applications ou inter-sites.

## Stockage et sécurité

- Les assets sont stockés **sur votre appareil** jusqu'à ce que vous les
  supprimiez.
- Le **mot de passe du broker est conservé dans le trousseau iOS** — jamais en
  clair et jamais écrit dans les journaux.
- Les connexions au broker peuvent utiliser **TLS** (`mqtts`), afin que les
  données en transit soient chiffrées.

## Partage de données

Nous ne **vendons, ne louons ni ne partageons vos données** avec des tiers. La
seule transmission est la publication vers **votre propre** broker MQTT, effectuée
pour votre compte et à votre demande.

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

## Rapports de diagnostic que vous nous envoyez

Il y a exactement une exception à tout ce qui précède, et la décision vous
revient à chaque fois : dans **Réglages → Journal d'événements**, vous pouvez
nous **envoyer** un rapport si vous souhaitez de l'aide. Cela n'arrive jamais
tout seul.

- Vous voyez le rapport **complet** avant qu'il ne quitte l'appareil — rien
  n'est ajouté après cet écran.
- Vous décidez **à chaque fois**.
- Vous l'envoyez depuis **votre propre application de messagerie**. L'app
  n'envoie rien en arrière-plan ; il n'existe aucun serveur à nous auquel elle
  pourrait envoyer quoi que ce soit.
- Il contient : appareil et version du système, version de l'app et du noyau,
  votre formule (free/pro) et des lignes de journal. **Jamais** de photos, de
  positions, de mots de passe, de jetons ni d'identifiants du broker — les
  motifs correspondants sont remplacés avant l'envoi.
- Un **commentaire** et une **adresse de réponse** sont facultatifs. Nous
  utilisons l'adresse uniquement pour répondre à ce rapport.

Si vous préférez garder le rapport ou le donner à votre propre service
informatique : « Partager … » sur le même écran vous le remet sous forme de
fichier texte, sans que nous en voyions quoi que ce soit.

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
chiffrement. Il n'y a pas de backend Hecate ni de service tiers d'analyse, de
publicité ou de pistage. La licence est vérifiée sans réseau. Ce qu'il advient
des données une fois sur votre broker relève de son exploitant, pas de Hecate. Un journal des événements
n'atteint Hecate que si vous l'envoyez vous-même depuis votre messagerie, après
l'avoir vu en entier (voir « Conditions et confidentialité »).

### Stockage et sécurité

Les réglages, les profils, vos saisies, la licence et le journal des événements
sont des fichiers dans votre dossier utilisateur sur cet ordinateur. Le mot de
passe du broker est conservé dans le trousseau du système d'exploitation — le
trousseau macOS, le gestionnaire d'identification Windows ou le Secret Service
sous Linux —, jamais en clair dans un fichier et jamais dans le journal. Le
journal des événements reste sur l'ordinateur jusqu'à ce que vous l'enregistriez
et le transmettiez vous-même ; les mots de passe et identifiants sont alors
remplacés.

### Conservation et suppression

Vous contrôlez la conservation sur l'ordinateur : supprimez une saisie ou un
profil et il est retiré du stockage local ; supprimer une saisie annule aussi
ses envois en attente. Le journal des événements garde au plus deux fichiers
d'environ un mégaoctet chacun et écrase le plus ancien. Ce qui a déjà atteint
votre broker y est conservé selon sa configuration ; Hecate ne peut pas l'y
supprimer pour vous.

### Tiers

Les applications sont construites à partir de bibliothèques Rust open source,
dont rumqttc pour la connexion au broker ; la liste complète avec leurs
licences figure sous « À propos ». Aucune bibliothèque d'analyse, de publicité
ou de pistage n'est incluse. La seule destination réseau est le broker que vous
saisissez.

### Vos droits

Comme vos données se trouvent sur votre ordinateur et sur votre broker, vous
pouvez exercer directement la plupart des droits — consulter et modifier les
entrées dans l'application, les supprimer de l'ordinateur et gérer la
conservation sur votre broker (accès, rectification, effacement). Pour le
reste, contactez le responsable indiqué ci-dessous. Selon votre lieu de
résidence, vous avez aussi le droit d'introduire une réclamation auprès d'une
autorité de protection des données.

### Responsable et contact

Hecate est développé par MMM Software & Consulting. Lorsque vous utilisez
Hecate avec votre propre broker, vous (ou votre organisation) êtes responsable
des données que vous saisissez. Questions sur cette politique : par e-mail à
info@hecateapps.com. Dernière mise à jour : septembre 2026.

<!-- desktop-privacy:end -->

## Enfants

Hecate est un utilitaire professionnel / de terrain et ne s'adresse pas aux
enfants.

## Modifications de cette politique

Si le traitement des données de l'application change, cette page et l'écran
intégré **Réglages → Confidentialité** seront mis à jour conjointement.
