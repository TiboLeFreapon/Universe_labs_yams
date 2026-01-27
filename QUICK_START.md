# 🚀 Guide Rapide - Build Android

## Étapes Rapides

### 1. Configuration Initiale (Première fois uniquement)

Ouvrez PowerShell dans ce dossier et exécutez:

```powershell
eas build:configure
```

Quand on vous demande de créer un projet EAS, tapez `y` et appuyez sur Entrée.

### 2. Générer le Build

```powershell
npm run build:android
```

⏱️ **Temps d'attente:** 10-20 minutes

Le build se fait sur les serveurs Expo. Vous verrez:
- Un lien de suivi dans le terminal
- Un email avec le lien de téléchargement une fois terminé
- Ou utilisez: `eas build:list` pour voir tous vos builds

### 3. Télécharger et Installer

1. **Ouvrez le lien de téléchargement** sur votre téléphone Android
2. **Téléchargez l'APK**
3. **Installez** (autorisez les "sources inconnues" si demandé)

## 📱 Alternative: Servir Localement

Si vous avez téléchargé l'APK sur votre PC et voulez le servir localement:

1. **Créez le dossier builds/** (s'il n'existe pas)
2. **Placez l'APK** dans `builds/`
3. **Démarrez le serveur:**
   ```powershell
   npm run serve:apk
   ```
4. **Trouvez votre IP locale:**
   ```powershell
   npm run get-ip
   ```
5. **Sur votre téléphone:** Ouvrez `http://[VOTRE_IP]:8080/download`

## ❓ Besoin d'aide?

Consultez `BUILD_GUIDE.md` pour plus de détails.
