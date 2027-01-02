LESSONS["defender"] = [
    ["Dùng Defender từ PowerShell", "Defender from PowerShell", [
      ["Kiểm tra và quét", "Checking and scanning",
        "Mở PowerShell bằng quyền quản trị. `RealTimeProtectionEnabled` phải là True.",
        "Open PowerShell as administrator. `RealTimeProtectionEnabled` should be True.",
        [[`Get-MpComputerStatus | Select-Object AMRunningMode, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated
Update-MpSignature
Start-MpScan -ScanType QuickScan`, "", "powershell"]]],
      ["Xem đã chặn gì", "Seeing what was blocked",
        "Khi một công cụ tự nhiên biến mất, xem ở đây trước. Chỉ khôi phục khi biết chắc file lấy từ đâu.",
        "If a tool suddenly disappears, look here first. Restore it only when you are sure where the file came from.",
        [[`Get-MpThreatDetection | Select-Object InitialDetectionTime, Resources
Get-MpPreference | Select-Object ExclusionPath`, "", "powershell"]]]
    ]]
];
