source "https://rubygems.org"

# Same Jekyll version + plugins as GitHub Pages, so a local build matches production.
# Run locally with:  bundle exec jekyll serve
gem "github-pages", group: :jekyll_plugins

group :jekyll_plugins do
  gem "jekyll-feed"
  gem "jekyll-sitemap"
  gem "jekyll-seo-tag"
end

# Windows does not include zoneinfo files, so bundle the tzinfo-data gem
gem "tzinfo-data", platforms: [:mingw, :mswin, :x64_mingw, :jruby]

# Needed for `jekyll serve` on Ruby 3+
gem "webrick"
