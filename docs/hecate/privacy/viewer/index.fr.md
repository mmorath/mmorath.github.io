# Politique de confidentialité — Hecate Viewer (Apple TV et Android)

**Date d'effet :** 18/06/2026
**Développeur :** Matthias Morath

*Cette page couvre Hecate Viewer sur Apple TV et sur Android. Les sections jusqu'à « Vos choix » décrivent l'Apple TV ; ce qui diffère sur Android figure sous [Android (Google Play)](#android-google-play).*

L'application Hecate pour Apple TV est un **viewer en lecture seule**. Elle se
connecte à un broker MQTT que vous configurez et **affiche** les actifs qui y
sont publiés. C'est un abonné, pas un capteur.

## Ce que nous collectons

**Rien.** Le viewer :

- n'a **pas de caméra** et ne capture aucune image ;
- ne demande **aucune position** et n'enregistre aucune donnée GPS ;
- n'a **pas de comptes utilisateurs** et ne demande aucune donnée
  personnelle ;
- n'exécute **aucune analyse, publicité ou suivi de tiers**.

Il n'existe **aucun backend hébergé par le développeur**. Le développeur ne
reçoit aucune de vos données.

## Ce qu'il affiche

L'application **s'abonne** au broker que vous lui indiquez et montre les
données d'actifs reçues — les objets, leur état et les informations de
position ou de profil que le broker détient déjà. Ces données sont créées
ailleurs (par l'application de saisie) et gouvernées entièrement par **votre**
broker et ses permissions. Le viewer ne les crée pas et ne les stocke pas
durablement ; il affiche le flux en direct pendant qu'il tourne.

## Où vont les données

Nulle part ailleurs. Le viewer ne fait que **lire** votre broker. Il ne publie
jamais, n'écrit jamais et ne transmet aucune donnée au développeur ni à un
tiers.

## Stockage et sécurité

- L'application ne conserve que les **réglages de connexion au broker** que
  vous saisissez sur l'appareil, pour pouvoir se reconnecter. Tout mot de
  passe est conservé dans le trousseau de la plateforme — jamais en clair,
  jamais dans les journaux.
- Les connexions au broker peuvent utiliser **TLS** (`mqtts`) pour chiffrer
  les données en transit.

## Vos choix

Comme le viewer ne collecte rien, il n'y a rien à refuser, exporter ou
supprimer — hormis les réglages de connexion au broker, que vous pouvez
modifier ou retirer de l'appareil à tout moment. Les données affichées
relèvent des règles de rétention et d'accès de *votre* broker.

## Android (Google Play)

Hecate Viewer pour Android est gratuit sur **Google Play**. Comme ci-dessus, il
lit uniquement depuis votre broker et n'y publie rien. Il n'y a ni abonnement,
ni serveur de licences, ni compte. Contrairement à l'Apple TV :

- **Votre position (facultatif) :** si vous l'autorisez, la carte affiche votre
  position sous forme de point (« vous êtes ici »). La position reste sur
  l'appareil et n'est envoyée nulle part, ni au broker ni à nous. Sans
  autorisation, le Viewer fonctionne entièrement.
- **Caméra (facultatif) :** uniquement pour scanner un QR code (par ex.
  configuration ou Apple TV). Les images sont décodées sur l'appareil et ne sont
  jamais enregistrées ni envoyées.
- **Envoyer vers une Apple TV (facultatif) :** si vous le choisissez, la
  configuration du broker, mot de passe compris, est envoyée **une seule fois**,
  chiffrée (ChaCha20-Poly1305), par votre **réseau local** directement à l'Apple
  TV dont vous avez scanné le QR code, ni par Internet ni par nous.
- **Stockage :** le Viewer garde les assets reçus uniquement en mémoire. Le mot
  de passe du broker est chiffré avec une clé non exportable dans l'**Android
  Keystore** ; la sauvegarde automatique d'Android est désactivée pour l'app.

### La carte

La carte en direct affiche les assets dotés d'une position sur des tuiles vectorielles d'**OpenFreeMap**, exploité par Hyperknot
Software Kft. (Hongrie, UE) ; Cloudflare peut servir de CDN. Chaque requête de
tuile indique au service cartographique la zone affichée, et donc
approximativement où se trouvent les assets affichés et, si la carte l'affiche, votre propre position, ainsi que, comme toute requête sur le réseau, votre
adresse IP. Aucune donnée d'asset ni aucun identifiant de notre part n'est
transmis. Selon OpenFreeMap, les adresses IP ne sont pas journalisées, sauf
temporairement, jusqu'à 30 jours, lors d'incidents de sécurité. La carte est
dessinée par la bibliothèque libre MapLibre Native, sans télémétrie.

## Enfants

Hecate est un utilitaire professionnel et ne s'adresse pas aux enfants.

## Modifications de cette politique

Si le traitement des données de l'application change, cette page sera mise à
jour.
