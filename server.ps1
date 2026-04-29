$port = 8080
$folder = "c:\Users\Lenovo\Desktop\ANTIGRAVITY"

Write-Host "Starting server at http://localhost:$port/"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $response = $context.Response
        $request = $context.Request
        
        $localPath = $folder + $request.Url.LocalPath.Replace("/", "\")
        
        # Default to INDEX.HTML or index.html if root is requested
        if ($localPath.EndsWith("\")) { 
            if (Test-Path ($localPath + "INDEX.HTML")) {
                $localPath += "INDEX.HTML" 
            } else {
                $localPath += "index.html" 
            }
        }
        
        if (Test-Path $localPath -PathType Leaf) {
            try {
                $buffer = [System.IO.File]::ReadAllBytes($localPath)
                $response.ContentLength64 = $buffer.Length
                
                $ext = [System.IO.Path]::GetExtension($localPath).ToLower()
                if ($ext -eq ".html") { $response.ContentType = "text/html; charset=utf-8" }
                elseif ($ext -eq ".css") { $response.ContentType = "text/css; charset=utf-8" }
                elseif ($ext -eq ".js") { $response.ContentType = "application/javascript; charset=utf-8" }
                elseif ($ext -eq ".png") { $response.ContentType = "image/png" }
                elseif ($ext -eq ".jpg" -or $ext -eq ".jpeg") { $response.ContentType = "image/jpeg" }
                elseif ($ext -eq ".gif") { $response.ContentType = "image/gif" }
                elseif ($ext -eq ".svg") { $response.ContentType = "image/svg+xml" }
                
                $response.OutputStream.Write($buffer, 0, $buffer.Length)
            } catch {
                $response.StatusCode = 500
            }
        } else {
            $response.StatusCode = 404
        }
        $response.OutputStream.Close()
    }
} finally {
    $listener.Stop()
}
