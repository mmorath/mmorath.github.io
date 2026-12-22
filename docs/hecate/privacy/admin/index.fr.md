# Politique de confidentialité — Hecate Admin

**Date d'effet :** 18/06/2026
**Développeur :** Matthias Morath

Hecate Admin est un **outil d'édition**. Il sert à créer et publier les
**profils** qui configurent l'application de saisie, et à établir la connexion
à votre broker MQTT. Ce n'est pas une application de collecte de données.

## Ce que nous collectons

**Aucune télémétrie et aucune donnée personnelle.** L'application admin :

- ne demande **aucune position** et n'a **pas de caméra** ;
- n'exécute **aucune analyse, publicité ou suivi de tiers** ;
- n'envoie **rien** au développeur — il n'existe **aucun backend hébergé**.

## Ce qu'elle manipule

- **Les profils que vous rédigez.** Un profil décrit les champs et les étapes
  d'un flux de saisie. Les profils sont de la **configuration, pas des
  données personnelles**, et **ne doivent contenir aucun secret** — ils sont
  largement lisibles par les appareils qui s'y abonnent.
- **Les identifiants du broker.** Pour publier des profils, l'application se
  connecte à **votre** broker MQTT avec des identifiants admin. Le mot de
  passe est conservé dans le **trousseau** de la plateforme — jamais en
  clair, jamais écrit dans un profil, un QR de configuration ou un journal,
  et jamais transmis ailleurs que pour s'authentifier auprès de votre broker.

## Où vont les données

La seule destination réseau est le **broker MQTT que vous configurez**.
L'application admin y publie des profils (en messages retenus) à votre
demande. Elle ne transmet rien au développeur ni à des tiers ; il n'y a ni
publicité, ni profilage, ni suivi inter-applications.

## Stockage et sécurité

- Les profils et réglages de connexion sont stockés **sur votre appareil**.
- Le **mot de passe du broker est conservé dans le trousseau**.
- Les connexions au broker peuvent utiliser **TLS** (`mqtts`) pour chiffrer
  les données en transit.

## Vos choix

- **Identifiants :** stockés uniquement sur l'appareil ; supprimables à tout
  moment.
- **Profils :** vous les rédigez, les publiez et les retirez ; retirer un
  profil efface son message retenu sur votre broker.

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

Hecate Admin pour Android est disponible sur **Google Play**. Tout ce qui
précède s'y applique aussi, avec ces différences :

- **Caméra (facultatif) :** uniquement tant que le scanner est ouvert, pour lire
  un QR code de configuration ou de profil, ou un code d'exemple. Les images
  sont décodées sur l'appareil et ne sont jamais enregistrées ni envoyées. Une
  image de la galerie se choisit via le sélecteur de photos du système, qui ne
  demande aucune autorisation.
- **Pas de position :** l'app ne demande pas votre position.
- **Mot de passe du broker :** chiffré avec une clé non exportable dans
  l'**Android Keystore**, jamais en clair. La sauvegarde automatique d'Android
  (Google Drive, transfert d'appareil) est désactivée pour l'app.
- **Destinations réseau :** votre broker, Google Play pour l'abonnement et, si
  votre entreprise en exploite un, son serveur de licences. Admin n'a pas de
  carte.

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

Les profils que vous rédigez et les configurations de broker que vous créez.
L'Admin ne saisit aucun actif, ne lit aucune position et ne collecte aucun
identifiant d'analyse ou de publicité.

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

Hecate est un utilitaire professionnel et ne s'adresse pas aux enfants.

## Modifications de cette politique

Si le traitement des données de l'application change, cette page et l'écran
de confidentialité intégré seront mis à jour ensemble.
