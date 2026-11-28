# Read the desktop window's own font report and capture the window, so the
# fix can be judged from evidence instead of from how it looks.
#
# The plugin writes its computed state to localStorage under
# dsh-snowpalacetheme:font-diag; the desktop renderer is not reachable over the
# DevTools protocol, so its Local Storage log is the only channel out.
$ErrorActionPreference = 'Continue'
Add-Type -AssemblyName System.Drawing
Add-Type -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;
public class DshWin {
  public delegate bool EnumProc(IntPtr hWnd, IntPtr lParam);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc cb, IntPtr lParam);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint pid);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowTextW(IntPtr hWnd, StringBuilder s, int n);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr hWnd, out RECT r);
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr hWnd, IntPtr hdc, uint flags);
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int Left; public int Top; public int Right; public int Bottom; }
  public static List<IntPtr> Visible(uint want) {
    var list = new List<IntPtr>();
    EnumWindows((h, l) => {
      uint pid; GetWindowThreadProcessId(h, out pid);
      if (pid != want || !IsWindowVisible(h)) return true;
      var sb = new StringBuilder(512); GetWindowTextW(h, sb, 512);
      if (sb.Length == 0) return true;
      RECT r; GetWindowRect(h, out r);
      if (r.Right - r.Left > 600 && r.Bottom - r.Top > 400) list.Add(h);
      return true;
    }, IntPtr.Zero);
    return list;
  }
  public static string Text(IntPtr h) { var sb = new StringBuilder(512); GetWindowTextW(h, sb, 512); return sb.ToString(); }
}
'@

$root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }

# 1. The window's own report.
$log = Join-Path $env:APPDATA '@deepseek-ai\dsh-desktop\Local Storage\leveldb\000003.log'
$stream = [System.IO.File]::Open($log, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read, [System.IO.FileShare]::ReadWrite)
$buffer = New-Object byte[] $stream.Length
[void]$stream.Read($buffer, 0, $stream.Length)
$stream.Close()
$text = [System.Text.Encoding]::UTF8.GetString($buffer)
$key = 'dsh-snowpalacetheme:font-diag'
$at = $text.LastIndexOf($key)
Write-Output ("log bytes={0} mtime={1}" -f $buffer.Length, (Get-Item $log).LastWriteTime)
if ($at -lt 0) {
  Write-Output 'DIAG: absent — the window has not run the current plugin bundle yet (it reloads only on page load)'
} else {
  $start = $text.IndexOf('{', $at)
  $end = $text.IndexOf('}', $start)
  if ($start -lt 0 -or $end -lt 0) {
    Write-Output 'DIAG: key present but the value did not parse'
  } else {
    $json = $text.Substring($start, $end - $start + 1)
    Write-Output 'DIAG:'
    try {
      $diag = $json | ConvertFrom-Json
      $diag | Format-List | Out-String -Width 200 | Write-Output
      $ok = ($diag.gate -eq 'on') -and ($diag.tokenPriority -eq 'important') -and ("$($diag.bodyFont)" -like '"JetBrains Maple Mono"*')
      Write-Output ("VERDICT: gate={0} tokens={1} rules={2} styleElement={3} refused={4} shadowRoots={5} frames={6}" -f $diag.gate, $diag.tokenPriority, $diag.rules, $diag.styleElementPresent, $diag.styleElementRefused, $diag.shadowRoots, $diag.frames)
      Write-Output ("VERDICT bodyFont={0}" -f $diag.bodyFont)
      Write-Output ("VERDICT frameFont={0} sidebarFont={1} composerFont={2}" -f $diag.frameFont, $diag.sidebarFont, $diag.composerFont)
      Write-Output ("VERDICT installed primary={0} fallback={1} consolas={2}" -f $diag.installedPrimary, $diag.installedFallback, $diag.installedConsolas)
      Write-Output ("VERDICT " + $(if ($ok) { 'the desktop document computes the requested stack' } else { 'the desktop document does NOT compute the stack — see the fields above' }))
    } catch {
      Write-Output ("DIAG: raw {0}" -f $json)
    }
  }
}

# 2. A capture of the window, for the glyph metrics check.
$pids = (Get-Process -Name 'DeepSeek Harness' -ErrorAction SilentlyContinue).Id
$saved = 0
foreach ($p in $pids) {
  foreach ($h in [DshWin]::Visible([uint32]$p)) {
    $r = New-Object DshWin+RECT
    [void][DshWin]::GetWindowRect($h, [ref]$r)
    $w = $r.Right - $r.Left; $ht = $r.Bottom - $r.Top
    $saved += 1
    $bmp = New-Object System.Drawing.Bitmap($w, $ht)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $hdc = $g.GetHdc()
    [void][DshWin]::PrintWindow($h, $hdc, 2)
    $g.ReleaseHdc($hdc); $g.Dispose()
    $out = Join-Path $root ("app-after{0}.png" -f $saved)
    $bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Output ("CAPTURE {0} -> {1} ({2}x{3}) title={4}" -f $h, $out, $w, $ht, [DshWin]::Text($h))
  }
}
Write-Output ("captured: {0}" -f $saved)
