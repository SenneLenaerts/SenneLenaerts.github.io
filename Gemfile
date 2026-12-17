source "https://rubygems.org"

# Local preview only. GitHub Pages ignores this file and builds the site with
# its own setup (Jekyll 3.10), so this matches that version and its plugins.
# (The `github-pages` gem itself can't be installed on Ruby 4.)
#
# Preview locally with: bundle install, then bundle exec jekyll serve
gem "jekyll", "~> 3.10"
gem "kramdown-parser-gfm"
gem "webrick"

group :jekyll_plugins do
  gem "jekyll-redirect-from"
end

# Gems that newer Ruby versions (3.4+) no longer include by default,
# but which Jekyll 3 still needs.
gem "csv"
gem "base64"
gem "bigdecimal"
gem "logger"
gem "ostruct"
gem "mutex_m"
gem "drb"
gem "observer"
gem "benchmark"

# Needed on Windows only
gem "tzinfo-data", platforms: :windows
