# Shared argument parsing for the tufte-jekyll Liquid tags in this folder.
# Upstream calls String#shellsplit directly, so a stray apostrophe in a
# single-quoted caption ('Tufte's view') raised a bare ArgumentError and broke
# the whole build without saying which tag was at fault.
require "shellwords"
require "cgi"

module TufteArgs
  def self.split(tag_name, text)
    text.shellsplit
  rescue ArgumentError => e
    raise Liquid::SyntaxError,
          "{% #{tag_name} #{text.strip} %}: #{e.message}. " \
          "Wrap arguments that contain an apostrophe in double quotes."
  end

  # Plain-text alt attribute from a (possibly Markdown/HTML) caption.
  def self.alt(caption)
    CGI.escapeHTML(caption.to_s.gsub(/\[([^\]]*)\]\([^)]*\)/, '\1').gsub(/<[^>]*>/, "").gsub(/[*_`]/, "").strip)
  end
end
