$memoryPath = 'C:\Users\jvelfer544\Documents\Proyecto predeterminado\MEMORY.md'
$content = Get-Content $memoryPath -Raw

$addition = @'

## Constitucion actualizada
- Revisada y aprobada por el usuario.
- Copiada a docs/constitution.md (ubicacion estandar del flujo SDD).
- Cambios: Principio 2 ahora menciona specs/NNN-nombre/. Principio 3 clarifica que son funciones de calculo puro. Principio 4 menciona node --test. Principio 5 especifica clave biblioteca-prestamos.'

$content = $content + $addition
Set-Content -Path $memoryPath -Value $content -Encoding utf8
Write-Host 'MEMORY.md actualizado'