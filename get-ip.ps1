# Script pour obtenir l'adresse IP locale
Write-Host "`n🌐 Adresses IP locales:" -ForegroundColor Cyan
Write-Host ""

$adapters = Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike "127.*" -and $_.IPAddress -notlike "169.254.*" }

if ($adapters) {
    foreach ($adapter in $adapters) {
        $interface = Get-NetAdapter | Where-Object { $_.InterfaceIndex -eq $adapter.InterfaceIndex }
        Write-Host "  $($adapter.IPAddress) - $($interface.Name)" -ForegroundColor Green
    }
    Write-Host ""
    Write-Host "📱 Pour accéder au serveur APK depuis votre téléphone:" -ForegroundColor Yellow
    Write-Host "   http://$($adapters[0].IPAddress):8080/download" -ForegroundColor Cyan
} else {
    Write-Host "  Aucune adresse IP trouvée" -ForegroundColor Red
}

Write-Host ""
