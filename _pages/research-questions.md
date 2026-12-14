---
title: Research Questions
permalink: /questions/
layout: default
published: false   # hidden for now; see the Questions line in _config.yml
---

<h1 class="page-title">Research Questions</h1>
{% include site-nav.html %}
<p class="subtitle" data-i18n="questions.lede">Questions I find myself thinking about. Some might be new, some I need to explore more, and some are probably plain wrong.</p>

<!-- These themes come from the motivation letter (Dec 2026), kept in its wording.
     The displayed text comes from assets/js/i18n.js; keep both in sync.
     No maths here now, so MathJax is not loaded; add its two <script> tags back
     (as in the posts) if a question needs $…$. -->

<div class="rq-section">
  <h2 class="rq-theme" data-i18n="questions.dist.title">Sample Efficient Learning of Distributions</h2>
  <p class="rq-theme-desc" data-i18n="questions.dist.desc">
    In agent-to-agent learning, often each agent does not have access to the distribution of the other.
  </p>

  <ol class="rq-list">
    <li class="rq-item">
      <span class="rq-q" data-i18n="questions.dist.q1">Consider black-box distillation where the student does not have access to the teacher's distribution. Standard offline learning with teacher-generated synthetic data works, but requires a large corpus and doesn't benefit from the dense signal of KL-based distillation using logits, as in current <a href="https://arxiv.org/abs/2306.13649">on-policy distillation</a> methods.</span>
    </li>
    <li class="rq-item">
      <span class="rq-q" data-i18n="questions.dist.q2">I want to understand the dynamics of multi-teacher distillation methods like <a href="https://arxiv.org/abs/2606.30406">MOPD</a>, how the order of teacher training could impact what capabilities are learned and what are hard to learn in reverse-KL settings, <a href="https://arxiv.org/abs/2601.20802">self-distillation</a> and how their entropy is affected compared to standard RLVR and OPD methods, and how to overcome these issues.</span>
    </li>
  </ol>
</div>

<hr class="slender rq-divider">

<div class="rq-section">
  <h2 class="rq-theme" data-i18n="questions.opp.title">Opponent-Aware Learning</h2>
  <p class="rq-theme-desc" data-i18n="questions.opp.desc">
    Humans are opponent-aware learners and excel in social interactions. We cooperate when necessary and act selfishly when there is obvious payoff based on our beliefs of opponents.
  </p>

  <ol class="rq-list">
    <li class="rq-item">
      <span class="rq-q" data-i18n="questions.opp.q1">Opponent-shaping methods try to do this by shaping how the opponent makes decisions. The main problem is that this requires access to the opponent's policy, or at least enough assumptions to shape it to cooperate. I want to explore methods that are truly aware of their opponents by inferring their opponent's “mind”.</span>
    </li>
    <li class="rq-item">
      <span class="rq-q" data-i18n="questions.opp.q2">Looking at this problem from a probabilistic inference lens is very useful. It lets us make as few assumptions as possible and provides powerful tools for understanding the dynamics of such systems from first principles.</span>
    </li>
    <li class="rq-item">
      <span class="rq-q" data-i18n="questions.opp.q3">I plan to continue in this direction by modelling multi-level theory-of-mind agents to understand the dynamics through probabilistic inference better.</span>
    </li>
  </ol>
</div>

<hr class="slender rq-divider">

<div class="rq-section">
  <h2 class="rq-theme" data-i18n="questions.pi.title">Probabilistic Inference as Common Language</h2>
  <p class="rq-theme-desc" data-i18n="questions.pi.desc">
    We can formulate many existing RL methods from a probabilistic inference lens.
  </p>

  <ol class="rq-list">
    <li class="rq-item">
      <span class="rq-q" data-i18n="questions.pi.q1">Softmax policies come from soft Bellman backups (<a href="https://arxiv.org/abs/1805.00909">Levine, 2018</a>), value iteration is message passing, and a policy network is an amortised planner. This perspective gives us access to probability-theory toolkits to better analyse and understand these system dynamics.</span>
    </li>
    <li class="rq-item">
      <span class="rq-q" data-i18n="questions.pi.q2">Seen this way, RL post-training is the reference policy reweighted by the reward, which explains why it tends to sharpen on a few modes.</span>
    </li>
    <li class="rq-item">
      <span class="rq-q" data-i18n="questions.pi.q3"><a href="https://arxiv.org/abs/2406.14662">AdAlign</a> approximates the opponent policy by dropping the normaliser, which could perhaps be better approximated by using methods like Gibbs sampling or MCMC.</span>
    </li>
  </ol>
</div>
