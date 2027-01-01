LESSONS["bundler"] = [
    ["Dùng Bundler", "Using Bundler", [
      ["Bắt đầu", "Getting started",
        "`bundle init` tạo Gemfile trống.",
        "`bundle init` creates an empty Gemfile.",
        [[`bundle init
bundle add sinatra rackup puma
bundle exec ruby app.rb`, "", "sh"]]],
      ["Đọc Gemfile", "Reading a Gemfile",
        "`~> 4.1` nhận 4.1 tới dưới 5.0.",
        "`~> 4.1` accepts 4.1 up to, but not including, 5.0.",
        [[`source "https://rubygems.org"

gem "sinatra", "~> 4.1"

group :development, :test do
  gem "rspec"
end`, "", "ruby"]]],
      ["Cập nhật", "Updating",
        "Xem trước bản nào cũ rồi nâng từng cái.",
        "See what is old first, then upgrade one at a time.",
        [[`bundle outdated
bundle update sinatra
bundle install`, "", "sh"]]]
    ]]
];
