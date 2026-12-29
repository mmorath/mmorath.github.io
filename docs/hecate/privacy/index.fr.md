---
hide:
  - toc
description: "Aperçu de la confidentialité des apps Hecate : chaque app a sa propre politique, aucune n'utilise de backend, d'analytique tierce ni de suivi."
---

# Confidentialité

Chaque application Hecate a sa **propre** politique de confidentialité, car
chacune traite les données différemment. Choisissez l'application que vous
utilisez :

<div class="grid cards" markdown>

-   :material-cellphone: __Application de saisie__

    ---

    Enregistre des actifs, y compris la **position** et une identité
    d'appareil — des données personnelles au sens du RGPD.

    [:octicons-arrow-right-24: Confidentialité saisie](capture/index.md)

-   :material-map-marker-radius: __Hecate Viewer__ · iPhone & iPad

    ---

    Un pur abonné avec carte en direct. Position uniquement pour le point « vous
    êtes ici » ; les actifs restent **en mémoire uniquement**. La carte charge
    des tuiles auprès d'Apple.

    [:octicons-arrow-right-24: Confidentialité du viewer](viewer-ios/index.md)

-   :material-android: __Hecate Viewer__ · Android

    ---

    Un pur abonné avec carte en direct. Les actifs restent **en mémoire
    uniquement**. La carte charge des tuiles d'OpenFreeMap.

    [:octicons-arrow-right-24: Confidentialité Viewer Android](viewer/index.md)

-   :material-television: __Viewer Apple TV__ · *prévu*

    ---

    Un pur abonné. Pas de caméra, pas de position, pas de comptes. La carte
    charge des tuiles auprès d'Apple.

    [:octicons-arrow-right-24: Confidentialité viewer](viewer-tvos/index.md)

-   :material-monitor: __Hecate Viewer__ · Windows, macOS, Linux

    ---

    Lit le broker, **ne saisit rien et ne publie aucun actif**. La carte charge
    des tuiles d'OpenFreeMap.

    [:octicons-arrow-right-24: Confidentialité Viewer desktop](viewer-desktop/index.md)

-   :material-tune-variant: __Application admin__

    ---

    Rédige les profils et détient les identifiants du broker. **Aucune
    télémétrie vers nous.**

    [:octicons-arrow-right-24: Confidentialité admin](admin/index.md)

</div>

Pour toutes les applications Hecate : **aucun backend du développeur**, **aucune
analyse tierce**, **aucun suivi**. Vos données vont au broker MQTT que *vous*
configurez et contrôlez. Les autres connexions d'une application, par exemple
pour la carte ou la lecture de codes sur Android, sont décrites dans sa
politique.
