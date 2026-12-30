LESSONS["roblox"] = [
    ["Dùng Roblox Studio", "Using Roblox Studio", [
      ["Server và client", "Server and client",
        "`Script` chạy ở server, `LocalScript` chạy ở máy người chơi. Mọi thứ quan trọng như tiền và sát thương phải tính ở server, vì client có thể bị sửa.",
        "A `Script` runs on the server and a `LocalScript` on the player's device. Compute anything important, such as money and damage, on the server, since clients can be modified.",
        [[`-- ServerScriptService/Coins.server.lua
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
	local stats = Instance.new("Folder")
	stats.Name = "leaderstats"
	local coins = Instance.new("IntValue")
	coins.Name = "Coins"
	coins.Parent = stats
	stats.Parent = player
end)`, ""]]],
      ["RemoteEvent", "RemoteEvents",
        "Client gửi yêu cầu qua `RemoteEvent`, server kiểm tra rồi mới làm. Tham số đầu ở server luôn là người chơi, do Roblox điền nên tin được.",
        "Clients send requests through a `RemoteEvent`, and the server validates before acting. The first server argument is always the player, filled in by Roblox and safe to trust.",
        [[`local buy = game.ReplicatedStorage.BuyItem
local PRICE = { sword = 100 }

buy.OnServerEvent:Connect(function(player, item)
	local price = PRICE[item]
	local coins = player.leaderstats.Coins
	if price and coins.Value >= price then
		coins.Value -= price
	end
end)`, ""]]],
      ["Lưu dữ liệu", "Saving data",
        "`DataStoreService` có thể lỗi nên phải bọc `pcall`. Dùng `UpdateAsync` thay cho `SetAsync` để không ghi đè dữ liệu của server khác.",
        "`DataStoreService` calls can fail, so wrap them in `pcall`. Prefer `UpdateAsync` to `SetAsync` so you don't overwrite another server's data.",
        [[`local store = game:GetService("DataStoreService"):GetDataStore("Coins")

local function save(player)
	local ok, err = pcall(function()
		store:UpdateAsync("p_" .. player.UserId, function() return player.leaderstats.Coins.Value end)
	end)
	if not ok then warn(err) end
end
game.Players.PlayerRemoving:Connect(save)`, ""]]]
    ]]
];
