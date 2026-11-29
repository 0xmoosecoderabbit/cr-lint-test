class User < ActiveRecord::Base
  validates_format_of :name, with: /\A[a-z]+\z/
end
