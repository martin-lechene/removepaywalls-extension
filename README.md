# 🔓 RemovePaywalls Extension

Une extension Chrome qui supprime automatiquement les paywalls des articles de presse en utilisant [RemovePaywalls.com](https://removepaywalls.com/).FOR

## ✨ Fonctionnalités

- **🌍 Support universel** : Fonctionne avec des centaines de sites d'actualités
- **🤖 Détection automatique** : Détecte et contourne automatiquement les paywalls
- **⚡ Redirection intelligente** : Utilise RemovePaywalls.com pour un accès gratuit
- **🎯 Mode manuel** : Clic droit pour rediriger manuellement
- **🌐 Interface multilingue** : Support français et anglais
- **💾 Paramètres persistants** : Sauvegarde vos préférences
- **🎨 Interface moderne** : Design épuré et intuitif

## 📰 Sites Supportés

L'extension fonctionne avec des centaines de sites d'actualités, incluant :

### Journaux Majeurs
- **New York Times** - nytimes.com
- **Washington Post** - washingtonpost.com  
- **Wall Street Journal** - wsj.com
- **Bloomberg** - bloomberg.com
- **The Guardian** - theguardian.com
- **Financial Times** - ft.com
- **The Economist** - economist.com

### Publications Spécialisées
- **Harvard Business Review** - hbr.org
- **The Atlantic** - theatlantic.com
- **The New Yorker** - newyorker.com
- **Politico** - politico.com
- **Reuters** - reuters.com

### Et bien d'autres...
L'extension supporte plus de 200 domaines de sites d'actualités à travers le monde.

## 🛠️ Installation

### Installation en mode développeur

1. **Téléchargez le code source**
   ```bash
   git clone https://github.com/votre-username/removepaywalls-extension.git
   cd removepaywalls-extension
   ```

2. **Ouvrez Chrome et allez dans les extensions**
   - Tapez `chrome://extensions/` dans la barre d'adresse
   - Activez le "Mode développeur" (en haut à droite)

3. **Chargez l'extension**
   - Cliquez sur "Charger l'extension non empaquetée"
   - Sélectionnez le dossier `removepaywalls-extension`

4. **Configurez vos préférences**
   - Cliquez sur l'icône de l'extension dans la barre d'outils
   - Ou allez dans `chrome://extensions/` et cliquez sur "Options"

## 🎯 Utilisation

### Mode Automatique (Recommandé)
- L'extension détecte automatiquement les paywalls sur les sites supportés
- Redirection transparente vers RemovePaywalls.com
- Aucune action requise de votre part

### Mode Manuel
- Clic droit sur n'importe quel lien d'article
- Sélectionnez "Open with RemovePaywalls" dans le menu contextuel

### Comment ça marche
RemovePaywalls utilise des archives web (Archive.is, Wayback Machine, Google) pour fournir un accès gratuit aux articles payants.

## ⚙️ Configuration

### Paramètres disponibles

| Paramètre | Description | Options |
|-----------|-------------|---------|
| **Langue** | Interface de l'extension | Français, English |
| **Mode** | Type de redirection | Automatique, Manuel |

### Changer les paramètres

1. Cliquez sur l'icône de l'extension
2. Ou allez dans `chrome://extensions/` → RemovePaywalls → Options
3. Modifiez vos préférences
4. Cliquez sur "Save"

## 🔧 Développement

### Structure du projet

```
removepaywalls-extension/
├── manifest.json              # Configuration de l'extension
├── background.js             # Service worker principal
├── content.js               # Script de détection des paywalls
├── supported-domains.js     # Liste des domaines supportés
├── options.html             # Page de configuration
├── options.js               # Logique des options
├── test-integration.html   # Page de test
├── _locales/               # Fichiers de traduction
│   ├── en/messages.json   # Traductions anglaises
│   └── fr/messages.json   # Traductions françaises
└── icons/                  # Icônes de l'extension
    ├── icon16.svg         # Icône 16x16
    ├── icon48.svg         # Icône 48x48
    └── icon128.svg        # Icône 128x128
```

### Technologies utilisées

- **Manifest V3** : Dernière version des extensions Chrome
- **Service Worker** : Gestion en arrière-plan
- **Chrome APIs** : contextMenus, tabs, storage, scripting
- **Internationalisation** : Support multilingue natif
- **Détection intelligente** : Algorithmes de détection de paywalls

### Permissions requises

| Permission | Utilisation |
|------------|-------------|
| `contextMenus` | Menu clic droit |
| `tabs` | Gestion des onglets |
| `storage` | Sauvegarde des paramètres |
| `scripting` | Injection de scripts |
| `activeTab` | Accès à l'onglet actuel |

## 🧪 Tests

### Page de test intégrée
Ouvrez `test-integration.html` dans votre navigateur pour tester l'extension avec des liens d'articles paywallés.

### Sites de test recommandés
- New York Times (articles premium)
- Washington Post (articles premium)
- Wall Street Journal (articles premium)
- Bloomberg (articles premium)

## 🐛 Dépannage

### L'extension ne fonctionne pas

1. **Vérifiez que l'extension est activée**
   - Allez dans `chrome://extensions/`
   - Assurez-vous que l'extension est activée

2. **Rechargez l'extension**
   - Cliquez sur l'icône de rechargement dans `chrome://extensions/`

3. **Vérifiez les paramètres**
   - Assurez-vous que le mode est correctement configuré

### Problèmes de redirection

- **Mode automatique** : Vérifiez que le site est dans la liste des domaines supportés
- **Mode manuel** : Utilisez le clic droit sur les liens d'articles
- **RemovePaywalls.com inaccessible** : Vérifiez votre connexion internet

### Limitations

- Certains sites utilisent des "hard paywalls" côté serveur qui ne peuvent pas être contournés
- La disponibilité des articles dépend des archives web
- Certains sites peuvent bloquer l'accès aux archives

## 📝 Changelog

### Version 1.0
- ✅ Support universel des sites d'actualités (200+ domaines)
- ✅ Détection automatique des paywalls
- ✅ Redirection vers RemovePaywalls.com
- ✅ Menu contextuel pour redirection manuelle
- ✅ Interface multilingue (FR/EN)
- ✅ Paramètres persistants
- ✅ Design moderne et responsive
- ✅ Page de test intégrée

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Committez vos changements (`git commit -am 'Ajout nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🔗 Liens utiles

- [RemovePaywalls.com](https://removepaywalls.com/) - Service de suppression de paywalls
- [Documentation Chrome Extensions](https://developer.chrome.com/docs/extensions/)
- [Manifest V3](https://developer.chrome.com/docs/extensions/mv3/intro/)

## ⚠️ Avertissement

Cette extension est destinée à un usage éducatif et de recherche. Respectez les conditions d'utilisation des services concernés et les lois locales sur le droit d'auteur.

---

**Développé avec ❤️ pour l'accès libre à l'information**