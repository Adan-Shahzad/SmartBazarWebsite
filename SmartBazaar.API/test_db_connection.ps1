# Test Supabase Database Connection
Write-Host "Testing Supabase Database Connection..." -ForegroundColor Cyan

$connectionString = "Host=db.hatgzktkmsmzstoahrta.supabase.co;Port=5432;Database=postgres;Username=postgres;Password=S!ddeeq5696;Timeout=10"

try {
    Add-Type -Path "C:\Program Files\dotnet\shared\Microsoft.NETCore.App\*\System.Data.Common.dll" -ErrorAction SilentlyContinue
    
    # Use psql if available, otherwise use .NET
    Write-Host "Attempting to connect to: db.hatgzktkmsmzstoahrta.supabase.co:5432" -ForegroundColor Yellow
    
    # Try using telnet-like test
    $client = New-Object System.Net.Sockets.TcpClient
    $client.ReceiveTimeout = 5000
    $client.SendTimeout = 5000
    
    Write-Host "Connecting..." -ForegroundColor Yellow
    $client.Connect("db.hatgzktkmsmzstoahrta.supabase.co", 5432)
    
    if ($client.Connected) {
        Write-Host "✓ Successfully connected to Supabase database server!" -ForegroundColor Green
        $client.Close()
    }
} catch {
    Write-Host "✗ Failed to connect to Supabase database!" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    
    # Try alternative hostname
    Write-Host "`nTrying pooler connection..." -ForegroundColor Yellow
    try {
        $client2 = New-Object System.Net.Sockets.TcpClient
        $client2.ReceiveTimeout = 5000
        $client2.SendTimeout = 5000
        $client2.Connect("aws-0-ap-southeast-1.pooler.supabase.com", 6543)
        
        if ($client2.Connected) {
            Write-Host "✓ Pooler connection works!" -ForegroundColor Green
            Write-Host "Use this connection string instead:" -ForegroundColor Yellow
            Write-Host "Host=aws-0-ap-southeast-1.pooler.supabase.com;Port=6543;Database=postgres;Username=postgres.hatgzktkmsmzstoahrta;Password=S!ddeeq5696" -ForegroundColor Cyan
            $client2.Close()
        }
    } catch {
        Write-Host "✗ Pooler also failed: $($_.Exception.Message)" -ForegroundColor Red
    }
}
