# Junta o app em um unico arquivo: treinos-hyrox.html
$r = $PSScriptRoot
$utf8 = New-Object Text.UTF8Encoding($false)
function Read-Texto($n) { [IO.File]::ReadAllText((Join-Path $r $n), $utf8) }
$h = Read-Texto 'index.html'
$h = $h.Replace('<link rel="stylesheet" href="estilo.css">', "<style>`n" + (Read-Texto 'estilo.css') + '</style>')
# O arquivo unico nao usa manifesto nem icones externos
$h = [regex]::Replace($h, "(?m)^<link rel=.(manifest|icon|apple-touch-icon).*\r?\n", "")
# As figuras entram como texto (base64), antes do script que as usa
$figs = Get-ChildItem (Join-Path $r "figuras") -Filter *.webp | ForEach-Object { "'" + $_.BaseName + "':'data:image/webp;base64," + [Convert]::ToBase64String([IO.File]::ReadAllBytes($_.FullName)) + "'" }
$h = $h.Replace("<script src=`"figuras.js`"></script>", "<script>window.FIG_DADOS={" + ($figs -join ",`n") + "}</script>`n<script src=`"figuras.js`"></script>")
foreach ($j in 'letras.js', 'figuras.js', 'dados.js', 'equipamentos.js', 'plano.js', 'app.js') {
  $h = $h.Replace("<script src=`"$j`"></script>", "<script>`n" + (Read-Texto $j) + '</script>')
}
[IO.File]::WriteAllText((Join-Path $r 'treinos-hyrox.html'), $h, $utf8)
Write-Output 'Pronto: treinos-hyrox.html'
