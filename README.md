# Site Web CV - Curriculum Vitae Interactif

Un site web moderne et professionnel pour créer et présenter votre CV en ligne avec des fonctionnalités d'édition en direct.

## 🌟 Fonctionnalités

### Édition en Direct
- **Modification en ligne** : Cliquez sur n'importe quel texte pour le modifier directement
- **Sauvegarde automatique** : Vos modifications sont sauvegardées automatiquement dans le navigateur
- **Ajout dynamique** : Ajoutez de nouvelles expériences, formations et projets en un clic

### Sections Complètes
- ✅ **En-tête avec photo** : Photo de profil personnalisable
- ✅ **Informations de contact** : Email, téléphone, localisation, site web
- ✅ **Expérience professionnelle** : Timeline interactive avec dates et responsabilités
- ✅ **Formation académique** : Parcours éducatif détaillé
- ✅ **Compétences techniques** : Barres de progression animées par catégorie
- ✅ **Projets réalisés** : Portfolio de vos réalisations avec tags
- ✅ **Langues** : Niveau de maîtrise avec indicateurs visuels
- ✅ **Réseaux sociaux** : Liens vers vos profils professionnels

### Fonctionnalités Avancées
- 🖨️ **Impression optimisée** : Version imprimable professionnelle
- 💾 **Export JSON** : Exportez vos données pour sauvegarde ou partage
- 📱 **Design responsive** : S'adapte à tous les écrans (mobile, tablette, desktop)
- 🎨 **Animations fluides** : Transitions et effets visuels modernes
- 🔄 **Navigation fluide** : Défilement doux entre les sections
- 💡 **Highlight actif** : Section active mise en évidence dans la navigation

## 📁 Structure des Fichiers

```
cv/
│
├── cv.html          # Page principale du CV
├── style.css        # Styles CSS complets
├── script.js        # Fonctionnalités JavaScript
├── index.html       # Page d'accueil (formulaire de contact)
└── README.md        # Documentation
```

## 🚀 Installation et Utilisation

### Installation Simple
1. Téléchargez tous les fichiers dans un même dossier
2. Ouvrez `cv.html` dans votre navigateur web
3. C'est tout ! Aucune installation supplémentaire requise

### Personnalisation

#### 1. Modifier les Informations Personnelles
Cliquez directement sur les textes dans le navigateur pour les modifier :
- Nom et titre professionnel
- Biographie
- Coordonnées de contact

#### 2. Changer la Photo de Profil
- Cliquez sur la photo de profil
- Entrez l'URL de votre nouvelle photo
- Ou remplacez l'URL dans le code HTML

#### 3. Ajouter des Éléments
Utilisez les boutons "+ Ajouter" pour :
- Ajouter une expérience professionnelle
- Ajouter une formation
- Ajouter un projet

#### 4. Supprimer des Éléments
Cliquez sur le bouton "Supprimer" qui apparaît sur les éléments ajoutés

#### 5. Modifier les Compétences
Dans le fichier `cv.html`, modifiez les pourcentages dans les barres de compétences :
```html
<div class="skill-progress" style="width: 90%"></div>
```

## 🎨 Personnalisation des Couleurs

Dans le fichier `style.css`, modifiez les variables CSS :

```css
:root {
    --primary-color: #2c3e50;      /* Couleur principale */
    --secondary-color: #3498db;    /* Couleur secondaire */
    --accent-color: #e74c3c;       /* Couleur d'accent */
    --text-color: #333;            /* Couleur du texte */
    --light-bg: #f8f9fa;           /* Fond clair */
}
```

## 📱 Responsive Design

Le CV s'adapte automatiquement à toutes les tailles d'écran :
- **Desktop** : Affichage complet avec grilles multi-colonnes
- **Tablette** : Adaptation des colonnes pour un meilleur confort
- **Mobile** : Affichage en une colonne pour une lecture optimale

## 🖨️ Impression

Pour imprimer votre CV :
1. Cliquez sur le bouton "Imprimer" dans la navigation
2. Ou utilisez Ctrl+P (Windows) / Cmd+P (Mac)
3. Le CV sera automatiquement formaté pour l'impression

Les éléments suivants sont masqués à l'impression :
- Navigation
- Boutons d'action
- Pied de page

## 💾 Sauvegarde et Export

### Sauvegarde Automatique
Vos modifications sont automatiquement sauvegardées dans le navigateur (localStorage)

### Export JSON
Cliquez sur "Exporter en JSON" dans le pied de page pour :
- Sauvegarder vos données
- Partager votre CV
- Créer une sauvegarde externe

## 🌐 Hébergement en Ligne

Pour mettre votre CV en ligne :

### Option 1 : GitHub Pages (Gratuit)
1. Créez un compte GitHub
2. Créez un nouveau repository
3. Uploadez vos fichiers
4. Activez GitHub Pages dans les paramètres
5. Votre CV sera accessible à : `https://votre-nom.github.io/nom-repo`

### Option 2 : Netlify (Gratuit)
1. Créez un compte sur Netlify
2. Glissez-déposez votre dossier
3. Votre CV sera en ligne en quelques secondes

### Option 3 : Serveur Web Personnel
Uploadez les fichiers sur votre serveur via FTP

## 🔧 Technologies Utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Styles modernes avec Flexbox et Grid
- **JavaScript (Vanilla)** : Fonctionnalités interactives
- **Font Awesome** : Icônes professionnelles
- **LocalStorage API** : Sauvegarde locale des données

## 📝 Conseils d'Utilisation

### Pour un CV Professionnel
1. **Photo** : Utilisez une photo professionnelle de qualité
2. **Contenu** : Soyez concis et pertinent
3. **Compétences** : Ne listez que les compétences maîtrisées
4. **Projets** : Mettez en avant vos meilleures réalisations
5. **Mise à jour** : Gardez votre CV à jour régulièrement

### Optimisation SEO
Pour améliorer le référencement :
1. Modifiez la balise `<title>` avec votre nom
2. Ajoutez des meta descriptions
3. Utilisez des mots-clés pertinents dans votre contenu

## 🐛 Dépannage

### Le CV ne s'affiche pas correctement
- Vérifiez que tous les fichiers sont dans le même dossier
- Assurez-vous d'avoir une connexion internet (pour Font Awesome)
- Essayez un autre navigateur

### Les modifications ne sont pas sauvegardées
- Vérifiez que le JavaScript est activé
- Videz le cache du navigateur
- Vérifiez la console pour les erreurs

### L'impression ne fonctionne pas
- Utilisez Chrome ou Firefox pour de meilleurs résultats
- Vérifiez les paramètres d'impression de votre navigateur

## 📄 Licence

Ce projet est libre d'utilisation. Vous pouvez le modifier et le distribuer librement.

## 🤝 Contribution

N'hésitez pas à améliorer ce projet :
- Ajoutez de nouvelles fonctionnalités
- Améliorez le design
- Corrigez les bugs
- Partagez vos suggestions

## 📞 Support

Pour toute question ou problème :
- Consultez la documentation
- Vérifiez la console du navigateur pour les erreurs
- Testez dans différents navigateurs

## 🎓 Crédits

Développé avec ❤️ pour faciliter la création de CV professionnels en ligne.

---

**Bonne chance dans votre recherche d'emploi ! 🚀**
