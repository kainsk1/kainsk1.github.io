# Ported from clayh53/tufte-jekyll (MIT) — https://github.com/clayh53/tufte-jekyll
## Newthought tag will render anything in the tag with small caps
## Usage {% newthought Your text string here %} (quoted or not; every word is kept) will render a span
## YOUR TEXT STRING HERE (sort of, you know, small caps) if you are using the tufte.css file

module Jekyll
  class RenderNewThoughtTag < Liquid::Tag

require "shellwords"

    def initialize(tag_name, text, tokens)
      super
      @text = TufteArgs.split(tag_name, text)
    end


    def render(context)
      "<span class='newthought'>#{@text.join(' ')}</span> "
    end
  end
end

Liquid::Template.register_tag('newthought', Jekyll::RenderNewThoughtTag)