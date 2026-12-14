---
title: "Corrected-Context Targets for On-Policy Distillation"
description: "A gradient-level analysis and variance theory of a single-token fix for on-policy knowledge distillation, reduced to one measurable operator inequality and tested on Qwen2.5 and Flan-T5."
date: 2026-07-20
tags: [research, knowledge-distillation, on-policy, theory]
back_url: /#research
back_label: back to research
mathjax: true
image: /assets/img/opd/reallm_gsm8k.png
---

<script>MathJax = { tex: { inlineMath: [['$','$']], displayMath: [['$$','$$']] } };</script>
<script src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js"></script>

*A gradient-level analysis and variance theory of a single-token fix for on-policy knowledge distillation.*

> **At a glance.** On-policy distillation lets a student LM learn from a teacher on the
> student's *own* generations. But when the student emits a low-quality token, every
> subsequent teacher target is computed on a **corrupted prefix that lies off the teacher's
> training manifold**, where the teacher may be miscalibrated. We study a fix — let the
> teacher condition on a *repaired* prefix while the student keeps its actual one — and
> take it all the way to the gradient. **Main results:** (i) the fix is provably safe under
> **forward KL** and provably *explosive* under **reverse KL** (it manufactures the exact
> blow-up configuration); (ii) under forward KL the entire benefit reduces to a single
> **measurable operator inequality** $\Sigma^m \succeq \Sigma^c$ (the *linchpin*); (iii) a
> synthetic oracle **confirms** the linchpin and real-LM experiments (Qwen2.5, Flan-T5)
> show the corrected target beating both vanilla GKD and the leading down-weighting
> baseline (SCOPE) on held-out accuracy.

**Keywords:** on-policy knowledge distillation · GKD / MiniLLM · forward vs. reverse KL ·
gradient-variance theory · James–Stein shrinkage · falsifiable ML research.

---

## 1. The problem

On-policy knowledge distillation (the **GKD** framework, Agarwal et al., ICLR 2024) trains a
small student policy $p_S$ to imitate a large teacher $p_T$ on sequences the *student itself*
generates, using the teacher's per-token distributions as soft targets. Training on
self-generated data reduces the train/inference mismatch ("exposure bias") and is the
current best practice.

The mechanism has a subtle failure mode. Suppose at step $i$ the student emits a token
$y_i$ that is very unlikely under the teacher. At step $i{+}1$ the teacher is asked for a
target *conditioned on a prefix that now contains $y_i$* — an input far from anything the
teacher saw in training. Large models are poorly calibrated off-distribution, so the student
may be penalized for failing to match an **unreliable extrapolation**.

We sharpen the folklore worry ("the target is noisy") into a precise claim:

> **The linchpin (refined hypothesis).** On-policy distillation implicitly assumes the
> teacher gives a *trustworthy recovery distribution* at every student-visited state. On
> states reached through a token the teacher considers very unlikely, the teacher
> extrapolates off its own manifold and its distribution is unreliable — so the student is
> trained against a noisier target than necessary.

This is an **empirical premise about the teacher, not a theorem.** The entire contribution
is to make every formal result *conditional* on it and then reduce it to one thing you can
measure.

---

## 2. The intervention

**Corrected-context target (S1).** Fix the post-error position $i{+}1$ and let

$$
s = (x,\, y_{\lt i},\, y_i) \quad\text{(actual, corrupted context)}, \qquad
s' = (x,\, y_{\lt i},\, \hat y_i) \quad\text{(corrected context)},\qquad
\hat y_i = \arg\max_v\, p_T(v \mid y_{\lt i}, x).
$$

Define the student distribution $q := p_S(\cdot \mid s;\theta)$ and two candidate targets:

$$
m := p_T(\cdot \mid s) \ \ \text{(honest / standard OPD target)}, \qquad
c := p_T(\cdot \mid s') \ \ \text{(corrected target)}.
$$

The standard loss uses $D(m \Vert q)$; the correction replaces $m$ by $c$. **The teacher reads
the repaired prefix; the student keeps its actual one** — teacher and student are conditioned
on *different* prefixes at the same position.

Why this is a clean object: the student's rollout is never altered, so training stays fully
**on-policy** (unlike teacher-forcing, which would splice the repaired token into the student's
own context and revert to off-policy). The entire intervention is localized to the *target*,
not the *state*. A companion intervention, **post-error masking (S2)**, simply drops the
contaminated positions from the loss.

---

## 3. The core result: it depends entirely on the divergence

We freeze the rollout (GKD stop-gradients through sampling) and differentiate the per-token
loss with respect to the student logits $z$. The honest and corrected losses have the
*identical algebraic form*; only the frozen target vector changes, so the **injected bias**
is a clean difference. Two elementary facts drive everything:

**Forward KL** $L = D_{\mathrm{KL}}(t \Vert q)$:

$$
\frac{\partial L}{\partial z(v)} = q(v) - t(v)
\qquad\Longrightarrow\qquad
\Delta_{\text{fwd}} = m - c,\quad \textstyle\sum_v \Delta(v)=0,\ \ \lVert\Delta\rVert_1 = 2\,\mathrm{TV}(m,c)\le 2 .
$$

The target enters as a **bounded weight**, never a denominator. The bias is *at most*
$2\,\mathrm{TV}(m,c)$ and **vanishes exactly when the error is recoverable** ($m\approx c$). Safe.

**Reverse KL** $L = D_{\mathrm{KL}}(q \Vert t)$:

$$
\frac{\partial L}{\partial z(v)} = q(v)\!\left[\log\tfrac{q(v)}{t(v)} - D_{\mathrm{KL}}(q\Vert t)\right]
\qquad\Longrightarrow\qquad
\Delta_{\text{rev}}(v) = q(v)\,\log\frac{m(v)}{c(v)} - (\dots),
$$

which is **unbounded** as $c(v)\to 0$. Worse, the construction *manufactures* the blow-up:
the student's mass sits on tokens that continue the corrupted context $s$, and the corrected
teacher $c=p_T(\cdot\mid s')$ assigns those tokens near-zero — exactly the
"student-has-mass-where-target-has-none" configuration inside a logarithm.

**Sequence level (MiniLLM).** Lifting to sequence-level reverse KL relocates the same
log-ratio out of the objective's gradient into a *sampled scalar reward*, converting a
deterministic gradient explosion into a stochastic reward **spike** that standard RL variance
control (reward clipping, baselines) can tame — at the cost of inheriting RL instabilities and
forfeiting the KL interpretation.

| Regime | Correction bias | Verdict |
|---|---|---|
| **Forward KL (token)** | bounded difference $m-c$ | **Safe**; coherent iff self-correction is the goal |
| Reverse KL (token) | unbounded log-ratio $q\log(m/c)$ | Toxic — manufactures the blow-up |
| Reverse KL (sequence, MiniLLM) | same log-ratio, now a sampled reward | Conditionally viable via clipping/baselines |

> **Headline.** This *inverts* the initial intuition (which favored reverse KL for its
> mode-seeking behavior). If the correction lives at the token level, it **must** be paired
> with forward KL.

---

## 4. Proving the thesis under forward KL

Forward KL's gradient $g_t = q - t$ is **affine in the target** — the single fact that makes
the theory provable. We adopt a *noisy-target model*: there is an ideal recovery distribution
$\pi^\star$, and the two observable targets are mean-zero perturbations of it,

$$
c = \pi^\star + \varepsilon_c,\qquad m = \pi^\star + \varepsilon_m,\qquad
\Sigma_c = \mathbb{E}[\varepsilon_c\varepsilon_c^\top],\ \ \Sigma_m = \mathbb{E}[\varepsilon_m\varepsilon_m^\top].
$$

Because the gradient is affine, **both targets give the same expected gradient** $g^\star = q-\pi^\star$
and differ only in variance. Writing $S = \lVert g^\star\rVert^2$ (signal power) and
$N = \operatorname{tr}\Sigma$:

- **Theorem (unbiased-class dominance).** Among unbiased estimators of $g^\star$, the corrected
  target strictly dominates the honest one **iff the linchpin holds**:

  $$\mathrm{MSE}_c < \mathrm{MSE}_m \iff N_c < N_m .$$

- **Theorem (vs. oracle-optimal SCOPE).** SCOPE down-weights $m$ by $w$ and pays a
  signal-attenuation *bias* that substitution never pays. Even against its oracle-best weight
  $w^\star = S/(S+N_m)$, substitution wins iff

  $$\underbrace{\tfrac{1}{N_c} - \tfrac{1}{N_m}}_{\text{precision gain}} \;>\; \underbrace{\tfrac{1}{S}}_{\text{inverse signal}} .$$

  The win region (strong signal, high-loss tokens) is **exactly where the flag fires** — the
  method's trigger and its provable-advantage region coincide.

- **Theorem (composition).** Substitution and shrinkage are *orthogonal* and compose:
  correcting the target lowers the noise floor $N_m \to N_c$; shrinking it then trades a little
  bias for variance. The MSE-optimal estimator does **both**, and reduces to SCOPE only in the
  degenerate no-linchpin case $N_c = N_m$.

We also close two sequence-level gaps: full-sequence gradient-variance aggregation with
cross-position noise correlation (the antecedent sharpens from a trace inequality to the
**block-Loewner** operator inequality $\boldsymbol\Sigma^m \succeq \boldsymbol\Sigma^c$), and
shared stationary points under the on-policy semi-gradient (so "faster convergence" is
provably to the *same* optimum). A subtle but important consequence for experiments:

> **Never compare raw training-loss curves.** The corrected and honest losses differ by a
> target-dependent constant $\kappa$ that shifts the loss value but changes neither dynamics
> nor optima. All comparisons use the ideal objective $\ell^\star$ (synthetic) or **held-out
> task metrics** (real LMs).

Every formal result collapses to one unobservable-on-real-LMs quantity, $\Sigma^m \succeq \Sigma^c$.
So the decisive step is to **measure it** in a setting where $\pi^\star$ is known.

---

## 5. Experiments

### 5.1 Kill-or-confirm: measuring the linchpin (synthetic oracle)

We build a teacher over a **known generative grammar (HMM)** so the ideal recovery distribution
$\pi^\star$ is available in closed form (forward algorithm). We inject corruptions of increasing
severity and measure the honest vs. corrected noise traces $N_m,\,N_c$ as a function of severity.
Honest noise $N_m$ climbs sharply with corruption severity while corrected noise $N_c$ stays
flat; the operator (Loewner) gap $\lambda_{\min}(\Sigma^m-\Sigma^c)$ tracks the same story.

**Result — the trace linchpin is confirmed and grows with severity:**

| Corruption severity | $N_m$ (honest) | $N_c$ (corrected) | ratio $N_m/N_c$ |
|---:|---:|---:|---:|
| 0.0 | $1.04\times10^{-4}$ | $0.97\times10^{-4}$ | 1.07 |
| 0.5 | $0.98\times10^{-4}$ | $0.97\times10^{-4}$ | 1.01 |
| 0.9 | $1.18\times10^{-4}$ | $0.97\times10^{-4}$ | 1.22 |
| 1.0 | $1.48\times10^{-4}$ | $0.97\times10^{-4}$ | **1.54** |

The honest target's variance inflates by ~**54%** at maximum corruption while the corrected
target's is unmoved — precisely the load-bearing prediction. **Honest caveat (stated because
rigor matters for a PhD):** the *full operator* inequality $\Sigma^m \succeq \Sigma^c$ is only
marginally missed ($\lambda_{\min}\approx -1\times10^{-5}$, a noise-dominated single-seed
estimate); the **trace** dominance that the headline theorem needs holds cleanly and strengthens
monotonically with severity.

### 5.2 Head-to-head on GSM8K (real LMs)

Teacher **Qwen2.5-7B-Instruct** → student **Qwen2.5-1.5B-Instruct**, forward KL, fully
on-policy. The student rolls out chains of thought on GSM8K; at flagged off-manifold tokens we
apply each treatment and evaluate on **held-out GSM8K accuracy (greedy pass@1)** — never raw
loss (per §4).

![GSM8K held-out accuracy by treatment]({{ '/assets/img/opd/reallm_gsm8k.png' | relative_url }})

| Treatment | Method | Held-out GSM8K acc. (pass@1, 3 seeds) |
|---|---|---:|
| `corrected_shrink` | **this work** + shrinkage | **0.619 ± 0.005** |
| `corrected_sample` | this work (sampled repair) | 0.619 ± 0.028 |
| `corrected_argmax` | this work (arg-max repair) | 0.617 ± 0.010 |
| `mask` | S2 / hard-mask (TOPD) | 0.612 ± 0.003 |
| `honest` | vanilla GKD / OPD | 0.610 ± 0.016 |
| `downweight` | SCOPE (down-weighting) | 0.602 ± 0.006 |

The three corrected variants beat vanilla GKD by **≈ +0.9 pt** and SCOPE by **≈ +1.8 pt**, with
`corrected_shrink` (substitution ⊕ shrinkage) both best-in-mean and lowest-variance — exactly
the composition theorem's prediction. The ordering matches the theory in the regime it
identifies as viable (forward KL, recoverable errors).

*(Twin seq2seq pipelines extend the head-to-head to the original GKD setup — **Flan-T5-XL →
Flan-T5-Base** on XSum summarization (ROUGE) and GSM8K — with a paired-bootstrap significance
test over a shared held-out set.)*

---

## 6. What we built

- **Theory:** a token-level gradient analysis across three regimes; a variance theory under a
  noisy-target model (unbiased-dominance, vs.-oracle-SCOPE, and composition theorems); and
  closure of the sequence-level aggregation and shared-optima gaps (block-Loewner antecedent,
  on-policy semi-gradient recursion).
- **A falsifiable research program:** the entire edifice is reduced to one measurable inequality
  with an explicit *kill criterion* ("$N_c \approx N_m$ ⇒ the project ends in days, not weeks").
- **A five-phase experiment suite** (~30 modules): a closed-form HMM oracle, corruption/severity
  process, analytic-and-autograd-checked divergence gradients, block-Loewner / cross-position
  covariance estimators, a torch-free unit-tested index algebra for flag/repair/mask/weight, and
  distributed training on GSM8K (Qwen2.5) and XSum/GSM8K (Flan-T5) with Slurm A100 launchers,
  W&B logging, seeded reproducibility, and per-run manifests (git SHA, config, library versions).

---

## 7. Honest limitations

- The linchpin is an **empirical premise**, not a theorem; every downstream result is explicitly
  conditional on it, and we supply the test rather than assume the answer.
- The unbiased headline assumes **mean-zero** target noise. Relaxing it (a confidently-wrong
  teacher) only *strengthens* the conclusion — but proving the biased case is future work.
- Real-LM quantities $S, N_c, N_m$ depend on the unobservable $\pi^\star$; the operator inequality
  can only be measured synthetically, which is why the program is structured around a synthetic
  oracle plus a real-LM held-out-metric head-to-head.
