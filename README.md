damienfremont.github.io
=======================

Official website (static) 
- https://damienfremont.com


![img](./docs/README.md-screenshot.png)

----

# Getting started

1. install Ruby 3.3 **with DevKit** (x64) from https://rubyinstaller.org/downloads/
2. use the same versions as GitHub Pages: https://pages.github.com/versions/ (note: `bundle install` also installs Jekyll. Bundler already comes with Ruby)

````bash
bundle install
````

# Usage

Build and hot reload.

````bash
bundle exec jekyll serve --watch
````

http://127.0.0.1:4000/

http://127.0.0.1:4000/debug/storybook

http://127.0.0.1:4000/debug/thumbnails

http://127.0.0.1:4000/frimoussethecat/

http://127.0.0.1:4000/streetbooze/

Sitemap:

- Home
  - http://127.0.0.1:4000/
- Posts
  - http://127.0.0.1:4000/posts
  - http://127.0.0.1:4000/posts/page2
- Pages
  - http://127.0.0.1:4000/index
  - http://127.0.0.1:4000/dev
  - http://127.0.0.1:4000/games
  - http://127.0.0.1:4000/about
- Services
  - http://127.0.0.1:4000/tag/?query=test
  - http://127.0.0.1:4000/search/?query=test
  - http://127.0.0.1:4000/404
- Files
  - http://127.0.0.1:4000/privacy-policy/
  - http://127.0.0.1:4000/terms-and-conditions/

# Content

Featured posts on the home page: edit the post IDs in `_data/home.yml` (one lead, two secondary, one side feature). A wrong ID falls back to the latest post.

# Release

````bash
git checkout main
git push
````

https://www.damienfremont.com/

# Project

|  Stack   |                Tools |
| :------: | -------------------: |
| Language | HTML, Markdown, Ruby |
|    UI    |     Bootstrap 5, CSS |
|   App    |          Jekyll 3.10 |

|     Feature     |              State |
| :-------------: | -----------------: |
|      post       | :heavy_check_mark: |
|    template     | :heavy_check_mark: |
|     navbar      | :heavy_check_mark: |
|     palette     | :heavy_check_mark: |
|   theme-toggle  | :heavy_check_mark: |
|  category-strip | :heavy_check_mark: |
|  featured-posts | :heavy_check_mark: |
|      blog       | :heavy_check_mark: |
|      tags       | :heavy_check_mark: |
|   categories    | :heavy_check_mark: |
|   pagination    | :heavy_check_mark: |
|   text-limit    | :heavy_check_mark: |
|  links-widget   | :heavy_check_mark: |
|   top-widget    | :heavy_check_mark: |
| latests-widget  |         :no_entry: |
|       bio       |         :no_entry: |
|     author      | :heavy_check_mark: |
|  related-posts  | :heavy_check_mark: |
|   github-link   | :heavy_check_mark: |
|  breadcrumb     |                :x: |
|    analytic     | :heavy_check_mark: |
|     search      | :heavy_check_mark: |
|      video      | :heavy_check_mark: |
|  share-widget   |                :x: |
| infinite-scroll |         :no_entry: |
|    comments     |         :no_entry: |
|    thumbnail    | :heavy_check_mark: |
|     sitemap     | :heavy_check_mark: |
|       seo       | :heavy_check_mark: |
|    redirect     | :heavy_check_mark: |

|     Content      |              State |
| :--------------: | -----------------: |
|    home page     | :heavy_check_mark: |
|    terms page    | :heavy_check_mark: |
|     dev page     | :heavy_check_mark: |
|      posts       | :heavy_check_mark: |
|      medias      | :heavy_check_mark: |
|    blog page     | :heavy_check_mark: |
|    about page    | :heavy_check_mark: |
|    games page    |          :warning: |
|     404 page     | :heavy_check_mark: |
|     cv page      |                :x: |
|    game page     | :heavy_check_mark: |
| comments archive |                :x: |
|   socials page   |                :x: |
|    demos page    |         :no_entry: |
|   support page   |         :no_entry: |
|   contact page   | :heavy_check_mark: |

# Resources

- Examples
  - Portfolio
    - https://webflow.com/blog/design-portfolio-examples
    - https://nad.is/
- Style
  - svg
    - https://icons.getbootstrap.com/
    - https://icon-icons.com/icon/twitter-x-new-logo-rounded/256078
    - https://uxwing.com/x-social-media-round-icon/
    - https://iconmonstr.com/linkedin-3-svg/
    - https://github.com/ant-design/ant-design-icons/tree/master/packages/icons-svg/svg/outlined
  - palettes
    - http://colormind.io/bootstrap/
  - css
    - text limit https://www.codegrepper.com/code-examples/css/css+text+limit 
  - code
    - https://jekyllrb.com/docs/liquid/tags/#code-snippet-highlighting
    - https://github.com/jwarby/jekyll-pygments-themes
- Bootstrap
  - https://getbootstrap.com/docs/5.1/getting-started/introduction/
  - override vars
    - https://css-tricks.com/quick-and-dirty-bootstrap-overrides-at-runtime/
- Jekyll
  - themes
    - https://jekyllrb.com/docs/themes/
  - tags and categs and drafts
    - post  https://jekyllrb.com/docs/posts/
    - index https://jekyllrb.com/docs/plugins/generators/
  - pagination
    - https://jekyllrb.com/docs/pagination/
  - thumbnail for perf
    - https://superterran.net/jekyll-thumbnail/

- GitHub pages
  - plugins https://pages.github.com/versions/

# References

- design
  - Menu
    - search
  - Privacy https://www.journaldev.com/privacy-policy
  - Terms https://www.journaldev.com/terms-and-conditions
  - Dev
    - layouts
      - Post https://www.journaldev.com/python-tutorial
        - https://jamstackthemes.dev/theme/jekyll-theme-serial-programmer/
        - https://mkyong.com/java/java-lang-classnotfoundexception-com-sun-xml-bind-v2-contextfactory/
      - index
        - https://jamstackthemes.dev/demo/theme/jekyll-atlantic/
      - tutorials
    - includes
      - links
      - tops
      - bio include
        - https://jamstackthemes.dev/demo/theme/jekyll-atlantic/
  - Pro
    - layouts
      - About page  https://online-cv.webjeda.com/
  - Games 
    - layouts
      - game http://www.thefirsttree.com/
      - index
      - demo
      - presskit
      - privacy
      - term of services
      - ads.txt ?
    - includes


# Backlog

TODO:
- buy me a coffee
- news letter
