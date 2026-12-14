---
title: CV
permalink: /cv/
layout: default
---

<h1 class="page-title">CV</h1>
{% include site-nav.html %}
<p class="subtitle" data-i18n="cv.lede">Full curriculum vitae.</p>

<p class="cv-actions">
  <a href="{{ '/assets/pdf/cv.pdf' | relative_url }}"
     download="Kains_Kavuluri_CV.pdf"
     class="cv-download-btn">Download PDF</a>
  <span class="cv-actions-sep" aria-hidden="true">&middot;</span>
  <a href="{{ '/assets/pdf/cv.pdf' | relative_url }}"
     target="_blank" rel="noopener"
     class="cv-open-btn">Open in new tab&nbsp;↗</a>
</p>

<figure class="cv-pdf-viewer">
  <object
    data="{{ '/assets/pdf/cv.pdf' | relative_url }}#view=FitH"
    type="application/pdf"
    class="cv-pdf-embed">
    <div class="cv-pdf-fallback">
      <p>Your browser cannot display the PDF inline.</p>
      <p><a href="{{ '/assets/pdf/cv.pdf' | relative_url }}"
         download="Kains_Kavuluri_CV.pdf"
         class="cv-download-btn">Download the PDF</a></p>
    </div>
  </object>
</figure>
