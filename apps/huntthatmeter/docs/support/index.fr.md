# Assistance — HuntThatMeter

Aide pour [HuntThatMeter](../index.md), l’app de relevé de compteurs pour iPhone et iPad.
L’app est en phase de test (TestFlight). Vous avez trouvé un bogue ou vous avez une
question ? Voici comment nous joindre.

## Contact

!!! note "Adresse de contact"
    **E-mail :** `kubisch-gemacht3p@icloud.com` (objet commençant par « HuntThatMeter »)

Pour signaler un problème, le plus rapide est de **joindre le journal** (voir
[Partager le journal](#partager-le-journal)) et d’ajouter une ligne sur ce que vous avez
fait et ce que vous attendiez.

## Retour via TestFlight

- Dans TestFlight, ouvrez HuntThatMeter et touchez **Envoyer un feedback bêta**. Vous
  pouvez joindre une capture d’écran et écrire quelques mots.
- Ou faites une capture d’écran dans l’app et choisissez **Partager un feedback bêta** dans
  l’aperçu.
- Une capture de l’écran avec une ligne sur ce qui ne va pas est plus précise qu’une
  description de mémoire.

## Partager le journal

1. Ouvrez **Réglages** (engrenage) › **Logs**.
2. Touchez **Partager**. L’écran du rapport s’ouvre.
3. Envoyez le rapport par e-mail à l’adresse ci-dessus ou partagez-le autrement.

Le rapport contient l’app, la version, l’appareil, la langue et les lignes du journal. Il
ne contient **ni relevés, ni noms, ni identifiants**. Il ne quitte votre appareil que si
vous l’envoyez.

## Questions fréquentes

### L’app est-elle sur l’App Store ?
Pas encore. Elle est en test via TestFlight.

### Que puis-je tester ?
La première version sait créer une maison, ajouter des compteurs avec un assistant,
imprimer une étiquette QR par compteur, relever une valeur à l’appareil photo ou au clavier
avec un contrôle de plausibilité, montrer l’historique avec un graphique, exporter en PDF ou
CSV et envoyer des rappels. Certaines lignes des Réglages sont grisées exprès : ces
fonctions sont prévues et pas encore développées.

### L’appareil photo a lu le mauvais nombre.
La lecture par appareil photo peut se tromper d’afficheur, surtout avec les afficheurs à
sept segments. Vous voyez toujours la valeur et vous la confirmez avant qu’elle soit
enregistrée. Si elle est fausse, corrigez-la au clavier et, si vous voulez, envoyez-nous la
photo avec votre retour. C’est le but du test.

### Puis-je utiliser l’app sans appareil photo ?
Oui. La saisie au clavier fonctionne toujours, avec les mêmes contrôles. Si vous refusez
l’appareil photo, l’app affiche une phrase et un bouton qui ouvre les Réglages d’iOS.

### L’app refuse ma valeur.
L’app refuse une valeur inférieure au dernier relevé et prévient en cas de changement
inhabituel ou de zéro. Si le compteur affiche vraiment cette valeur, par exemple après une
panne, vous pouvez le consigner comme incident.

### J’ai refusé la localisation. L’app fonctionne-t-elle quand même ?
Oui. Un relevé est enregistré sans position. La localisation est facultative et n’est
utilisée que pendant l’utilisation de l’app.

### Comment ouvrir un compteur depuis son étiquette QR ?
Scannez l’étiquette imprimée avec l’appareil photo de l’app ou avec le scanner du système.
L’app s’ouvre sur le relevé de ce compteur. Pour l’instant, les étiquettes s’ouvrent par le
schéma de lien propre à l’app.

### Où sont mes données ? Y a-t-il une sauvegarde ?
Uniquement sur votre appareil, dans l’espace propre à l’app. Il n’y a ni compte ni copie sur
un serveur : **supprimer l’app supprime les données**. La synchronisation iCloud est prévue,
pas encore développée. Exportez un PDF ou un CSV si vous voulez une copie.

### L’app a-t-elle besoin d’internet ?
Non, sauf pour le fond de carte où vous choisissez un lieu, chargé par Plans d’Apple. Voir
la [politique de confidentialité](../privacy/index.md).

### Puis-je changer la langue ?
Oui : Réglages › Langue. Anglais, allemand, espagnol et français.

## Limites connues

- La lecture par appareil photo n’a pas encore été mesurée sur beaucoup d’afficheurs réels.
  Les afficheurs à sept segments peuvent être mal lus ; c’est donc toujours la personne qui
  confirme la valeur.
- La saisie au clavier fonctionne toujours.
- Les données ne sont que sur l’appareil. Supprimer l’app les supprime.
- Synchronisation iCloud, logements et coûts, relevé par lien, rôles et compteurs radio sont
  prévus et ne sont pas dans cette version.

---

Voir aussi la [politique de confidentialité](../privacy/index.md).
