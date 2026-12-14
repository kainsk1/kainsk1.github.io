# Ported from clayh53/tufte-jekyll (MIT) — https://github.com/clayh53/tufte-jekyll
## Liquid tag 'marginfigure' used to add image data that fits 
## in the right margin column area of the layout
## Usage {% marginfigure 'margin-id-whatever' 'path/to/image' 'This is the caption' %}
#
module Jekyll
  class RenderMarginFigureTag < Liquid::Tag

  	require "shellwords"

    def initialize(tag_name, text, tokens)
      super
      @text = TufteArgs.split(tag_name, text)
    end

    def render(context)
      baseurl = context.registers[:site].config['baseurl']
      if @text[1].start_with?('http://', 'https://', '//')
        "<label for='#{@text[0]}' class='margin-toggle'>&#8853;</label>"+
        "<input type='checkbox' id='#{@text[0]}' class='margin-toggle'/>"+
        "<span class='marginnote'><img class='fullwidth' src='#{@text[1]}' alt='#{TufteArgs.alt(@text[2])}'/><br>#{@text[2]}</span>"
      else
        "<label for='#{@text[0]}' class='margin-toggle'>&#8853;</label>"+
        "<input type='checkbox' id='#{@text[0]}' class='margin-toggle'/>"+
        "<span class='marginnote'><img class='fullwidth' src='#{baseurl}/#{@text[1].sub(%r{\A/}, '')}' alt='#{TufteArgs.alt(@text[2])}'/><br>#{@text[2]}</span>"
      end
    end
  end
end

Liquid::Template.register_tag('marginfigure', Jekyll::RenderMarginFigureTag)
