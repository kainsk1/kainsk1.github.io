---
title: Research
permalink: /publications/
---

<p class="subtitle section-lede" data-i18n="research.lede">Research projects at Mila and selected past work. † denotes ongoing projects.</p>

<div class="pubs">
{% for pub in site.data.publications %}
  <div class="pub">
    <p class="pub-title">
      <span class="margin-meta pub-meta"><span class="pub-year">{{ pub.year }}</span>{% if pub.badge %} <span class="pub-badge badge-{{ pub.badge }}">{{ pub.badge | upcase }}</span>{% endif %}</span>
      {% if pub.page %}<a href="{{ pub.page | relative_url }}">{{ pub.title }}</a>{% elsif pub.website %}<a href="{{ pub.website }}">{{ pub.title }}</a>{% else %}{{ pub.title }}{% endif %}
    </p>
    <p class="pub-byline"><span class="pub-authors">{{ pub.authors }}</span>, <span class="pub-venue">{{ pub.venue }}</span></p>
    {% if pub.note %}<p class="pub-note">{{ pub.note }}</p>{% endif %}
    {% if pub.pdf or pub.arxiv or pub.openreview or pub.website or pub.code or pub.slides or pub.poster or pub.page %}
    <p class="pub-links">
      {% if pub.pdf %}<a href="{{ pub.pdf }}">pdf</a>{% endif %}
      {% if pub.arxiv %}<a href="{{ pub.arxiv }}">arXiv</a>{% endif %}
      {% if pub.openreview %}<a href="{{ pub.openreview }}">OpenReview</a>{% endif %}
      {% if pub.website %}<a href="{{ pub.website }}">project page</a>{% endif %}
      {% if pub.code %}<a href="{{ pub.code }}">code</a>{% endif %}
      {% if pub.slides %}<a href="{{ pub.slides }}">slides</a>{% endif %}
      {% if pub.poster %}<a href="{{ pub.poster }}">poster</a>{% endif %}
      {% if pub.page %}<a href="{{ pub.page | relative_url }}">read more</a>{% endif %}
    </p>
    {% endif %}
  </div>
{% endfor %}
</div>
