# Ported from clayh53/tufte-jekyll (MIT) — https://github.com/clayh53/tufte-jekyll
## Liquid tag 'epigraph' used to add an epigraph
## in the main text area of the layout
## Usage {% epigraph 'text-body-of-epigraph' 'author-of-epigraph' 'citation-of-epigraph' %}
#
module Jekyll
  class RenderEpigraphTag < Liquid::Tag

  	require "shellwords"

    def initialize(tag_name, text, tokens)
      super
      @text = TufteArgs.split(tag_name, text)
    end

    def render(context)
        "<div class='epigraph'><blockquote><p>#{@text[0]}</p>"+
        "<footer>#{@text[1]}, "+"<cite>#{@text[2]}</cite></footer></blockquote></div>"
    end
  end
end

Liquid::Template.register_tag('epigraph', Jekyll::RenderEpigraphTag)
