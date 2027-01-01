LESSONS["iis"] = [
    ["Dùng IIS", "Using IIS", [
      ["Bật IIS và tạo web", "Turning it on and adding a site",
        "Chạy PowerShell bằng quyền quản trị, trên Windows Server.",
        "Run PowerShell as administrator, on Windows Server.",
        [[`Install-WindowsFeature Web-Server -IncludeManagementTools
New-Item -ItemType Directory C:\\sites\\shop
New-WebAppPool -Name shop
New-Website -Name shop -PhysicalPath C:\\sites\\shop -ApplicationPool shop -Port 8080
Get-Website`, "", "powershell"]]],
      ["web.config", "web.config",
        "Cấu hình nằm cùng thư mục web. Ví dụ cho web một trang (SPA), cần cài thêm module URL Rewrite.",
        "Settings live in the site folder. This one is for a single-page app and needs the URL Rewrite module.",
        [[`<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="SPA" stopProcessing="true">
          <match url=".*" />
          <conditions>
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
          </conditions>
          <action type="Rewrite" url="/index.html" />
        </rule>
      </rules>
    </rewrite>
  </system.webServer>
</configuration>`, "", "xml"]]],
      ["Đưa app ASP.NET Core lên", "Deploying ASP.NET Core",
        "Có file `app_offline.htm` thì IIS tạm dừng app để thay file.",
        "With `app_offline.htm` in place, IIS pauses the app so files can be replaced.",
        [[`dotnet publish -c Release -o .\\publish
Set-Content C:\\sites\\shop\\app_offline.htm "Updating, back soon"
Copy-Item .\\publish\\* C:\\sites\\shop -Recurse -Force
Remove-Item C:\\sites\\shop\\app_offline.htm`, "", "powershell"]]]
    ]]
];
