---
description: "Politique de confidentialité de Hecate Viewer pour Android : lecture seule, carte d'OpenFreeMap, position et caméra avec votre accord, actifs en mémoire."
---

# Politique de confidentialité — Hecate Viewer (Android)

**Date d'effet :** 29/12/2026
**Développeur :** Matthias Morath

!!! info "Un autre viewer ?"

    Il existe des politiques distinctes pour
    [iPhone et iPad](../viewer-ios/index.md), pour
    [Apple TV](../viewer-tvos/index.md) et pour
    [Windows, macOS et Linux](../viewer-desktop/index.md).

Hecate Viewer pour Android est gratuit sur **Google Play**. Il lit uniquement
depuis votre broker et n'y publie rien. Il n'y a ni abonnement, ni serveur de
licences, ni compte.

## Ce que nous collectons

**Rien sur vous.** Le viewer :

- n'a **pas de comptes utilisateurs** et ne demande aucune donnée personnelle ;
- n'exécute **aucune analyse, publicité ou suivi de tiers** ; ce que Google ML Kit
  envoie est décrit plus bas.

Il n'existe **aucun backend hébergé par le développeur**. Le développeur ne reçoit
aucune de vos données.

## Autorisations, stockage et transmission

- **Votre position (facultatif) :** si vous l'autorisez, la carte affiche votre
  position sous forme de point (« vous êtes ici »). La position ne va ni au
  broker ni à nous ; ce qu'apprend le service de cartes figure sous « La carte
  ». Sans autorisation, le Viewer fonctionne entièrement.
- **Caméra (facultatif) :** uniquement pour scanner un QR code (par ex.
  configuration ou Apple TV). Les images sont décodées sur l'appareil et ne sont
  jamais enregistrées ni envoyées.
- **Google ML Kit :** lit les codes sur l'appareil et n'envoie à Google ni images
  ni contenu de codes. [Selon Google](https://developers.google.com/ml-kit/android-data-disclosure),
  il lui envoie toutefois des données techniques d'utilisation et de diagnostic :
  des informations sur l'appareil et l'app, un identifiant de cette
  installation, des mesures de performance et des codes d'erreur.
- **Broker :** les connexions peuvent utiliser **TLS** (`mqtts`) ; vos données sont
  alors chiffrées en transit.
- **Envoyer vers une Apple TV (facultatif) :** si vous le choisissez, la
  configuration du broker, mot de passe compris, est envoyée **une seule fois**,
  chiffrée (ChaCha20-Poly1305), par votre **réseau local** directement à l'Apple
  TV dont vous avez scanné le QR code, ni par Internet ni par nous.
- **Stockage :** le Viewer garde les assets reçus uniquement en mémoire. Il
  supprime un asset quand sa durée d'affichage après le dernier message est
  écoulée, 24 heures par défaut ; tous disparaissent à la fermeture. Il met en
  cache sur l'appareil les documents de profil de votre broker ; leur contenu
  est décidé par la personne qui les publie. Le journal d'événements reste sur
  l'appareil. Le mot de passe du broker est chiffré avec une clé non exportable
  dans l'**Android Keystore** ; la sauvegarde automatique d'Android est
  désactivée pour l'app.

## La carte

La carte en direct affiche les assets dotés d'une position sur des tuiles vectorielles d'**OpenFreeMap**, exploité par Hyperknot
Software Kft. (Hongrie, UE) ; Cloudflare peut servir de CDN. Chaque requête de
tuile indique au service cartographique la zone affichée, et donc
approximativement où se trouvent les assets affichés et, si la carte l'affiche, votre propre position, ainsi que, comme toute requête sur le réseau, votre
adresse IP. Aucune donnée d'asset ni aucun identifiant de notre part n'est
transmis. Selon OpenFreeMap, les adresses IP ne sont pas journalisées, sauf
temporairement, jusqu'à 30 jours, lors d'incidents de sécurité. La carte est
dessinée par la bibliothèque libre MapLibre Native, sans télémétrie.

## Vos choix

Vous pouvez accorder, refuser ou révoquer la position et la caméra à tout moment
dans les réglages Android ; vous supprimez une configuration de broker et son mot
de passe dans les réglages de l'app. Les données affichées relèvent des règles de
rétention et d'accès de *votre* broker.

## Rapport d'assistance

Il y a exactement une exception à tout ce qui précède, et la décision vous
revient à chaque fois :

Lorsque vous choisissez « Signaler l'erreur » ou « Envoyer à Hecate » dans
l'application, celle-ci crée un rapport sur le problème. Il contient
l'application et sa version, le type d'appareil et la version du système, la
langue, la région et le fuseau horaire, votre plan et les événements de la
dernière heure. S'y ajoutent vos réponses à deux questions facultatives et, si
vous souhaitez une réponse, votre adresse de réponse. Les mots de passe,
identifiants de connexion, adresses de broker, topics, identifiants d'actifs et
d'appareils, photos, positions et valeurs saisies ne figurent pas dans le
rapport ou sont masqués au préalable. Les fichiers de licence n'en font jamais
partie.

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

Même un rapport masqué n'est pas anonyme : votre adresse électronique et votre
adresse de réponse sont des données personnelles ou peuvent être rattachées à
une personne. Le courriel est chiffré pendant le transport, mais pas de bout en
bout.

La base juridique est l'art. 6, par. 1, point b) du RGPD lorsque vous nous
écrivez en tant que client sous contrat, sinon le point f) (notre intérêt
légitime à répondre à votre demande). Vos droits d'accès, de rectification et
d'effacement restent inchangés ; écrivez à info@hecateapps.com.

À quoi ressemble le rapport, étape par étape : [Comment fonctionne le rapport de l'app](https://hecateapps.tertius.agenterp.com/fr/hecate/support/report/).

## Enfants

Hecate est un utilitaire professionnel et ne s'adresse pas aux enfants.

## Modifications de cette politique

Si le traitement des données de l'application change, cette page sera mise à
jour.
