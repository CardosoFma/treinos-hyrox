# Recebe do navegador as imagens geradas e grava na pasta figuras (só aceita chamadas deste PC)
$dir = Join-Path (Split-Path $PSScriptRoot) 'figuras'; New-Item -ItemType Directory -Force $dir | Out-Null
$l = New-Object Net.HttpListener; $l.Prefixes.Add('http://localhost:8124/'); $l.Start()
while ($l.IsListening) {
  $c = $l.GetContext(); $n = $c.Request.Url.AbsolutePath.Trim('/')
  $c.Response.Headers.Add('Access-Control-Allow-Origin', 'http://localhost:8123')
  if ($n -eq 'fim') { $c.Response.Close(); break }
  if ($c.Request.HttpMethod -eq 'POST' -and $n -match '^[A-Za-z]+(-g)?\.(webp|png|json)$') {
    $f = [IO.File]::Create((Join-Path $dir $n)); $c.Request.InputStream.CopyTo($f); $f.Close()
  } else { $c.Response.StatusCode = 400 }
  $c.Response.Close()
}
$l.Stop()
