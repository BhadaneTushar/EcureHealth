# Registers (or removes) the weekday bug count task for the current Windows user.
#   powershell -ExecutionPolicy Bypass -File register-task.ps1 [-At 11:00] [-Remove]
param([string]$At = '11:00', [switch]$Remove)
$ErrorActionPreference = 'Stop'
$name = 'BugCountChatMessage'

if ($Remove) {
    Unregister-ScheduledTask -TaskName $name -Confirm:$false
    Write-Output "Removed task $name"
    return
}

$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path
$node = (Get-Command node).Source
$script = Join-Path $PSScriptRoot 'bug-count.js'

# conhost --headless keeps a console window from popping up.
$action = New-ScheduledTaskAction -Execute 'conhost.exe' -Argument "--headless `"$node`" `"$script`" --send --scheduled" -WorkingDirectory $root
# Start from the next occurrence, so a time already passed today is not run as a missed start.
$start = [datetime]::Today.Add([timespan]$At)
if ($start -le (Get-Date)) { $start = $start.AddDays(1) }
$trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday, Tuesday, Wednesday, Thursday, Friday -At $start
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 15)

Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $settings -Description 'Posts the open bug count to Google Chat, Monday to Friday' -Force | Out-Null
Write-Output "Registered task $name : Monday to Friday at $At"
