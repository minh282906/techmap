LESSONS["azure"] = [
    ["Dùng Azure", "Using Azure", [
      ["Resource group và danh tính", "Resource groups and identity",
        "Resource group gom tài nguyên cùng vòng đời, xóa group là xóa hết. Managed identity cho app truy cập dịch vụ khác mà không cần mật khẩu.",
        "A resource group holds resources with one lifecycle, and deleting it deletes everything. Managed identities let an app reach other services with no password.",
        [[`az login
az group create -n shop-dev -l southeastasia
az webapp identity assign -g shop-dev -n shop-api
az role assignment create --assignee "$PRINCIPAL_ID" --role "Key Vault Secrets User" --scope "$VAULT_ID"`, "", "sh"]]],
      ["Chạy app", "Running apps",
        "App Service cho web thông thường, Container Apps cho container có thể co về 0, Functions cho việc theo sự kiện.",
        "App Service suits ordinary web apps, Container Apps containers that can scale to zero, and Functions event-driven work.",
        [[`az containerapp up -n shop-api -g shop-dev --source . --ingress external --target-port 3000
az containerapp logs show -n shop-api -g shop-dev --follow
az functionapp list -o table`, "", "sh"]]],
      ["Bicep", "Bicep",
        "Bicep khai hạ tầng bằng cú pháp ngắn hơn ARM JSON. `what-if` cho xem trước thay đổi.",
        "Bicep declares infrastructure with less syntax than ARM JSON. `what-if` previews the changes.",
        [[`param location string = resourceGroup().location

resource storage 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: 'shop\${uniqueString(resourceGroup().id)}'
  location: location
  sku: { name: 'Standard_LRS' }
  kind: 'StorageV2'
  properties: { allowBlobPublicAccess: false }
}
output name string = storage.name`, ""],
        [`az deployment group what-if -g shop-dev -f main.bicep
az deployment group create -g shop-dev -f main.bicep`, "", "sh"]]]
    ]]
];
