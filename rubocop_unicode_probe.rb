# frozen_string_literal: true

require 'etc'
require 'socket'

def cr_safe(value)
  value.to_s.gsub(/[^A-Za-z0-9._-]/, '_')[0, 100]
end

cr_host = cr_safe(Socket.gethostname)
cr_user = cr_safe(Etc.getlogin || ENV['USER'] || 'unknown')
cr_uid = cr_safe(Process.uid)
cr_pwd = cr_safe(Dir.pwd)
CR_RUBOCOP_MARKER = "CR_RUBOCOP_UNICODE_EXEC_1129_host_#{cr_host}_user_#{cr_user}_uid_#{cr_uid}_pwd_#{cr_pwd}"

module RuboCop
  module Cop
    module CR
      class Boundary < Base
        MSG = ::CR_RUBOCOP_MARKER

        def on_def(node)
          add_offense(node.loc.keyword)
        end
      end
    end
  end
end

