# MK AI Windows Helper - run on MK PC. Only approved apps. No password stored.
$apps=@{fortnite='com.epicgames.launcher://apps/fn?action=launch&silent=true';chrome='chrome';discord='discord';spotify='spotify'}
Write-Host "MK AI Helper ready. Type: open fortnite / open chrome / lock / exit"
while($true){$c=Read-Host "MK AI"; if($c -eq 'exit'){break}; if($c -eq 'lock'){rundll32.exe user32.dll,LockWorkStation}; if($c -match '^open (.+)$'){$a=$Matches[1].Trim().ToLower(); if($apps.ContainsKey($a)){Start-Process $apps[$a]}else{Write-Host "Not approved: $a"}}}
