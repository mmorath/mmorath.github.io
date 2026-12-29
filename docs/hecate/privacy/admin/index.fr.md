---
description: "Politique de confidentialité de Hecate Admin : ni localisation ni backend, caméra seulement pour scanner ; le mot de passe du broker reste dans l'espace sécurisé de l'appareil."
---

# Politique de confidentialité — Hecate Admin

**Date d'effet :** 29/12/2026
**Développeur :** Matthias Morath

Hecate Admin est un **outil d'édition**. Il sert à créer et publier les
**profils** qui configurent l'application de saisie, et à établir la connexion à
votre broker MQTT. Ce n'est pas une application de collecte de données. Ce que
Google ML Kit envoie dans l'app Android est décrit sous [Android](#android).

## Ce que nous collectons

**Rien sur vous.** L'application admin :

- ne demande **aucune position** ;
- n'utilise la **caméra que** lorsque vous scannez un code, par exemple un QR
  code de configuration ou de profil ; les images ne sont ni enregistrées ni
  envoyées ;
- n'exécute **aucune analyse, publicité ou suivi de tiers** ;
- n'envoie **rien** au développeur — il n'existe **aucun backend hébergé**.

## Ce qu'elle manipule

- **Les profils que vous rédigez.** Un profil décrit les champs et les étapes
  d'un flux de saisie. Les profils sont de la **configuration** ; leur contenu
  dépend de vous. Ils **ne doivent contenir aucun secret** — ils sont largement
  lisibles par les appareils qui s'y abonnent.
- **Les identifiants du broker.** Pour publier des profils, l'application se
  connecte à **votre** broker MQTT avec des identifiants admin. Le mot de
  passe est conservé dans le **trousseau** de la plateforme — jamais en
  clair, jamais écrit dans un profil, un QR de configuration ou un journal,
  et jamais transmis ailleurs que pour s'authentifier auprès de votre broker.

## Où vont les données

Vos profils vont uniquement au **broker MQTT que vous configurez**.
L'application admin les y publie (en messages retenus) à votre demande. « Tester
la connexion » envoie au broker un petit message de test sans vos données, qu'il
ne conserve pas. Sur les appareils Apple, l'achat d'Admin Pro passe par l'App
Store ; nous ne voyons aucune donnée de paiement. L'application ne transmet rien
au développeur ; il n'y a ni publicité, ni profilage, ni suivi
inter-applications.

## Stockage et sécurité

- Les profils et réglages de connexion sont stockés **sur votre appareil**.
- Le **mot de passe du broker est conservé dans le trousseau**.
- Les connexions au broker peuvent utiliser **TLS** (`mqtts`) pour chiffrer
  les données en transit.
- Le **journal d'événements** reste sur l'appareil. Il ne contient pas de mot de
  passe, mais peut citer le nom, l'adresse et les topics d'un broker ainsi que
  des identifiants de profils.

## Vos choix

- **Identifiants :** stockés uniquement sur l'appareil ; supprimables à tout
  moment.
- **Profils :** vous les rédigez, les publiez et les retirez ; retirer un
  profil efface son message retenu sur votre broker.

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

Hecate Admin pour Android est disponible sur **Google Play**. Tout ce qui
précède s'y applique aussi, avec ces différences :

- **Caméra (facultatif) :** uniquement tant que le scanner est ouvert, pour lire
  un QR code de configuration ou de profil, ou un code d'exemple. Les images
  sont décodées sur l'appareil et ne sont jamais enregistrées ni envoyées. Une
  image de la galerie se choisit via le sélecteur de photos du système, qui ne
  demande aucune autorisation.
- **Google ML Kit :** lit les codes sur l'appareil et n'envoie à Google ni images
  ni contenu de codes. [Selon Google](https://developers.google.com/ml-kit/android-data-disclosure),
  il lui envoie toutefois des données techniques d'utilisation et de diagnostic :
  des informations sur l'appareil et l'app, un identifiant de cette
  installation, des mesures de performance et des codes d'erreur.
- **Pas de position :** l'app ne demande pas votre position.
- **Mot de passe du broker :** chiffré avec une clé non exportable dans
  l'**Android Keystore**, jamais en clair. La sauvegarde automatique d'Android
  (Google Drive, transfert d'appareil) est désactivée pour l'app.
- **Destinations réseau :** votre broker, Google (Play pour l'abonnement, ML Kit comme ci-dessus) et, si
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

Les applications sont construites à partir de bibliothèques Rust open source,
dont rumqttc pour la connexion au broker ; la liste complète avec leurs licences
figure sous « À propos ». Aucune bibliothèque d'analyse, de publicité ou de
pistage n'est incluse. Les seules destinations réseau sont le broker que vous
saisissez et — si votre entreprise en exploite un — son serveur de licences.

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

Hecate est un utilitaire professionnel et ne s'adresse pas aux enfants.

## Modifications de cette politique

Si le traitement des données de l'application change, cette page et l'écran
de confidentialité intégré seront mis à jour ensemble.
