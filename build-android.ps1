# Script pour générer le build Android
Write-Host "Configuration du projet EAS..." -ForegroundColor Cyan

# Créer le projet EAS si nécessaire
$projectId = (Get-Content app.json | ConvertFrom-Json).expo.extra?.eas?.projectId
if (-not $projectId) {
    Write-Host "Création du projet EAS..." -ForegroundColor Yellow
    $response = "y"
    $response | eas build:configure --platform android
}

Write-Host "`nGénération du build Android..." -ForegroundColor Cyan
Write-Host "Cela peut prendre plusieurs minutes..." -ForegroundColor Yellow
Write-Host ""

eas build --platform android --profile preview

Write-Host "`n✅ Build terminé!" -ForegroundColor Green
Write-Host "`nPour télécharger l'APK, utilisez le lien fourni ci-dessus." -ForegroundColor Cyan
Write-Host "Ou exécutez: eas build:list" -ForegroundColor Cyan
