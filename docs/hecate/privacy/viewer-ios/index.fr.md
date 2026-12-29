---
description: "Confidentialité de Hecate Viewer pour iPhone et iPad : caméra seulement pour scanner, position avec votre accord, actifs en mémoire seulement."
---

# Politique de confidentialité — Hecate Viewer (iPhone)

**Date d'effet :** 29/12/2026
**Développeur :** Matthias Morath

Hecate Viewer est un **moniteur en lecture seule**. Il se connecte à un broker
MQTT que vous configurez et **affiche** les actifs qui y sont publiés. C'est
un abonné, pas un capteur.

## Ce que nous collectons

**Rien.** Le viewer :

- n'exécute **aucune analyse, publicité ou suivi de tiers** ;
- n'a **pas de comptes utilisateurs** et ne demande aucune donnée
  personnelle ;
- n'utilise la **caméra que** lorsque vous choisissez de scanner un QR de
  configuration ou le code de jumelage d'une Apple TV dans les réglages — aucune
  image n'est stockée ni transmise ;
- utilise votre **position** pour le point « vous êtes ici » sur la carte en
  direct, *et seulement si vous accordez l'autorisation*. Elle n'est pas stockée
  et ne va pas à votre broker. Refusez ou révoquez l'autorisation à tout moment ;
  la carte perd simplement le point bleu.

Il n'existe **aucun backend hébergé par le développeur**. Le développeur ne
reçoit aucune de vos données.

## Ce qu'il affiche

L'application **s'abonne** au broker que vous lui indiquez et montre les données
d'actifs reçues — les objets, leurs champs saisis et les informations de
position ou de profil que le broker détient déjà. Ces données sont créées
ailleurs (par l'application de saisie) et gouvernées entièrement par **votre**
broker et ses permissions. Les actifs reçus ne sont conservés qu'**en
mémoire** ; quitter l'application les efface. Avant cela, l'application supprime
un actif de la mémoire quand sa durée d'affichage est écoulée. Elle est de 24
heures après le dernier message par défaut ; vous pouvez la modifier ou la
lever.

## Où vont les données

Le viewer ne fait que **lire** votre broker. Il ne publie jamais, n'écrit jamais
et ne transmet aucune donnée au développeur. Il existe deux autres connexions :

- **Apple, pour la carte.** La carte en direct et la carte d'un actif chargent
  leurs tuiles auprès d'Apple. Chaque demande indique à Apple la partie de la
  carte affichée, donc à peu près où se trouvent les actifs, et, comme toute
  requête sur Internet, votre adresse IP.
- **Votre Apple TV, si vous le choisissez.** « Envoyer à l'Apple TV » envoie une
  configuration de broker, mot de passe compris, et le nom de votre appareil une
  seule fois, chiffrés, par votre réseau local directement à l'Apple TV dont vous
  avez scanné et confirmé le code ; jamais par Internet.

## Stockage et sécurité

- L'application ne conserve que les **réglages de connexion au broker** que vous
  saisissez (pour se reconnecter), plus un cache des **documents de profil** du
  broker (descriptions de flux de travail ; leur contenu est décidé par la
  personne qui les publie).
- Tout mot de passe est conservé dans le **trousseau iOS** — jamais en clair,
  jamais dans les journaux. Le journal d'événements reste sur l'appareil. Il ne
  contient ni mot de passe ni valeurs de champs d'actifs, mais peut citer le
  nom, l'adresse et les topics d'un broker ainsi que des identifiants d'actifs.
- Les connexions au broker peuvent utiliser **TLS** (`mqtts`) pour chiffrer
  les données en transit.

## Vos choix

- **Position et caméra** peuvent être accordées, refusées ou révoquées à tout
  moment dans les réglages iOS ; les deux sont optionnelles.
- Supprimez une configuration de broker (et son mot de passe du trousseau) à
  tout moment dans les réglages de l'application. Les données affichées
  relèvent des règles de rétention et d'accès de *votre* broker.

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
