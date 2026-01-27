# Guide de Build Android pour Installation Locale

## Prérequis

1. **Installer EAS CLI** (si ce n'est pas déjà fait):
   ```bash
   npm install -g eas-cli
   ```

2. **Se connecter à Expo** (si ce n'est pas déjà fait):
   ```bash
   eas login
   ```

3. **Installer les dépendances du projet**:
   ```bash
   npm install
   ```

## Génération du Build Android

### Configuration Initiale du Projet EAS

**Important:** La première fois, vous devez configurer le projet EAS:

1. Ouvrez un terminal dans le dossier du projet
2. Exécutez: `eas build:configure`
3. Répondez `y` (yes) pour créer automatiquement le projet EAS

### Option 1: Build Cloud (Recommandé - Fonctionne sur Windows)

Cette option génère l'APK sur les serveurs Expo (plus simple):

```bash
npm run build:android
```

**Note:** 
- Le build prend environ 10-20 minutes
- Vous recevrez un lien de téléchargement une fois le build terminé
- Le lien sera affiché dans le terminal et envoyé par email
- Vous pouvez aussi voir vos builds avec: `eas build:list`

### Option 2: Build Local (Linux/macOS uniquement)

⚠️ **Non disponible sur Windows** - Cette option nécessite macOS ou Linux.

Si vous êtes sur macOS/Linux, cette option génère l'APK directement sur votre machine:

```bash
npm run build:android:local
```

Le fichier APK sera généré dans le dossier `builds/` à la racine du projet.

**Prérequis pour build local:**
- Android SDK installé
- Java JDK 11 ou supérieur
- Variables d'environnement ANDROID_HOME configurées

## Téléchargement et Installation de l'APK

### Méthode 1: Lien Direct (Build Cloud)

Après le build cloud, vous recevrez un lien de téléchargement. Vous pouvez:
1. Ouvrir le lien directement sur votre téléphone Android
2. Télécharger l'APK
3. L'installer (autoriser les sources inconnues si nécessaire)

### Méthode 2: Servir l'APK Localement (Build Local)

Si vous avez généré un build local, vous pouvez servir l'APK via un serveur local:

```bash
npm run serve:apk
```

Le serveur démarrera sur `http://localhost:8080`

**Pour accéder depuis votre téléphone Android:**

1. **Trouver votre adresse IP locale:**
   - Windows: `ipconfig` (cherchez "IPv4 Address")
   - macOS/Linux: `ifconfig` ou `ip addr`

2. **Sur le même réseau WiFi:**
   - Sur votre téléphone Android, ouvrez: `http://[VOTRE_IP]:8080/download`
   - Exemple: `http://192.168.1.100:8080/download`
   - Téléchargez et installez l'APK

### Méthode 3: Via USB (ADB)

Si vous avez Android Debug Bridge installé:

```bash
# Téléchargez d'abord l'APK depuis le lien EAS, puis:
adb install [chemin-vers-l-apk].apk
```

### Méthode 4: Partage de Fichiers

1. Téléchargez l'APK sur votre ordinateur depuis le lien EAS
2. Transférez-le vers votre téléphone (USB, email, cloud, etc.)
3. Ouvrez-le depuis le gestionnaire de fichiers Android
4. Installez (autoriser les sources inconnues si nécessaire)

## Structure des Fichiers

- `eas.json` - Configuration EAS Build
- `app.json` - Configuration de l'application (package Android: `com.yamscounter.app`)
- `serve-apk.js` - Script pour servir l'APK localement
- `builds/` - Dossier contenant les builds générés (créé automatiquement)

## Dépannage

### Erreur: "EAS CLI not found"
```bash
npm install -g eas-cli
```

### Erreur: "Not authenticated"
```bash
eas login
```

### Erreur lors du build local
Assurez-vous d'avoir:
- Android SDK installé
- Java JDK 11 ou supérieur
- Variables d'environnement configurées

### L'APK ne s'installe pas sur Android
- Vérifiez que "Sources inconnues" est activé dans les paramètres Android
- Vérifiez que l'APK n'est pas corrompu (téléchargez-le à nouveau)
