require_relative "boot"
require "rails"

module CrLintTest
  class Application < Rails::Application
    config.load_defaults 8.1
  end
end
