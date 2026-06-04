$r = Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing -TimeoutSec 15
Write-Host "STATUS: $($r.StatusCode)"
Write-Host "LENGTH: $($r.Content.Length)"
$h = $r.Content

if($h -match 'Welcome back'){Write-Host 'OK: Welcome back greeting'}
if($h -match 'Could Not Load'){Write-Host 'ERROR: courses not loading from Supabase'}
if($h -match 'Advanced React'){Write-Host 'OK: Course - Advanced React Patterns (from DB)'}
if($h -match 'Data Structures'){Write-Host 'OK: Course - Data Structures (from DB)'}
if($h -match 'Design Systems'){Write-Host 'OK: Course - UI/UX Design Systems (from DB)'}
if($h -match 'Learning Activity'){Write-Host 'OK: Activity tile present'}
if($h -match 'Daily Streak'){Write-Host 'OK: Streak indicator present'}
if($h -match 'Dashboard'){Write-Host 'OK: Sidebar - Dashboard nav item'}
if($h -match 'Courses'){Write-Host 'OK: Sidebar - Courses nav item'}
if($h -match 'Analytics'){Write-Host 'OK: Sidebar - Analytics nav item'}
if($h -match 'Settings'){Write-Host 'OK: Sidebar - Settings nav item'}
if($h -match 'Offline Mock'){Write-Host 'BUG: Mock mode still present!'}
if($h -match '328 hours'){Write-Host 'BUG: Extra stats still present!'}
if($h -match 'framer-motion'){Write-Host 'OK: Framer Motion loaded'}
if($h -match 'scale'){Write-Host 'OK: Scale animations detected'}
if($h -match 'animate-pulse'){Write-Host 'OK: Pulse animations detected'}
if($h -match 'grid-cols-1'){Write-Host 'OK: Responsive grid (mobile)'}
if($h -match 'md:grid-cols-2'){Write-Host 'OK: Responsive grid (tablet)'}
if($h -match 'lg:grid-cols-3'){Write-Host 'OK: Responsive grid (desktop)'}
if($h -match 'Portal'){Write-Host 'OK: Brand name Portal present'}
if($h -match 'Alex'){Write-Host 'OK: Student name Alex present'}
