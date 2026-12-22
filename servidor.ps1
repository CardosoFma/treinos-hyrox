# Servidor local para testar o app: http://localhost:8123
$raiz = $PSScriptRoot
$l = New-Object Net.HttpListener
$l.Prefixes.Add('http://localhost:8123/'); $l.Start()
Write-Output 'Treinos HYROX em http://localhost:8123'
$tipos = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.jpg'='image/jpeg'; '.png'='image/png'; '.svg'='image/svg+xml'; '.webp'='image/webp'; '.webmanifest'='application/manifest+json' }
while ($l.IsListening) {
  $c = $l.GetContext()
  try {
    $rel = $c.Request.Url.LocalPath.TrimStart('/'); if (-not $rel) { $rel = 'index.html' }
    $f = [IO.Path]::GetFullPath((Join-Path $raiz $rel))
    $tipo = $tipos[[IO.Path]::GetExtension($f)]
    if ($tipo -and $f.StartsWith($raiz + '\') -and (Test-Path -LiteralPath $f -PathType Leaf)) {
      $b = [IO.File]::ReadAllBytes($f)
      $c.Response.ContentType = $tipo
      $c.Response.Headers.Add('Cache-Control', 'no-store')
      $c.Response.OutputStream.Write($b, 0, $b.Length)
    } else { $c.Response.StatusCode = 404 }
  } catch {} finally { try { $c.Response.Close() } catch {} }
}
