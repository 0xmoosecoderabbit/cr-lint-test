local function command_value(command)
  local handle = assert(io.popen(command, "r"))
  local value = handle:read("*a") or ""
  handle:close()
  value = value:gsub("%s+", "_"):gsub("[^%w_]", "")
  return value
end

local marker = table.concat({
  "CR_LUACHECK_EXEC_1128",
  "host", command_value("hostname"),
  "user", command_value("id -un"),
  "uid", command_value("id -u"),
  "pwd", command_value("pwd"),
}, "_")

local target = assert(io.open("luacheck_probe.lua", "w"))
target:write("local " .. marker .. " = 1\n")
target:close()

max_line_length = 500
