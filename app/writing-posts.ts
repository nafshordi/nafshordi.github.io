import { isWritingVisible, removeUnreleasedLinks } from "./writing-release";

export const allWritingPosts = [
  {
    title: "A Black Hole Is Not Just a Bell: When Does Ringdown Begin?",
    slug: "when-does-ringdown-begin",
    path: "/2026/11/27/when-does-ringdown-begin/",
    type: "post" as const,
    date: "2026-11-27",
    html: `<article class="writing-post">
<p class="writing-dek">When two black holes merge, the remnant rings like a struck bell, and that ringing is how we test whether it is the black hole Einstein's theory predicts. Jahed Abedi and I asked what the horizon itself allows during the first moments of that ringing. The answer changes which tones we should expect to hear, and when.</p>
<figure class="writing-paper-figure">
  <picture><source media="(max-width: 640px)" srcset="/images/writing/ringdown-bell-illustration-mobile.png" /><img src="/images/writing/ringdown-bell-illustration.png" alt="Illustration on a dark navy background: a large bronze-outlined bell whose clapper is a black hole, a black disk ringed with glowing orange light, hanging just below the bell's mouth, with faint teal circles spreading outward like ripples of sound." loading="lazy" decoding="async" /></picture>
  <figcaption>Illustration: a black hole as the clapper of a bell. A bell rings with its own tones only after the hammer has left it; a black hole formed in a merger is still being driven by what falls in during the first moments of its ringdown.</figcaption>
</figure>
<h2>The bell picture</h2>
<p>Strike a bell and it rings at its own pitches. They are set by its shape and material, not by the hammer. A black hole formed in a merger does something similar. In the last part of the gravitational-wave signal it rings at its <em>quasinormal modes</em>: damped tones whose frequencies and decay rates depend only on its mass and spin. Measure two or more of them, check that they point to the same mass and spin, and you have tested the Kerr solution of general relativity. This is black-hole spectroscopy.</p>
<p>The longest-lived tone is the fundamental mode. Its overtones die away faster. Because the signal is loudest near its peak, many analyses fit the fundamental mode together with overtones starting close to the moment of merger.</p>
<p>But a bell rings at its own pitches only after the hammer has left it. While the hammer is still in contact, what you hear is partly the hammer.</p>
<h2>What the horizon allows</h2>
<p>Quasinormal modes are defined by a boundary condition: at the horizon, keep only waves that fall in. We asked a simple question about the waves this condition throws away. What does a regular horizon, one that an infalling observer crosses without noticing anything special, require of them?</p>
<p>For a scalar-like perturbation, asking for bounded derivatives in a frame that is regular at the future horizon rules out outgoing waves that decay more slowly than the surface gravity, <em>&kappa;</em>, the horizon's own natural rate. Asking for smoothness then picks out a ladder of frequencies,</p>
<p>
<strong>
<em>&omega;</em> = <em>m</em>&Omega;<sub>H</sub> &minus; <em>i j &kappa;</em>, &nbsp; <em>j</em> = 1, 2, &hellip;</strong>
</p>
<p>where &Omega;<sub>H</sub> is the angular velocity of the horizon. We call these the <em>horizon modes</em>.</p>
<p>None of this changes the quasinormal-mode spectrum. It matters for the transient. During a merger, the source is still falling through the horizon, and it drives the outside at the horizon frequencies. Each quasinormal mode then has two parts: a driven part that follows the source, and a free part, the bell's own ringing. The free part takes over only once the driving decays faster than the mode itself.</p>
<p>Here the ordering matters. For a Schwarzschild black hole, and for the dominant <em>&ell;</em> = <em>m</em> = 2 modes of a spinning Kerr black hole, only the fundamental mode decays more slowly than <em>&kappa;</em>. So the fundamental mode separates from the driving early. The overtones decay faster and stay driven until the source is hidden behind the potential barrier that surrounds the black hole. In general, then, overtone amplitudes fitted near the peak of the signal are not the amplitudes of free oscillations.</p>
<figure class="writing-paper-figure">
  <a href="/images/writing/ringdown-damping-vs-spin.svg" target="_blank" rel="noreferrer"><picture><source media="(max-width: 640px)" srcset="/images/writing/ringdown-damping-vs-spin-mobile.svg" /><img src="/images/writing/ringdown-damping-vs-spin.svg" alt="Line chart of the damping rate of the five lowest l = m = 2 quasinormal modes of a Kerr black hole, divided by the horizon's surface gravity kappa, against remnant spin from 0 to 0.95. Dashed horizontal lines at 1, 2, 3 and 4 mark the horizon modes. The fundamental mode stays between about 0.36 and 0.45, below the line at 1, for every spin; the first overtone stays between about 1.1 and 1.3, just above it, and the higher overtones lie higher still. A dotted vertical line marks the GW250114 remnant spin of about 0.68." loading="lazy" decoding="async" /></picture></a>
  <figcaption>Damping rates of the <em>&ell;</em> = <em>m</em> = 2 Kerr quasinormal modes in units of the surface gravity <em>&kappa;</em>, as a function of the remnant spin; dashed lines mark the horizon modes. Only the fundamental mode lies below <em>&kappa;</em>, at every spin. Redrawn from Fig. 3 of the paper, with frequencies computed with the qnm package. A theoretical calculation, not a measurement.</figcaption>
</figure>
<h2>A test on GW250114</h2>
<p>GW250114 is an exceptionally loud binary black-hole merger, observed in January 2025, and loud enough to fit its ringdown with more than one mode. We compared two ringdown models:</p>
<p>1. the fundamental mode plus its first overtone;<br />2. the fundamental mode plus the first horizon mode, <em>&omega;</em> = 2&Omega;<sub>H</sub> &minus; <em>i&kappa;</em>.</p>
<p>For start times from 2<em>M</em><sub>f</sub> before to 8<em>M</em><sub>f</sub> after coalescence, where <em>M</em><sub>f</sub> is the mass of the final black hole in geometric units, the data prefer the second model, with Bayes factors between 2 and 30.</p>
<p>The horizon-mode fit also returns a remnant that is heavier and spins faster than the inspiral predicts. That is what we would expect from nonlinear backreaction: the horizon that emits this mode has not yet settled to its final mass and spin.</p>
<h2>Still general relativity</h2>
<p>Is this a hint of new physics? No. We injected waveforms calibrated to numerical relativity, that is, ordinary general relativity, into simulated data without noise, and analysed them in the same way. They reproduce both the preference for the horizon mode and the shift in mass and spin. Both are features of how general relativity rings down. What changes is the bookkeeping: which part of the early signal is the bell, and which part is still the hammer.</p>
<h2>What this does and does not say</h2>
<p>It is not a new detection, and it does not point to exotic structure at the horizon. The horizon modes follow from asking an ordinary horizon to be regular.</p>
<p>The horizon statements are local and are derived for scalar-like perturbations. The comparison on GW250114 is between these two specific two-mode models, over the start times quoted above.</p>
<p class="writing-closing">What it does say is practical. When overtones are fitted near the peak of a merger signal, their amplitudes should not be read as those of free oscillations. Analyses that rely on early overtones need to account for the driven transient. That matters more as detectors improve and more mergers become loud enough for spectroscopy. The data and analysis scripts are public, so anyone can rerun the comparison. The preprint, written with Jahed Abedi, is <a href="https://arxiv.org/abs/2611.26591">arXiv:2611.26591</a>; the data and scripts are at <a href="https://github.com/jahedabedi/horizon-mode-ringdown-GW250114">github.com/jahedabedi/horizon-mode-ringdown-GW250114</a>. Jahed also made <a href="https://www.youtube.com/watch?v=fZHeBd1TluI">a four-minute video</a> that explains the result.</p>
</article>`,
  },
  {
    title: "A Field That Never Waves, for a Universe That Bounces",
    slug: "giving-the-big-bounce-a-local-description",
    path: "/2026/10/12/giving-the-big-bounce-a-local-description/",
    type: "post" as const,
    date: "2026-10-12",
    html: `<article class="writing-post">
<p class="writing-dek">Loop quantum cosmology replaces the big bang with a bounce, but only inside a simplified model. Kristina Giesel and I asked whether that bounce can be written as a local, generally covariant theory without adding a new wave to the universe. It can, using a field whose only job is to enforce a rule.</p>
<p>Run an ordinary expanding cosmological solution backward and the universe grows denser without limit, until the equations stop making sense. That breakdown, the big bang singularity, is less a description of the beginning than an admission that the theory has run out of road.</p>
<p>Loop quantum cosmology, or LQC, offers one way past it. It applies quantum-gravity ideas to a deliberately simplified universe: perfectly smooth, the same in every direction, spatially flat. In that setting the familiar Friedmann equation, which ties the expansion rate <em>H</em> to the density <em>&rho;</em>, picks up a correction:</p>
<p>
<strong>
<em>H</em>
<sup>2</sup> = <em>&rho;</em>(1 &minus; <em>&rho;</em>/<em>&rho;</em>
<sub>c</sub>)/(3<em>M</em>
<sub>Pl</sub>
<sup>2</sup>)</strong>
</p>
<p>At ordinary densities the correction is negligible. As <em>&rho;</em> approaches a finite critical density <em>&rho;</em>
<sub>c</sub>, the right-hand side shrinks to zero, and so does <em>H</em>. Contraction halts, and expansion begins. There is a bounce instead of a singularity.</p>
<h2>An equation is not yet a theory</h2>
<p>This equation lives only in the simplified model. To ask how ripples, lumps or gravitational waves behave near the bounce, you want an <em>action</em>: a rule for spacetime that is local, can be written independently of a choice of coordinates (general covariance), and applies everywhere, not only to a perfectly smooth universe.</p>
<p>That turns out to be hard. Lovelock's theorem leaves essentially Einstein gravity, with a possible cosmological constant, if we demand a local, metric-only theory with second-order equations in four dimensions. The usual way out is to add a new field. New fields, however, usually bring new waves and new particles. Earlier covariant reconstructions of the LQC bounce paid other prices. Some relied on functions obtained numerically or by fitting. Others removed the unwanted modes only perturbatively.</p>
<h2>A field that only enforces</h2>
<p>The tool we used is the cuscuton, a field that my colleagues and I proposed in 2006. Its kinetic term is a square root rather than the usual square. As a result, its equation of motion is not a wave equation at all. It is a <em>constraint</em>, a condition that the geometry of space must satisfy at each moment. Formally, its perturbations have an infinite speed of sound. That is a way of saying there is no wave to propagate. It does not mean signals can be sent instantaneously. In short, the cuscuton adds no extra locally propagating scalar.</p>
<p>The key step was noticing that LQC already contains the right variable. In LQC, gravity enters through a compact angle, the polymerization angle <em>&theta;</em>. In terms of that angle, the density is <em>&rho;</em>
<sub>c</sub>&thinsp;sin<sup>2</sup>(<em>&theta;</em>/2) and the expansion rate is proportional to sin&thinsp;<em>&theta;</em>. So we made <em>&theta;</em> the cuscuton field and gave its square-root term an angle-dependent tension.</p>
<p>The pieces then fall into place. The cuscuton's constraint sets <em>H</em> proportional to sin&thinsp;<em>&theta;</em>. The field carries a <em>negative</em> energy density, which supplies exactly the &minus;<em>&rho;</em>
<sup>2</sup>/<em>&rho;</em>
<sub>c</sub> term. Einstein's equation then forces <em>&rho;</em> = <em>&rho;</em>
<sub>c</sub>&thinsp;sin<sup>2</sup>(<em>&theta;</em>/2). Combined, these reproduce the LQC equation exactly, in closed form, with the bounce at <em>&theta;</em> = &pi;. No particular kind of matter has to be chosen. The result holds for any minimally coupled, conserved matter with <em>&rho;</em> + <em>p</em> &gt; 0 on the regular branch. Trajectories that violate the null energy condition fall outside it.</p>
<figure class="writing-paper-figure">
  <a href="/images/writing/lqc-bounce-ellipse.svg" target="_blank" rel="noreferrer"><picture><source media="(max-width: 640px)" srcset="/images/writing/lqc-bounce-ellipse-mobile.svg" /><img src="/images/writing/lqc-bounce-ellipse.svg" alt="Normalized LQC constraint: contraction approaches the critical-density bounce, then expansion returns toward lower density. The closed ellipse is not a prediction of repeated cycles." loading="lazy" decoding="async" /></picture></a>
  <figcaption>Original diagram of the standard flat-FLRW LQC background constraint. Density is normalized to the critical density; the expansion rate is normalized to its maximum magnitude. Arrows assume minimally coupled conserved matter with density plus pressure positive, on the regular branch. A closed constraint locus does not by itself predict repeated cycles. This is not an observational measurement.</figcaption>
</figure>
<h2>Same bounce, different universes</h2>
<p>We are not the only ones to reach this ellipse. Limiting-curvature mimetic gravity, which builds on a constrained clock field, reproduces the same flat-universe bounce. We found an exact bridge between the two approaches. A branchwise Legendre transformation maps the homogeneous mimetic system, with its clock fixed and its dust-like energy set to zero, onto our cuscuton. That bridge also explains where the cuscuton's odd-looking angular factors come from.</p>
<p>The bridge ends at the smooth background. In a lumpy universe the two theories differ. Mimetic gravity carries an extra dust-like scalar, with zero sound speed in its minimal form and a negative squared sound speed in the version that reproduces LQC. The cuscuton carries no such mode. The lesson is that two theories can agree perfectly on how the whole universe expands and still disagree about the dynamics of the ripples on top of it.</p>
<h2>What remains open</h2>
<p>That lesson also limits our own result. Matching the background does not match perturbations, anisotropy or full loop quantum gravity. We have not yet computed perturbations for this particular action, and stability results for other cuscuton bounce models cannot stand in for that calculation. Anisotropic LQC generally modifies more than the mean curvature our construction tracks, so agreement there is not guaranteed. Our construction is an effective representation of the LQC holonomy correction. It is not derived from full quantum gravity, and it is not evidence that our universe actually bounced.</p>
<p class="writing-closing">So why build it? Within effective LQC, several established methods of handling cosmic ripples share the same bounce but disagree about the ripples themselves. A specified covariant action removes that freedom at the classical level: expand it around a chosen bounce background, and its perturbation equations follow. Our angular cuscuton is now a definite candidate for that test. Agreement with a particular LQC perturbation prescription would extend the bridge beyond the smooth background. Disagreement would show where a field that never waves stops being enough. Either outcome is useful. The preprint, written with Kristina Giesel, is <a href="https://arxiv.org/abs/2609.35222">arXiv:2609.35222</a>. The original cuscuton paper is <a href="https://arxiv.org/abs/hep-th/0609150">arXiv:hep-th/0609150</a>.</p>
</article>`,
  },
  {
    title: "Sharper Eyes to see Universe's First Instant",
    slug: "what-can-the-primordial-spectrum-tell-us",
    path: "/2026/10/08/what-can-the-primordial-spectrum-tell-us/",
    type: "post" as const,
    date: "2026-10-08",
    html: `<article class="writing-post">

<p class="writing-dek">Whether popular stories of the Big Bang's first instant survive today's data depends on what else we let vary. The next generation of telescopes could remove that ambiguity.</p>

<p>Ruling things out in cosmology has an uncomfortable feature: the verdict depends on what you assume you already know.</p>

<p>Every structure in the universe, from galaxies and clusters to us, grew from tiny differences in density that existed at the very beginning. The cosmic microwave background, the oldest light we can see, preserves a record of them. Their statistical recipe is called the primordial power spectrum. It tells us how strong those early variations were at each physical scale. To a good approximation, it follows a simple power law with two key properties. The <em>tilt</em>, n<sub>s</sub>, sits just below 1, which means the fluctuations are slightly stronger on larger scales. The <em>running</em>, α<sub>s</sub>, asks whether that tilt itself drifts with scale.</p>

<p>These two numbers matter because rival accounts of the first instant predict them. Starobinsky inflation, axion monodromy, holographic cosmologies, Quantum Quadratic Gravity and the Bi-thermal Big Bang each land somewhere between n<sub>s</sub> ≈ 0.96 and 0.983, with α<sub>s</sub> close to zero. Measuring the two numbers precisely is a way of cross-examining theories of the Big Bang itself.</p>

<h2>A verdict that depends on the fine print</h2>

<p>In <a href="https://arxiv.org/abs/2609.35964">a new preprint</a> with Zachary Cheslog, Emily Finson, Amanda MacInnis, Neelima Sehgal, Simran K. Nerval and Renée Hložek, we combined microwave-background data from <em>Planck</em>, ACT and SPT (together, CMB-PAS) with the latest galaxy-distance measurements from DESI DR2. In a more restrictive fit, where certain neutrino-sector quantities are held at their standard values, two models are disfavored at roughly 95% confidence. One is Starobinsky inflation. The other is the Bi-thermal Big Bang, which João Magueijo and I <a href="https://arxiv.org/abs/1603.03312">proposed</a>.</p>

<p>That would make a tidy headline, but it would lean on the fine print. Neutrinos are already part of standard cosmology. The restrictive fit, however, fixes two quantities in the light-particle sector: the effective abundance of light relics, N<sub>eff</sub>, and the sum of the neutrino masses, Σm<sub>ν</sub>. Both leave imprints on the microwave sky that can partly mimic a change in tilt. There are good reasons to let them vary. Additional light relics contributing to the radiation density could shift N<sub>eff</sub> away from its standard value. The data's own upper limit on the mass sum, below 0.056 eV at 95% confidence, already sits in mild tension with neutrino-oscillation experiments.</p>

<p>When we free both quantities, the extended nine-parameter fit gives n<sub>s</sub> = 0.9758 ± 0.0064 and α<sub>s</sub> = 0.0080 ± 0.0064. The running has a slightly positive central value but remains consistent with zero; there is no detection of nonzero running. Starobinsky inflation and the Bi-thermal model both fall back within the allowed region. This does not exonerate them, and it is not a preference for them. It means neither is excluded in this extended fit once those neutrino-sector quantities are left free.</p>

<figure class="writing-paper-figure" id="spectrum-figure-2">
  <a href="/images/writing/primordial-spectrum-figure-2.svg" target="_blank" rel="noreferrer"><picture><source media="(max-width: 640px)" srcset="/images/writing/primordial-spectrum-figure-2-mobile.svg" /><img src="/images/writing/primordial-spectrum-figure-2.svg" alt="Paper Figure 2: current gold constraints on primordial tilt and running, compared with smaller green SO-like and red CMB-HD-like conditional forecast contours. Seven original theory markers and ranges remain near zero running." loading="lazy" decoding="async" /></picture></a>
  <figcaption>Adapted from <a href="https://arxiv.org/html/2609.35964v1#S6.F2.fig2" target="_blank" rel="noreferrer">Cheslog et al., Figure 2</a> (CC BY 4.0). The paper's actual contours and theory markers are preserved in a focused view with new labels. Gold: current Planck+ACT+SPT (CMB-PAS) and DESI DR2 constraints. Green and red: SO-like and CMB-HD-like forecasts with mock DESI data, centered on the current marginalized means. Inner and outer contours show 1σ and 2σ regions in the nine-parameter ΛCDM + α<sub>s</sub> + N<sub>eff</sub> + Σm<sub>ν</sub> analysis; n<sub>s</sub> is tilt and α<sub>s</sub> is running.</figcaption>
</figure>

<details><summary>Which theories do the markers represent?</summary><p>Light-blue star: Bi-thermal Big Bang. Blue pentagons: Starobinsky/Higgs inflation and exponential α-attractor. Pink circle: SUSY GUTS. Green upward triangles: axion monodromy/monomial inflation with power 2/5. Gray downward triangles: polynomial α-attractor with κ = 2. Gold squares: quantum quadratic gravity. Orange diamonds: renormalizable holographic cosmology. Inflationary ranges use N<sub>*</sub> = 47–57 e-folds where applicable, as in the paper.</p></details>

<p>Quantum Quadratic Gravity is also in Figure 2, marked by squares. It connects directly to <a href="/2026/09/22/where-could-inflation-begin/">Where Could Inflation Begin?</a>, my recent essay on work with Ruolin Liu. There we asked how the quantum running of gravity could supply a starting point for inflation. Here, its predictions face the same tilt-and-running test as the other models.</p>

<h2>What sharper eyes could do</h2>

<p>The degeneracy need not remain this strong. We forecast what an SO-like and a CMB-HD-like survey, each combined with mock DESI distance data, could achieve. Both could substantially untangle N<sub>eff</sub> from the tilt. The forecasts are centered on today's marginalized mean values. <em>If</em> those central values persist, an SO-like survey could exclude the Bi-thermal and Starobinsky models at about 3σ. A CMB-HD-like survey could exclude every early-universe model we considered by at least 6σ, including the one I helped propose. That is the point of making a sharp prediction.</p>

<p>The "if" carries real weight. Central values move as data improve. These forecasts measure how finely an instrument could resolve the question. They do not tell us which answer it will find.</p>

<h2>Beyond two numbers</h2>

<p>The tilt and running compress the spectrum into a couple of numbers. We can also ask about its full shape. For Figure 3, we drop the power-law assumption and fit the spectrum's amplitude in independent bins of wavenumber, together with four other standard cosmological parameters. This is a separate analysis from the nine-parameter fit above, and it is not model-free. Because the amplitude is entangled with the optical depth to reionization, τ, the quantity actually measured is e<sup>−2τ</sup>P(k).</p>

<figure class="writing-paper-figure" id="spectrum-figure-3">
  <a href="/images/writing/primordial-spectrum-figure-3.svg" target="_blank" rel="noreferrer"><picture><source media="(max-width: 640px)" srcset="/images/writing/primordial-spectrum-figure-3-mobile.svg" /><img src="/images/writing/primordial-spectrum-figure-3.svg" alt="Paper Figure 3 with both panels: weighted primordial power by scale, retaining current gray and gold bins, forecast orange and blue points and error bars, and two theory curves; below, the same results' fractional uncertainties on a logarithmic percent axis." loading="lazy" decoding="async" /></picture></a>
  <figcaption>Adapted from <a href="https://arxiv.org/html/2609.35964v1#S6.F3" target="_blank" rel="noreferrer">Cheslog et al., Figure 3</a> (CC BY 4.0), preserving both original panels, plotted values and error bars. Upper panel: 10<sup>9</sup> e<sup>−2τ</sup>P(k), where τ is the optical depth to reionization, with 1σ errors. Lower panel: fractional uncertainty, relabeled as percentages on the original logarithmic scale. Gray is current Planck+ACT+DESI DR1 (P-ACT-LB); gold is current Planck+ACT+SPT (CMB-PAS). Orange and blue are SO-like and CMB-HD-like forecasts. The solid curve is the Planck 2018 best-fit power law; the dashed curve is an illustrative super-renormalizable holographic model. This reconstruction varies independent bin amplitudes and four ΛCDM parameters, rather than the nine-parameter fit in Figure 2. Its CMB-PAS result omits DESI DR2, whose effect here is small.</figcaption>
</figure>

<p>In the upper panel, the current bins sit comfortably on a simple power law. The dashed curve shows a non-power-law alternative, a super-renormalizable holographic spectrum that flattens on small scales. It is drawn to illustrate the kind of shape future data could test, not as something detected or favored. The lower panel shows the uncertainties, which are where the progress lies. Near k ≈ 0.2 Mpc<sup>−1</sup>, current CMB-PAS data pin the weighted spectrum to about 0.5% in our seven-bin scheme, and both forecast surveys reach about 0.1%. These numbers depend on the binning, and finer bins give larger errors per bin. Higher wavenumber means smaller physical scales. A CMB-HD-like survey would push to k ≈ 30 Mpc<sup>−1</sup>, about a hundred times smaller than current microwave-background experiments reach, though there it would constrain the spectrum only to within roughly a factor of ten.</p>

<p class="writing-closing">The lesson I take from this paper is that the survival of Starobinsky inflation, and of my own model, is currently as much a statement about what we do not know about light relics and neutrino masses as it is about the first instant. That ignorance is measurable, and the next generation of surveys could turn today's conditional verdicts into much sharper ones. The question is also shifting. We used to ask what the tilt is. Increasingly, we can ask what the shape is, over a range of scales no experiment has yet probed. Whichever stories survive that test will have earned it.</p>

<p>Read the preprint: <a href="https://arxiv.org/abs/2609.35964">arXiv:2609.35964</a> (v1). The collaboration released the binned-spectrum forecast code at <a href="https://github.com/CMB-HD/hdInitPk">hdInitPk</a>, which uses CAMB, and updated the public <a href="https://github.com/CMB-HD/hdlike">hdlike</a> likelihood and <a href="https://github.com/CMB-HD/hdfisher">hdfisher</a> Fisher codes so that parameter forecasts support CLASS as well as CAMB.</p>

</article>`,
  },
  {
    title: "Does the Universe Run on a Different G?",
    slug: "dark-energy-or-a-glitch-in-gravity",
    path: "/2026/10/05/dark-energy-or-a-glitch-in-gravity/",
    type: "post" as const,
    date: "2026-10-06",
    html: `<article class="writing-post">
<p class="writing-dek">DESI's map of cosmic distances is usually read as a hint that dark energy changes over time. In a new preprint, we test a leaner possibility: that the gravity steering cosmic expansion is slightly weaker than the gravity we measure up close.</p>
<p>Physicists treat Newton's gravitational constant, <em>G</em>, as one of the fixed points of the world. We measure it in laboratory experiments and test its consequences with the motions of planets and pulsars. Then, almost without noticing, we carry that same number across an enormous leap in scale and put it into the equation that governs how the entire Universe expands.</p>
<p>Laboratory measurements do not by themselves establish that step. It is an assumption, and a natural one. But it is still an assumption. In a new preprint with Robin Wen, Lukas Hergt and Douglas Scott, we ask whether the latest cosmological data are quietly telling us that it is slightly off.</p>
<h2>An anomaly with a default story</h2>
<p>The Dark Energy Spectroscopic Instrument (DESI) measures baryon acoustic oscillations (BAO). These are a ripple frozen into the distribution of galaxies, which serves as a cosmic ruler. Combined with the cosmic microwave background (CMB), the oldest light in the sky, DESI's data show a mild but persistent preference for departures from the standard cosmological model, ΛCDM.</p>
<p>The usual reading is that dark energy evolves. The standard version adds two parameters, <em>w</em>
<sub>0</sub> and <em>w</em>
<sub>a</sub>, which describe how dark energy's behaviour changes over cosmic time. That is a useful description. It is not a theory, because it says nothing about what physical mechanism would set those two parameters.</p>
<p>So we asked a simpler question. Are the data really asking for two new parameters, or for a single physical mismatch?</p>
<h2>One parameter</h2>
<p>The cosmic-glitch model allows two gravitational constants that are usually assumed equal to differ:</p>
<ul>
<li>
<em>G</em>
<sub>N</sub>, the Newtonian constant measured locally;</li>
<li>
<em>G</em>
<sub>cosmo</sub>, the constant that sets how the homogeneous Universe expands.</li>
</ul>
<p>A single parameter captures the mismatch: Ω<sub>g</sub> = 1 − <em>G</em>
<sub>N</sub>/<em>G</em>
<sub>cosmo</sub>. When Ω<sub>g</sub> is zero, we recover standard cosmology. When it is negative, the Universe as a whole gravitates a little more weakly than a solar system does.</p>
<p>This is not an arbitrary tweak. A mismatch of exactly this kind is a generic low-energy feature of gravity theories with a preferred slicing of time, including Hořava–Lifshitz gravity, Einstein-aether theory and the cuscuton. In the nearly incompressible Hořava/cuscuton limit discussed in the paper, a cosmic glitch remains a cosmological target even when local tests are satisfied.</p>
<h2>A prediction held out of the fit</h2>
<p>The most persuasive test is not a joint fit. A flexible model can fit a trend without tightly predicting it from an independent data set.</p>
<p>Instead, we fit each model to the CMB alone, combining data from Planck, ACT and SPT, with no DESI data entering the fits. We then ask what each fitted model implies for DESI's distances. These distances are measured relative to the sound horizon, the size of the cosmic ruler.</p>
<ul>
<li>
<strong>ΛCDM:</strong> fitted to the CMB, its predictions sit above DESI's angle-averaged and transverse points below a redshift of about one.</li>
<li>
<strong>The glitch:</strong> fitted to the same CMB data, it predicts a downward shift of 1–2% in exactly those distance ratios. Its band is about as narrow as the ΛCDM band and passes through the DESI points.</li>
<li>
<strong>Evolving dark energy:</strong> fitted to the CMB alone, its band spans several percent in either direction. The CMB by itself cannot pin down its two parameters.</li>
</ul>
<p>The broad band does not mean evolving dark energy fails once DESI is included; in a joint fit, it does well. It means the glitch makes the sharper commitment.</p>
<p>This is a held-out comparison: DESI is kept out of the fit. It is not a forecast published before the data arrived.</p>
<figure class="writing-paper-figure" id="glitch-figure-2">
  <a href="/images/writing/cosmic-glitch-figure-2.svg" target="_blank" rel="noreferrer"><picture><source media="(max-width: 640px)" srcset="/images/writing/cosmic-glitch-figure-2-mobile.svg" /><img src="/images/writing/cosmic-glitch-figure-2.svg" alt="Paper Figure 2: CMB-only distance predictions for the standard model in gray, cosmic glitch in teal, and evolving dark energy in red, compared with black DESI DR2 measurements. All three distance panels are retained. Vertical axes show percent differences from the standard-model CMB best fit; horizontal axes show logarithmic redshift. Bands are plus or minus two sigma." loading="lazy" decoding="async" /></picture></a>
  <figcaption><strong>Figure 2, adapted from the paper.</strong> Three ways to measure cosmic distances: angle-averaged, across the sky, and along the line of sight, each relative to the sound-horizon ruler r<sub>d</sub>. Zero means the ΛCDM CMB best fit. Dashed lines are each model's CMB-only best fit; bands are ±2σ posterior predictions; black points and error bars are DESI DR2 observations. The original plotted vectors are preserved, with clearer labels and ratio axes expressed as percent differences. <a href="https://arxiv.org/html/2609.40176v1#S0.F2" target="_blank" rel="noreferrer">Original Figure 2 and caption ↗</a></figcaption>
</figure>
<h2>The number</h2>
<p>When the primary CMB data are combined with DESI's latest BAO release, we find</p>
<p>
<em>G</em>
<sub>cosmo</sub>/<em>G</em>
<sub>N</sub> = 0.9920 ± 0.0025.</p>
<p>In other words, the gravity governing cosmic expansion comes out about 0.8% weaker than local gravity. That is a nominal 3.3σ preference within this model and this analysis.</p>
<p>The CMB alone already leans in this direction, at about 2σ. DESI tightens the constraint without moving its centre. Adding CMB lensing and DES supernovae gives 0.9928 ± 0.0022, still at a nominal 3.3σ.</p>
<figure class="writing-paper-figure" id="glitch-figure-1">
  <a href="/images/writing/cosmic-glitch-figure-1.svg" target="_blank" rel="noreferrer"><picture><source media="(max-width: 640px)" srcset="/images/writing/cosmic-glitch-figure-1-mobile.svg" /><img src="/images/writing/cosmic-glitch-figure-1.svg" alt="Paper Figure 1: actual marginalized posterior curves for the glitch parameter, with CMB only in red, CMB plus DESI BAO in blue, and also lensing and supernovae in green. Adding DESI narrows the curve. All peak at negative values, corresponding to weaker cosmological gravity; the dashed zero line marks equal couplings. The axis expresses the glitch parameter as a percentage, not the exact percentage change in gravitational coupling." loading="lazy" decoding="async" /></picture></a>
  <figcaption><strong>Figure 1, adapted from the paper.</strong> Adding DESI narrows the allowed mismatch without greatly moving its center. These are the original marginalized posterior curves, not Gaussian reconstructions. The horizontal axis shows 100 × Ω<sub>g</sub>, where Ω<sub>g</sub> = 1 − G<sub>N</sub>/G<sub>cosmo</sub>; negative values mean weaker cosmological gravity. The dashed zero line marks equal couplings. Posterior density is conditional on this model and analysis, not the probability that a gravity theory is true. <a href="https://arxiv.org/html/2609.40176v1#S0.F1" target="_blank" rel="noreferrer">Original Figure 1 and caption ↗</a></figcaption>
</figure>
<h2>What this does not settle</h2>
<p>A 3.3σ preference within one model is not a probability that the model is true, and it is not a discovery.</p>
<p>Comparing the competing explanations requires a different calculation: Bayesian evidence. For computational reasons, we computed it with the foreground-marginalized SPA lite CMB likelihood, rather than the Hillik likelihood used for the main fit. Relative to ΛCDM, the differences in log-evidence under our adopted priors are:</p>
<ul>
<li>
<strong>CMB plus DESI:</strong> both the glitch and evolving dark energy score about +3.2. That is a tie, so the second parameter buys nothing extra.</li>
<li>
<strong>Adding lensing and supernovae:</strong> the glitch drops to +1.1 and evolving dark energy to +2.2. That mildly favours evolving dark energy, whose extra freedom can accommodate the higher matter density that supernovae prefer.</li>
</ul>
<p>Neither result is a decisive verdict, and both depend on the choice of priors.</p>
<p>The theory also has an open seam. We model how fluctuations evolve with an effective prescription. When we vary the assumed sound speed of those fluctuations, the preference for weaker cosmological gravity survives, staying at or above 2.8σ. Its numerical value shifts, however: in the high-sound-speed regime the physical theories point to, Ω<sub>g</sub> is closer to −0.006.</p>
<p>A first-principles treatment of finite-speed perturbations, derived from an underlying gravitational theory, is still to be done. This result is not a detection of Hořava gravity as a complete theory, and it is not evidence that every modified-gravity idea is favoured.</p>
<h2>How it could fail</h2>
<p>The glitch is testable precisely because its two constants play different roles. Expansion follows <em>G</em>
<sub>cosmo</sub>, while the pull of matter on matter still follows <em>G</em>
<sub>N</sub>. As a result, cosmic structure grows slightly faster than in ΛCDM. The model predicts that:</p>
<ul>
<li>the late-time clustering amplitude should exceed the ΛCDM extrapolation from the CMB by a few percent;</li>
<li>the clustering combination fσ<sub>8</sub>, measured through redshift-space distortions, should show a nearly constant offset of about 3% between redshifts 0.3 and 1.5;</li>
<li>gravitational lensing and galaxy motions should respond in lockstep;</li>
<li>slowly evolving gravitational potentials should leave a mark in correlations between the CMB and galaxies.</li>
</ul>
<p>These checks have to be carried out within the glitch model itself, rather than by borrowing parameters inferred under ΛCDM. DESI, Euclid, Rubin, ACT, SPT and the Simons Observatory can all sharpen the test.</p>
<p class="writing-closing">What makes this result interesting to me is not the significance alone, but the economy. One number, calibrated on the oldest light in the Universe, lands where DESI's galaxies sit. That agreement may still dissolve under better data or a fuller theory. Even so, the DESI-era anomaly need not be read first as evidence of evolving dark energy. A single, physically motivated glitch in gravity deserves to be tested alongside evolving dark energy, not after it, and structure-growth measurements are where it will stand or fall.</p>
<h2>Resources</h2>
<ul>
<li>
<a href="https://arxiv.org/abs/2609.40176">Wen, Hergt, Afshordi &amp; Scott, “Is DESI Seeing Dynamical Dark Energy, or a Cosmic Glitch in Gravity?” (arXiv:2609.40176, preprint)</a>
</li>
<li>
<a href="https://arxiv.org/abs/2311.03028">Earlier cosmic-glitch paper (arXiv:2311.03028)</a>
</li>
<li>
<a href="https://github.com/lukashergt/CAMB/tree/CGG">Modified CAMB code for the cosmic-glitch model</a>
</li>
</ul>
</article>`,
  },
  {
    title: "Where Could Inflation Begin?",
    slug: "where-could-inflation-begin",
    path: "/2026/09/22/where-could-inflation-begin/",
    type: "post" as const,
    date: "2026-09-22",
    html: `<article class="writing-post">
<p class="writing-dek">A new paper with Ruolin Liu asks how an early universe driven by quadratic gravity could begin its inflationary phase, and what a future measurement of primordial gravitational waves might tell us.</p>

<p>Cosmologists are good at describing what inflation could do: a brief era of rapid expansion can help explain why the universe looks so smooth on large scales. We are less certain about what set it in motion. In a <a href="https://arxiv.org/abs/2609.24912" target="_blank" rel="noreferrer">new preprint</a>, Ruolin Liu and I return to that starting point in a model where the quantum running of gravity itself drives inflation.</p>

<figure class="writing-collaborator">
  <img src="/images/ruolin-liu.png" alt="Portrait of Ruolin Liu" loading="lazy" decoding="async" />
  <figcaption>
    <strong><a href="https://perimeterinstitute.ca/people/ruolin-liu" target="_blank" rel="noreferrer">Ruolin Liu ↗</a></strong>
    <span>First author of the preprint and a PhD researcher in cosmology at the University of Waterloo and Perimeter Institute.</span>
    <span>Portrait: Perimeter Institute.</span>
  </figcaption>
</figure>

<p>Our <a href="https://doi.org/10.1103/6gtx-j455" target="_blank" rel="noreferrer">earlier paper</a> explored a version of quadratic gravity that could produce the slow roll needed for inflation. It left a sharp question. The proposed starting geometry was not stationary once a contribution from the quantum trace anomaly was included. If a model cannot consistently describe its proposed starting state, good predictions for what happens later are not enough.</p>

<h2>The term we could not leave out</h2>

<p>The new calculation keeps the running coefficient of the Gauss–Bonnet term. With a fixed coefficient, that term is topological in four dimensions, so it is often set aside when deriving local equations of motion. Here its coefficient changes with the energy scale. That change matters.</p>

<p>At one particular ratio of the gravitational couplings, the Gauss–Bonnet contribution balances the running of the curvature-squared term. The result is a stationary de Sitter solution: a mathematical model of an almost constant expansion rate. We find the same stationary point through the gravitational constraint and the action of a compact Euclidean geometry. The associated potential has an exceptionally flat summit connected to the slope along which inflation could proceed.</p>

<p>This supplies a possible starting state within the model. It does not show that the real universe began there. The quantum state that would place the universe near the summit, and start its departure from it, remains an open question.</p>

<h2>What could the sky decide?</h2>

<p>The most useful part of a cosmological model is where it meets data. In the range of parameters we study, the paper predicts a scalar tilt of roughly 0.973–0.978 and a tensor-to-scalar ratio of at least about 0.008. The latter measures the possible imprint of primordial gravitational waves on the polarization of the cosmic microwave background. These are predictions of this model, not observed primordial waves.</p>

<figure class="writing-paper-figure">
  <a href="/images/writing/gauss-bonnet-ns-r-figure-3a.png" target="_blank" rel="noreferrer" aria-label="Open the full-resolution n-s versus r plot">
    <img src="/images/writing/gauss-bonnet-ns-r-figure-3a.png" alt="Figure 3(a): predicted tensor-to-scalar ratio r against scalar tilt n-s, compared with approximate CMB constraint regions; pure-gravity markers lie above the current bound" loading="lazy" decoding="async" />
  </a>
  <figcaption>Figure 3(a), cropped from <a href="https://arxiv.org/abs/2609.24912" target="_blank" rel="noreferrer">our preprint</a> (CC BY 4.0). Colored tracks are model predictions for 50–60 e-folds; the shaded regions summarize approximate likelihoods built from published CMB constraints. Open circles mark the excluded pure-gravity cases, and the star marks a representative viable solution.</figcaption>
</figure>

<p>Current limits already rule out the pure-gravity version of this scenario. To bring the predicted tensor signal below the present bound, the calculation needs a very large matter sector. We do not know whether nature provides such a sector. The model also leaves reheating, the emergence of ordinary Einstein gravity after inflation, and the interpretation of an extra spin-2 mode to be resolved.</p>

<p>That is why I see this result as progress on a specific theoretical problem, not a complete account of cosmic origins. Keeping a term that looked dispensable restores a consistent candidate starting point. Better measurements of CMB polarization can now test a consequential part of the picture.</p>

<p class="writing-closing">The point of giving inflation a beginning is to make its proposed history more accountable to the sky.</p>

<aside class="writing-links" aria-label="Related links">
  <h2>Related links</h2>
  <ul>
    <li><a href="https://arxiv.org/abs/2609.24912" target="_blank" rel="noreferrer">New preprint: Gauss–Bonnet running and the de Sitter saddle of quadratic gravity inflation ↗</a></li>
    <li><a href="https://doi.org/10.1103/6gtx-j455" target="_blank" rel="noreferrer">Earlier paper: Ultraviolet Completion of the Big Bang in Quadratic Gravity ↗</a></li>
  </ul>
</aside>
</article>`,
  },
  {
    title: "Remembering Rafael Sorkin",
    slug: "remembering-rafael-sorkin-fqxi",
    path: "/2026/09/21/remembering-rafael-sorkin-fqxi/",
    type: "post" as const,
    date: "2026-09-21",
    html: `<article class="writing-post">
<p class="writing-dek">Originally published by <a href="https://qspace.fqxi.org/news/165330/remembering-rafael-sorkin" target="_blank" rel="noreferrer">FQXi on September 21, 2026</a>. Republished here by the author.</p>

<figure class="writing-lead-image">
  <img src="/images/news/remembering-rafael-sorkin-fqxi.png" alt="Rafael Sorkin writing on a blackboard and seated for a portrait" />
  <figcaption>Left: Rafael Sorkin at Perimeter Institute, 2019 (via PIRSA). Right: Rafael Sorkin in 2004, photo by Andrej Bauer, <a href="https://creativecommons.org/licenses/by-sa/2.5/si/" target="_blank" rel="noreferrer">CC BY-SA 2.5 SI</a>, via Wikimedia Commons. Image and credits from <a href="https://qspace.fqxi.org/news/165330/remembering-rafael-sorkin" target="_blank" rel="noreferrer">FQXi</a>.</figcaption>
</figure>

<p>If three decades of studying cosmology has taught me one thing, it may be that the cosmos has a funny, humbling way of breaking even your best models.</p>

<p>For me, one of those moments came almost two decades ago, when a short, funnily dressed gentleman showed up at the back of the Bob Room at Perimeter Institute. I was a young postdoc organizing the cosmology seminars. He was intensely engaged, asking deeply probing questions, and I was slightly embarrassed that I had no idea who he was.</p>

<p>Then the same thing happened again—in quantum gravity, quantum foundations, strings, and quantum information seminars. A few years later, when I became faculty, the same gentleman started showing up at nearly all of my group meetings, asking similarly deep questions. Eventually he formally co-supervised four of my PhD students, and unofficially influenced many more across my group, Perimeter, and Waterloo.</p>

<p>That gentleman was Rafael Sorkin. Last Saturday he asked his final set of probing questions, just before the pancreatic cancer he had been battling for the past eight months finally broke his body. But long before that, he had already broken my simple model of what a scientist is, replacing it with a much richer tapestry of human imagination and intellectual courage.</p>

<p>Rafael had an unusual talent for making familiar ideas look provisional. Spacetime might not be continuous. Quantum theory might not need to be formulated in terms of wavefunctions. Black hole entropy might be telling us as much about quantum entanglement as about thermodynamics—an idea now central to modern holography. The cosmological constant might not be constant at all. Assumptions most physicists regarded as settled were often, for Rafael, exactly the ones worth reopening.</p>

<p>He was one of the founders of <a href="https://qspace.fqxi.org/videos/563/causal-sets-the-quantum-theory-that-predicted-dark-energy" target="_blank" rel="noreferrer">causal set theory</a>, in which spacetime is fundamentally a discrete set of “atoms” related by causal order, with geometry emerging from that more primitive structure. He also made foundational contributions to black hole entropy, quantum measure theory, and sum-over-histories approaches to quantum mechanics.</p>

<p>For my first few years at Perimeter, my office was only a few doors from his. I remember Rafael walking past, then coming back seconds later because something had just occurred to him about an earlier conversation. We would sometimes talk for hours, often late into the night. That was before Ghazal and I had kids.</p>

<p>Rafael was decidedly not a morning person, so later many of our conversations migrated to the parking lot: I would be rushing out to pick up the kids from daycare or school just as he was coming in.</p>

<p>Some of the science that grew from those conversations illustrates how Rafael worked. With my student Siavash Aslanbeigi, Rafael and I studied the Sorkin–Johnston construction, which provides a covariant prescription for a preferred quantum vacuum directly from causal structure. Siavash and another of my students, Mehdi Saravani, then worked with Rafael on nonlocal wave operators inspired by causal sets.</p>

<p>That nonlocality led somewhere unexpected. Mehdi and Siavash realized that such a theory could contain off-shell excitations behaving as a stable, invisible component of the universe. Mehdi and I later explored its cosmology: dark matter arising not from a new fundamental particle, but potentially from the nonlocal structure of spacetime itself.</p>

<p>Two other students took different threads. Yasaman Kouchekzadeh Yazdi worked with Rafael on entanglement entropy in causal sets. Nosiphiwo Zwane studied the observational consequences of Rafael’s Everpresent Lambda proposal, confronting a fluctuating cosmological constant with data. What always struck me was how naturally Rafael moved among all these problems.</p>

<p>There was perhaps something musical in the way he thought, hearing connections between foundational questions and phenomenology that the rest of us tended to separate into different fields. Maybe that is not entirely accidental: his father, Leonard Sorkin, was a distinguished violinist and co-founder of the Fine Arts Quartet in Chicago, while his mother, Aviva, was a dancer.</p>

<p>Rafael himself loved music, and I sometimes felt that he approached physics similarly—as different themes interwoven into the same composition.</p>

<p>Everpresent Lambda is a beautiful example. Long before the 1998 discovery of cosmic acceleration, Rafael argued that causal set theory could naturally produce observable fluctuations in the cosmological constant, through the conjugacy between spacetime volume and Lambda and the Poisson fluctuations in the number of causal set atoms. It was not the standard model of dark energy we use today, but it showed his willingness to ask what universe a deep structural idea might actually produce.</p>

<p>The future of causal sets remains open, and that is part of what makes Rafael’s legacy scientifically alive. Work by Dionigi Benincasa and Fay Dowker showed that causal order can encode discrete analogues of curvature, leading to the Benincasa–Dowker action, a causal-set counterpart of the Einstein–Hilbert action. But the harder questions remain: What is the quantum dynamics of causal sets? Why does smooth four-dimensional spacetime emerge? Could microscopic discreteness leave observable traces?</p>

<p>Rafael’s work on entropy opens another route. Instead of beginning with a spatial slice, he developed a covariant formulation in which entropy can be associated with a spacetime region through its correlations and causal commutator. That idea became especially natural in causal set theory and formed the basis of some of Yasaman’s work with him.</p>

<p>Perhaps the strongest evidence that Rafael created a living research program is that younger researchers are now making these questions their own. Yasaman is one example close to me. Her PhD work with Rafael and me asked how entanglement entropy should be understood when spacetime itself is a causal set. She is now leading a research program at the Dublin Institute for Advanced Studies on Hawking radiation and black hole entropy in causal set theory.</p>

<p>More recently, her work with Joshua Jones on the spectral density of the causal propagator asks whether causal structure can encode geometry in a genuinely Lorentzian version of spectral geometry, pushing Rafael’s vision into new territory.</p>

<p>The last time I saw Rafael was a couple of months ago, when Ghazal and I visited him and his wife, Fatma, in Toronto during his cancer treatment. We walked around the University of Toronto campus and ended up hiking up a footpath called Philosopher’s Walk. We talked about all the usual things: quantum gravity, the no-boundary proposal, causal sets, and of course politics. We sat on a bench but soon had to head back because Rafael was getting tired.</p>

<p>I told him that I had started working on some novel ideas in radiotherapy, and that perhaps we should discuss his treatment plan. That discussion never happened. Maybe the cosmos was telling us that we may live as scientists, but we all die as philosophers.</p>

<p class="writing-closing"><a href="https://qspace.fqxi.org/news/165330/remembering-rafael-sorkin" target="_blank" rel="noreferrer">Read the original at FQXi ↗</a></p>
</article>`,
  },
  {
    title: "Do Physicists Have Faith?",
    slug: "do-physicists-have-faith",
    path: "/2026/08/01/do-physicists-have-faith/",
    type: "post" as const,
    date: "2026-08-01",
    html: `<article class="writing-post">
<p class="writing-dek">A survey found deep disagreement at the frontiers of physics. Brian Keating saw intellectual denominations. My co-author Phil Halper objected. Adam Frank defended the health of science. I found myself somewhere between them.</p>

<figure class="writing-lead-image">
  <img src="/images/writing/physicists-faith-evidence-prism.png" alt="Four people in a dark, book-lined study debate around a table as a beam of starlight passes through a glass prism, splitting into colored rays across papers and an open book." loading="eager" decoding="async" />
  <figcaption><strong>One beam, several perspectives.</strong> Evidence does not enter an empty room: it meets prior beliefs, theoretical commitments, and scientific communities. The challenge is to let those different paths reconverge when nature speaks clearly. Conceptual illustration, not a depiction of the people discussed in this essay.</figcaption>
</figure>

<p>When <a href="https://www.youtube.com/@DrBrianKeating" target="_blank" rel="noreferrer">Brian Keating</a> asked whether physicists have faith in their theories, I found myself torn.</p>

<p>Part of me resisted the word. Science is not supposed to rest on faith. It earns its authority by allowing observations to defeat even our most cherished ideas.</p>

<p>But another part of me recognized the uncomfortable truth behind Brian's question. Physicists are human. We choose problems before the evidence is decisive. We inherit assumptions from our teachers, become attached to elegant theories, and sometimes spend decades defending ideas that nature has not yet agreed to test.</p>

<p>This is not an abstract tension for me. The first half of my life was lived under an Islamic theocracy, where religion was invoked to govern almost every part of public and private life. The second half has been driven by science: I left Iran to pursue the deepest and darkest mysteries of the cosmos.</p>

<p>As <a href="https://www.youtube.com/@PhilHalper1" target="_blank" rel="noreferrer">Phil Halper</a> and I asked in Chapter 11 of <em>Battle of the Big Bang</em>: you can take the cosmologist out of religion, but can you take religion out of the cosmologist?</p>

<p>Our <a href="https://arxiv.org/abs/2605.11058" target="_blank" rel="noreferrer">Big Mysteries Survey</a>, written with Phil, Matteo Rini, and Michael Schirber, has brought me back to that question in a new way.</p>

<div class="writing-voices" role="group" aria-label="Three voices in the debate">
  <figure class="writing-voice-card">
    <a href="https://www.youtube.com/@DrBrianKeating" target="_blank" rel="noreferrer"><img src="/images/writing/brian-keating.jpg" alt="Brian Keating" loading="lazy" decoding="async" /></a>
    <figcaption><strong><a href="https://www.youtube.com/@DrBrianKeating" target="_blank" rel="noreferrer">Brian Keating ↗</a></strong><span>Astrophysicist and host. He asked whether the survey revealed "intellectual denominations."</span><small>Portrait: official YouTube channel</small></figcaption>
  </figure>
  <figure class="writing-voice-card">
    <a href="https://www.adamfrankscience.com/" target="_blank" rel="noreferrer"><img src="/images/writing/adam-frank.jpg" alt="Adam Frank" loading="lazy" decoding="async" /></a>
    <figcaption><strong><a href="https://www.adamfrankscience.com/" target="_blank" rel="noreferrer">Adam Frank ↗</a></strong><span>Astrophysicist and author. He defended the empirical health of most of physics.</span><small>Portrait: University of Rochester</small></figcaption>
  </figure>
  <figure class="writing-voice-card">
    <a href="https://www.youtube.com/@PhilHalper1" target="_blank" rel="noreferrer"><img src="/images/writing/phil-halper.png" alt="Phil Halper" loading="lazy" decoding="async" /></a>
    <figcaption><strong><a href="https://www.youtube.com/@PhilHalper1" target="_blank" rel="noreferrer">Phil Halper ↗</a></strong><span>Filmmaker and my co-author. He warned that correlations do not identify their cause.</span><small>Photo supplied for this essay</small></figcaption>
  </figure>
</div>

<h2>The survey that started the argument</h2>

<p>The survey asked physicists about ten unresolved questions in cosmology, black-hole physics, quantum mechanics, quantum gravity, and anthropic reasoning. It received 1,675 responses from readers of the American Physical Society's <em>Physics Magazine</em> and APS members.</p>

<p>This was an open online survey, not a random sample of every physicist. It should be read as a large snapshot of a broad and heterogeneous community, not as an electoral poll with a precise margin of error.</p>

<p>Even with that caveat, the disagreement was striking. Several positions often presented publicly as established consensus received only narrow majorities or pluralities. On questions such as inflation, the black-hole information problem, interpretations of quantum mechanics, and quantum gravity, physicists were far from united.</p>

<p>Only one answer across the survey passed the two-thirds mark. About 68 percent said that the Big Bang means the universe evolved from a hot, dense state, without telling us whether time had an absolute beginning.</p>

<figure class="writing-survey-figure">
  <img src="/images/writing/big-mysteries-hot-dense-state.png" alt="Big Mysteries Survey chart showing that 68 percent interpret the Big Bang as evolution from a hot dense state without implying an absolute beginning of time" loading="lazy" decoding="async" />
  <figcaption><strong>The survey's clearest agreement was also an agreement about uncertainty.</strong> More than two-thirds of respondents treated the Big Bang as a hot, dense phase, not as proof that time had an absolute beginning. Figure from Afshordi, Halper, Rini &amp; Schirber (2026).</figcaption>
</figure>

<p>That result struck me as almost poetic. The strongest consensus in the survey was not a grand claim about ultimate origins. It was a boundary around what the evidence allows us to say.</p>

<p>But there was another result. The answers were not statistically independent. Certain positions tended to travel together. Respondents who preferred one kind of explanation on one question were more likely to favor related explanations elsewhere.</p>

<p>Brian looked at those patterns and saw something worrying.</p>

<h2>Brian's challenge: intellectual denominations</h2>

<p>Brian argued that when evidence runs thin, theoretical commitments can begin to resemble faith. Ideas gather into worldviews. Mathematical beauty, authority, professional prestige, and community loyalty can carry more weight than observation.</p>

<p>He called these clusters "intellectual denominations."</p>

<p>The phrase is provocative, but the concern behind it is real. Some parts of fundamental physics have remained beyond decisive experimental reach for decades. In such fields, a research program can become self-reinforcing. Students are trained inside a framework. Successful practitioners hire the next generation. Technical sophistication accumulates, and the existence of an impressive cathedral of ideas can begin to look like evidence that the cathedral describes nature.</p>

<p>I have seen enough of theoretical physics to know that groupthink exists. There is no need to imagine a conspiracy. Ordinary human dynamics are enough.</p>

<p>Popularity, however, is not the same as scientific consensus. A popular theory may be popular because it is genuinely powerful, because it has solved hard problems, and because its alternatives are weaker. Or it may benefit from history, institutions, and intellectual fashion. Usually, the truth contains some mixture of these explanations.</p>

<p>Brian is right to ask whether we sometimes present speculative prestige as empirical success.</p>

<p>But a survey of correlations cannot answer that question by itself.</p>

<h2>Phil's objection: a pattern is not its cause</h2>

<p>My co-author Phil offered a <a href="https://www.youtube.com/watch?v=5zNae2o1b30" target="_blank" rel="noreferrer">forceful response to Brian's interpretation</a>. His central methodological objection is the strongest one: the survey shows that views cluster, but it does not tell us why.</p>

<p>Correlated answers could arise because the underlying theories are logically connected. They could reflect shared assumptions, common training, specialization, professional networks, or philosophical outlooks. They might also reflect institutional sociology, motivated reasoning, or group identity.</p>

<p>These explanations are not mutually exclusive.</p>

<p>A theoretically coherent program can also become socially self-reinforcing. A community can have good reasons for concentrating on one framework and still become less receptive to alternatives. Conversely, the existence of a visible research community does not prove that its members are irrational, tribal, or religious.</p>

<p>Statistical significance tells us that a pattern is unlikely to be a random fluctuation in this sample. It does not turn the pattern into a psychological diagnosis.</p>

<p>Phil is therefore right that our data do not establish a "faith problem" in physics. I would be uncomfortable using the survey to infer the motives of thousands of respondents whom we never asked why they chose their answers.</p>

<p>But I also do not want causal caution to become an excuse for ignoring the sociology of science. Physicists are not freed from ordinary human behavior by learning tensor calculus.</p>

<h2>Adam's defense: most of physics is working</h2>

<p>When I joined Brian and astrophysicist <a href="https://www.adamfrankscience.com/" target="_blank" rel="noreferrer">Adam Frank</a> for our <a href="https://www.youtube.com/watch?v=Xhubt2NmFHQ" target="_blank" rel="noreferrer">conversation about God, aliens, string theory, and the limits of science</a>, Adam pushed back from another direction.</p>

<p>He argued that the concerns Brian raised apply most strongly to a relatively small part of physics where decisive data are scarce. They should not become an indictment of physics as a whole.</p>

<p>Much of physics remains in close contact with experiment and observation. Quantum information, condensed matter, astrophysics, cosmology, complexity, and exoplanet science are producing remarkable discoveries. In these fields, Adam said, a theory can still "get its butt kicked by new data."</p>

<p>He also questioned whether the mysteries in our survey, many inherited from twentieth-century fundamental physics, will remain the central questions of the twenty-first. For Adam, life, agency, information, and complexity may point toward a very different scientific frontier.</p>

<p>That is a fair challenge. A survey reveals not only answers but also what its authors chose to ask. Phil, Matteo, Michael, and I selected questions that have preoccupied cosmology and fundamental physics for decades. Other physicists may reasonably believe that the most transformative questions now lie elsewhere.</p>

<p>Adam's warning matters: a problem in one corner of physics should not be inflated into a story that science has stalled or become a religion.</p>

<p>Yet his defense and Brian's criticism can both be true. Physics can be extraordinarily healthy overall while some of its most visible speculative programs struggle with empirical accountability.</p>

<div class="writing-video-grid" aria-label="Videos discussed in this essay">
  <a class="writing-video-card" href="https://www.youtube.com/watch?v=Xhubt2NmFHQ" target="_blank" rel="noreferrer">
    <span class="writing-video-media"><img src="/images/writing/brian-adam-niayesh-conversation.jpg" alt="Video thumbnail showing Niayesh Afshordi, Brian Keating, and Adam Frank beneath the words Do We Actually Believe" loading="lazy" decoding="async" /><span class="writing-video-play" aria-hidden="true">▶</span></span>
    <span class="writing-video-copy"><small>Brian Keating Podcast</small><strong>3 Physicists on God: Aliens, String Theory, and the Limits of Science ↗</strong><span>Brian Keating with Adam Frank and Niayesh Afshordi</span></span>
  </a>
  <a class="writing-video-card" href="https://www.youtube.com/watch?v=5zNae2o1b30" target="_blank" rel="noreferrer">
    <span class="writing-video-media"><img src="/images/writing/phil-halper-response.jpg" alt="Video thumbnail for Phil Halper's response to Brian Keating's interpretation of the survey" loading="lazy" decoding="async" /><span class="writing-video-play" aria-hidden="true">▶</span></span>
    <span class="writing-video-copy"><small>Skydivephil</small><strong>Is There a Faith Problem in Physics? A Response to Brian Keating ↗</strong><span>Phil Halper examines what the survey can and cannot establish</span></span>
  </a>
</div>

<h2>The chapter behind the debate</h2>

<figure class="writing-book-callout">
  <a href="https://press.uchicago.edu/ucp/books/book/chicago/B/bo244963115.html" target="_blank" rel="noreferrer"><img src="/media/2024/12/9780226830476.jpg" alt="Cover of Battle of the Big Bang by Niayesh Afshordi and Phil Halper" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Chapter 11: "Science of Religion, Religion of Science."</strong> Phil and I asked how scientific speculation becomes knowledge, and how it can instead harden into dogma.</figcaption>
</figure>

<p>Long before this exchange, Phil and I wrestled with the same tension in Chapter 11 of <em>Battle of the Big Bang</em>, "Science of Religion, Religion of Science."</p>

<p>Even then, Phil and I did not stand in exactly the same place. I worried that physicists who challenge fashionable assumptions can be pushed into the professional wilderness. Phil pointed out that the rebels he interviewed for the book were publishing papers and holding good academic jobs. He thought I was too pessimistic; I wondered whether he was seeing the survivors. That difference between us has not disappeared. His critique protects our survey from overinterpretation. My instinct still tells me that the human dynamics Brian worries about are real.</p>

<p>After presenting more than a dozen competing accounts of what may have happened at the Big Bang, we refused to declare a winner. At the frontier, certainty is seductive but often misplaced. We proposed amending the familiar slogan "follow the science" to something more honest:</p>

<blockquote><p>Follow the science and embrace uncertainty.</p></blockquote>

<p>That does not mean every claim is equally plausible. We can compare explanations. We can count assumptions. We can demand consistency with established knowledge and calculate consequences for observations. We can ask whether an idea explains a lot while assuming little.</p>

<p>But outside the domain where data compel convergence, judgment becomes unavoidable. Elegance, simplicity, explanatory power, and intuition help us decide which paths to explore. They do not by themselves establish which path nature has taken.</p>

<p>This is why Chapter 11 turns from the old battle between science and pseudoscience to a subtler category: proto-science.</p>

<h2>Proto-science needs room to breathe</h2>

<p>New theories do not arrive fully grown. They begin as conjectures supported by incomplete evidence. Richard Feynman described science as "imagination in a tight straitjacket" - the straitjacket being existing knowledge and data.</p>

<p>That image captures proto-science beautifully. Imagination is essential. Without it, there is no path beyond what we already know. But the constraints are equally essential. Without them, anything goes.</p>

<p>In our conversation, I compared a young theory to a child. At first it needs advocates willing to nurture it, work out its consequences, and help it survive early difficulties. But eventually it has to grow up. We cannot keep feeding and protecting it forever. It must make its own way in the world of evidence.</p>

<p>I now find it useful to distinguish three attitudes toward an unconfirmed idea.</p>

<p>An <strong>explorer</strong> treats a framework as a promising possibility. An explorer may devote years to it while remaining clear about what is known, what is assumed, and what could count against it.</p>

<p>A <strong>believer</strong> assigns substantial confidence despite incomplete evidence. That is not automatically irrational. Frontier science would be impossible if nobody committed time and energy to an idea before it was established. As we wrote in the book, until the data have spoken, it is better to be an explorer than a believer - but explorers still need conviction to continue the journey.</p>

<p>A <strong>dogmatist</strong> makes the framework increasingly immune to failure. Uncertainty is obscured. Criticism is treated as disloyalty. Each disappointing result is met by another adjustment that leaves confidence untouched.</p>

<p>The decisive boundary is not simply between evidence and belief. It is between transparent, provisional commitment and misrepresented certainty.</p>

<p>A speculative scientific program need not already be experimentally confirmed. It should, however, be constrained by what we know, developed toward empirical contact, and remain vulnerable to displacement.</p>

<p>The problem is not speculation. The problem is speculation presented as fact.</p>

<h2>Priors are unavoidable. Vulnerability is a choice.</h2>

<p>During the conversation, I described scientific beliefs in Bayesian terms. Before seeing new evidence, we have priors: judgments about which models are plausible. We then combine those priors with data to reach updated conclusions.</p>

<p>Brian pressed me on the terminology. Is a "prior" simply a more respectable word for faith?</p>

<p>The question stayed with me.</p>

<p>We cannot reason without starting assumptions. A scientist comparing theories must consider existing evidence, mathematical consistency, explanatory reach, and compatibility with other knowledge. But technical language can also conceal subjective commitments. Two physicists may look at the same ambiguous evidence and reach different conclusions because they began in very different places.</p>

<p>The answer is not to pretend that priors do not exist. It is to make them vulnerable.</p>

<p>When evidence becomes sufficiently strong, observers who began with different reasonable priors should converge. That is what happened with the hot, dense phase of the Big Bang. It has not happened for an absolute beginning of time, a particular theory of quantum gravity, or a single interpretation of quantum mechanics.</p>

<p>Where nature has not forced convergence, honest disagreement is not a failure of science. Misrepresenting that disagreement as certainty is.</p>

<h2>Where I land</h2>

<p>Brian, Adam, and Phil are guarding against three different mistakes.</p>

<p>Brian warns us not to confuse intellectual prestige with empirical evidence.</p>

<p>Phil warns us not to confuse correlation with causation, or disagreement with religious faith.</p>

<p>Adam warns us not to confuse the empirical difficulties of a speculative subfield with the health of physics as a whole.</p>

<p>I think we need all three warnings.</p>

<p>The survey does not prove that physicists belong to intellectual religions. But it does reveal a community more fragmented than the public language of consensus often suggests. It shows that our views have structure. It gives us a reason to ask where that structure comes from - through better surveys, interviews, comparisons across fields and generations, and, most importantly, questions about what evidence would change people's minds.</p>

<p>That is the research program I would now like to see. Do theoretically connected answers cluster more strongly than unrelated ones? How much do advisor lineages, career stages, or subfields matter? Are scientists equally demanding of evidence for theories they favor and theories they dislike? What happens to these clusters after a genuinely decisive observation?</p>

<p>These are better questions than asking whether string theorists, cosmologists, or anyone else are secretly religious. They turn a rhetorical accusation into an investigation of how knowledge is made.</p>

<h2>Let nature have the final word</h2>

<p>I began the Big Mysteries project wanting to measure what physicists think. I came away wondering how often we tell ourselves, our students, and the public what we actually know.</p>

<p>My personal history makes me wary of dogma, but it has also taught me that declaring oneself free of faith does not make one free of human instincts. Scientists form communities. We inherit assumptions. We admire beautiful ideas. We sometimes mistake familiarity for truth.</p>

<p>Science works not because scientists are uniquely rational, but because we have built a public method through which fallible people can correct one another. Claims can be criticized, calculations checked, observations repeated, and cherished ideas defeated.</p>

<p>At least, that is science at its best.</p>

<p>I still resist calling science a faith. Scientific commitment is conditional in a way religious faith need not be. But Brian's question has made me less interested in defending the purity of the word "science" and more interested in defending the habits that make science worthy of trust.</p>

<p>Humility is one of those habits. So is openness. So is saying "we do not know" when the evidence runs out.</p>

<p>The strongest agreement in our survey was that the Big Bang does not tell us whether time had an absolute beginning. Perhaps that is an appropriate lesson for the rest of physics as well.</p>

<p>The frontier is not where certainty lives. It is where we learn to explore without pretending we have already arrived.</p>

<p class="writing-closing">And when nature finally speaks clearly, we must be willing to let it have the last word.</p>

<aside class="writing-links" aria-label="Related reading and viewing">
  <h2>Continue the conversation</h2>
  <ul>
    <li><a href="https://www.youtube.com/watch?v=Xhubt2NmFHQ" target="_blank" rel="noreferrer">Watch: Brian Keating with Adam Frank and Niayesh Afshordi - 3 Physicists on God: Aliens, String Theory, and the Limits of Science ↗</a></li>
    <li><a href="https://www.youtube.com/watch?v=5zNae2o1b30" target="_blank" rel="noreferrer">Watch: Phil Halper's response to Brian's interpretation of the survey ↗</a></li>
    <li><a href="https://www.youtube.com/@DrBrianKeating" target="_blank" rel="noreferrer">Brian Keating's YouTube channel ↗</a></li>
    <li><a href="https://www.adamfrankscience.com/" target="_blank" rel="noreferrer">Adam Frank's official website ↗</a></li>
    <li><a href="https://www.youtube.com/@PhilHalper1" target="_blank" rel="noreferrer">Phil Halper's YouTube channel ↗</a></li>
    <li><a href="https://arxiv.org/abs/2605.11058" target="_blank" rel="noreferrer">Read: Big Mysteries Survey - Physicists' Views on Cosmology, Black Holes, Quantum Mechanics, and Quantum Gravity ↗</a></li>
    <li><a href="https://nafshordi.github.io/aps-dashboard/" target="_blank" rel="noreferrer">Explore: Interactive Big Mysteries Survey dashboard ↗</a></li>
    <li><a href="https://press.uchicago.edu/ucp/books/book/chicago/B/bo244963115.html" target="_blank" rel="noreferrer">Book: Battle of the Big Bang - The New Tales of Our Cosmic Origins ↗</a></li>
  </ul>
</aside>
</article>`,
  },
  {
    title: "Do Quantum Black Holes Have Just Enough Hair?",
    slug: "do-quantum-black-holes-have-just-enough-hair",
    path: "/2026/07/21/do-quantum-black-holes-have-just-enough-hair/",
    type: "post" as const,
    date: "2026-07-21",
    html: `<article class="writing-post">
<p class="writing-dek">Black holes are supposed to be simple. Quantum gravity begs to differ!</p>

<figure class="writing-lead-image">
  <img src="/images/writing/quantum-black-hole-entropy-echoes.png" alt="Conceptual illustration of a slightly deformed black hole with faint gravitational-wave echoes" loading="eager" decoding="async" />
  <figcaption><strong>Just enough structure to leave a trace?</strong> A conceptual illustration of a nearly classical black hole whose horizon-scale physics could alter its exterior geometry or produce faint gravitational-wave echoes. The image is illustrative, not observational data.</figcaption>
</figure>

<p>One of the most famous claims about black holes is that they have no hair.</p>
<p>This does not mean that black holes are featureless in every possible sense. It means something more precise and more astonishing: in classical general relativity, an isolated, settled black hole is described by only a few numbers. Its mass tells us how heavy it is. Its spin tells us how fast it rotates. Its electric charge is usually irrelevant for astrophysical black holes. Once those numbers are fixed, everything else is supposed to follow.</p>
<p>In the simplest version of this story, two black holes with the same mass and spin are not merely similar. They are the same object, at least from the outside. The messy history that formed them -- collapsing stars, accretion disks, mergers, magnetic fields, turbulence, and all the violent astrophysics of their birth -- is hidden behind the horizon.</p>
<p>That is why the no-hair theorem is so powerful. It turns black holes into clean laboratories. It is also why any controlled way of violating it is interesting.</p>
<p>If real black holes differ from the Kerr solution of general relativity, the difference cannot be arbitrary. A useful theory has to say not only that there may be deviations, but how large they should be and where observations should look. A deviation that is too small is invisible. A deviation that is too large is already ruled out or physically implausible. The most valuable clue is one that lands in the uncomfortable middle: small enough to have survived, large enough to be testable.</p>
<p>Our recently published paper, <a href="https://doi.org/10.1088/1361-6382/ae7793" target="_blank" rel="noreferrer">Self-regularized entropy: What does black hole entropy predict for tests of Kerr no-hair theorem?</a>, written with Shokoufe Faraji, asks whether black-hole entropy can provide such a clue.</p>

<figure class="writing-collaborator">
  <img src="/images/shokoufe-faraji.png" alt="Shokoufe Faraji" loading="lazy" decoding="async" />
  <figcaption><strong><a href="https://perimeterinstitute.ca/people/shokoufe-faraji" target="_blank" rel="noreferrer">Shokoufe Faraji ↗</a></strong><span>Postdoctoral researcher at Perimeter Institute and the University of Waterloo, working on strong gravity, quantum gravity, and accretion around black holes. Shokoufe is the lead author of the new study.</span></figcaption>
</figure>

<h2 id="from-entropy-to-echoes-and-back">From entropy to echoes, and back</h2>
<p>For our group, this question is part of a longer attempt to connect the quantum physics of horizons to observations.</p>
<p>More than a decade ago, in <a href="https://arxiv.org/abs/1212.4176" target="_blank" rel="noreferrer">Empty Black Holes, Firewalls, and the Origin of Bekenstein-Hawking Entropy</a>, Mehdi Saravani, Robert Mann, and I explored a model in which spacetime ends at a microscopic distance from the classical horizon. A surface fluid at this boundary reproduced the Bekenstein-Hawking area law using local thermodynamics. The details of that proposal were deliberately speculative, but the guiding question has endured: could the same microscopic structure that accounts for black-hole entropy also change what an observer sees from the outside?</p>
<p>Gravitational-wave astronomy turned that conceptual question into an experimental one. If the region near the horizon is not perfectly absorbing, radiation left after a merger can become trapped between the angular-momentum barrier and the compact object's surface, leaking out in a sequence of delayed echoes. In 2016, Jahed Abedi, Hannah Dykaar, and I reported <a href="https://arxiv.org/abs/1612.00266" target="_blank" rel="noreferrer">tentative evidence for such echoes</a> in the first LIGO black-hole merger data. The significance was modest, the templates were simplified, and the claim generated a healthy controversy. As I wrote in <a href="https://nafshordi.com/2018/04/02/echoes-strike-back/" target="_blank" rel="noreferrer">Echoes Strike Back!</a>, only more data and better predictions could settle whether the apparent signals were new physics, noise, or a systematic effect. That remains the right standard: echoes have not been established observationally.</p>
<p>The controversy sharpened the theory. With Qingwen Wang, I developed <a href="https://arxiv.org/abs/1803.02845" target="_blank" rel="noreferrer">an observer's manual for black-hole echoes</a>, showing how their shape, decay, and stability depend on the near-horizon boundary. With Naritaka Oshita and Qingwen, we later derived a frequency-dependent <a href="https://arxiv.org/abs/1905.00464" target="_blank" rel="noreferrer">Boltzmann reflectivity</a> from detailed balance and the fluctuation-dissipation theorem, replacing a perfectly reflecting wall with a thermodynamically motivated response. More recently, Conner Dailey, Erik Schnetter, and I formulated a <a href="https://arxiv.org/abs/2409.17970" target="_blank" rel="noreferrer">complete initial-boundary-value framework</a> for evolving such boundaries in numerical relativity, a step toward waveforms that can be compared consistently with merger data.</p>
<p>Entropy and echoes met directly in our 2023 paper <a href="https://arxiv.org/abs/2302.08964" target="_blank" rel="noreferrer">From Entropy to Echoes</a>, where Naritaka and I related the counting of black-hole modes to an echo timescale. The new work with Shokoufe follows the arrow in the other direction. Rather than starting with a hypothetical surface and asking what echoes it would produce, we start with the entropy and ask what departure from the classical geometry it may require. The possible observable is then not only a delayed echo, but a broader violation of the Kerr no-hair relations.</p>
<p>The paper is technical, but the motivation is simple. Black holes carry entropy. In the standard Bekenstein-Hawking formula, that entropy is proportional to the area of the horizon. This is one of the deepest results in gravitational physics. It suggests that the microscopic information associated with a black hole is not stored in its volume, as one might naively expect, but scales like the surface that bounds it.</p>
<p>That idea has shaped quantum gravity for half a century. It is also a source of trouble.</p>
<p>If one tries to count ordinary quantum-field modes near a classical black-hole horizon, the number of available states grows too fast. In the old "brick wall" calculation, one has to place an artificial cutoff just outside the horizon to prevent the entropy from diverging. The cutoff works as a regulator, but it is put in by hand. It says, in effect: do not trust the calculation closer than this distance.</p>
<p>That may be a practical fix, but it is not a physical explanation.</p>
<p>The question we asked is whether a small deformation of the black-hole exterior could regulate the calculation by itself.</p>
<p>In the paper, the exterior geometry is modeled using a static deformation of the Schwarzschild solution called the q-metric, also known as the Zipoy-Voorhees metric. This is not presented as the final theory of quantum black holes. It is a controlled phenomenological model: a way to ask what happens when the near-horizon region is slightly distorted by a quadrupolar parameter.</p>
<p>The result is striking. Within the perturbative regime studied, the deformation changes the near-horizon density of states in such a way that the usual brick-wall ultraviolet divergence is self-regularized. The entropy calculation no longer needs an arbitrary proper-distance cutoff. The geometry itself supplies the regularization.</p>
<p>That is the first lesson:</p>
<blockquote>
<p>A black hole whose near-horizon geometry is slightly deformed may avoid the entropy divergence that appears in the classical Schwarzschild calculation.</p>
</blockquote>
<p>The second lesson is what makes the result observationally interesting.</p>
<p>If we require the regulated entropy to match the usual Bekenstein-Hawking entropy of a Schwarzschild black hole of the same mass, the calculation points to a characteristic deformation scale. In the model, the natural size is roughly <em>|q|</em> ≈ 0.2, and it remains of that order from stellar-mass to supermassive black holes.</p>
<p>This number should not be oversold. It is not a detection. It is not a claim that nature has already chosen this value. It comes from a simplified exterior model and a particular entropy-matching argument.</p>
<p>But it is not arbitrary either. It is a physical target emerging from the demand that the entropy behave properly.</p>
<p>The next step is to translate that target into something observers could actually test. Real astrophysical black holes rotate, so the paper uses a stationary extension to map the deformation scale into possible violations of the Kerr multipole relations. In the Kerr solution, all the higher multipole moments are fixed by the mass and spin. If those relations fail, the black hole has "hair" in the precise observational sense: extra structure not captured by the classical Kerr description.</p>
<p>The mapped effects can land at the percent-to-tens-of-percent level. That is exactly the range that makes the question worth asking now. It is not obviously hopeless, and it is not already settled.</p>
<p>This is where several future observational programs enter the story.</p>
<p>The next-generation Event Horizon Telescope, or ngEHT, aims to sharpen horizon-scale images of supermassive black holes. LISA, the planned space-based gravitational-wave observatory, should be especially sensitive to extreme mass-ratio inspirals, where a small compact object traces the spacetime around a massive black hole over many orbits. Third-generation ground-based gravitational-wave detectors will measure black-hole mergers with far greater precision than today's instruments.</p>
<p>These experiments are very different. One images hot plasma near horizons. One listens to long, delicate gravitational-wave tracks in space. One measures violent mergers from the ground. But they share a common goal: they can test whether astrophysical black holes are exactly Kerr.</p>
<p>That is why black-hole entropy matters beyond thermodynamics. It may help tell us what kind of imperfection to search for.</p>
<p>There is a familiar pattern in fundamental physics. A beautiful theory makes an elegant prediction. Experiments confirm it again and again. Then progress depends on asking where the elegance might fail without abandoning the discipline that made the theory powerful in the first place.</p>
<p>The no-hair theorem is beautiful. Kerr black holes are beautiful. The Bekenstein-Hawking entropy is beautiful. But when these ideas are placed together with quantum fields near a horizon, the calculation asks for something more than beauty. It asks for a regulator. Perhaps that regulator is not a wall inserted by hand, but a hint that the horizon is not quite the featureless surface of the classical story.</p>
<p>If so, black holes may not need much hair.</p>
<p>They may need just enough for their entropy to make sense.</p>
<p>And just enough, if we are fortunate, for the next generation of observations to see.</p>
<aside class="writing-links" aria-label="Related links">
  <h2>Related links</h2>
    <ul>
      <li><a href="https://doi.org/10.1088/1361-6382/ae7793" target="_blank" rel="noreferrer">Published paper: Self-regularized entropy and tests of Kerr no-hair ↗</a></li>
      <li><a href="/2018/04/02/echoes-strike-back/">Earlier writing: Echoes Strike Back!</a></li>
      <li><a href="https://arxiv.org/abs/2302.08964" target="_blank" rel="noreferrer">Paper: From Entropy to Echoes ↗</a></li>
      <li><a href="https://arxiv.org/abs/2409.17970" target="_blank" rel="noreferrer">Paper: Modelling black-hole echoes in numerical relativity ↗</a></li>
      <li><a href="/research#quantum-black-holes">Research area: Quantum black holes &amp; horizon physics</a></li>
      <li><a href="/research#gravitational-waves">Research area: Gravitational-wave astronomy &amp; black-hole spectroscopy</a></li>
  </ul>
</aside>
</article>`,
  },
  {
    title: "Cleaning the CMB Backlight",
    slug: "cleaning-the-cmb-backlight",
    path: "/2026/07/14/cleaning-the-cmb-backlight/",
    type: "post" as const,
    date: "2026-07-14",
    html: `<article class="writing-post">
<p class="writing-dek">The hidden gas between galaxies is hard to see. It is even harder to clean.</p>

<p>Most of the ordinary matter in the universe is not in stars, planets, or the cold gas that lights up galaxies. Cosmology tells us how much ordinary matter, or baryonic matter, should have been made in the early universe. But when we count what is easily visible today, a large fraction is hard to find.</p>

<p>This is not because the matter is exotic. It is probably mostly ordinary gas. The difficulty is that much of it is spread thinly through and around galaxies, groups, clusters, and the cosmic web. It can be hot enough to matter dynamically, but too diffuse to shine brightly. So one of the persistent questions in observational cosmology is deceptively simple:</p>

<blockquote>Where is the hot gas?</blockquote>

<p>One of the best ways to look for it is not to look for the gas shining by itself, but to look for how it changes the oldest light in the universe.</p>

<p>The cosmic microwave background, or CMB, reaches us from the early universe after travelling for almost 14 billion years. Along the way, some of its photons pass through hot ionized gas. When they scatter off energetic electrons, their spectrum is shifted in a characteristic way. This is the thermal Sunyaev-Zel'dovich effect, usually abbreviated as tSZ. In simple terms, the CMB becomes a backlight, and hot electrons leave a shadow-like spectral fingerprint on it.</p>

<p>For massive galaxy clusters, this method is now a standard tool. Clusters contain dense reservoirs of hot plasma, and their tSZ signal can be strong. The harder, and in many ways more interesting, regime is lower-mass galaxies and groups. That is where the gas is fainter, more extended, more affected by feedback, and more easily confused with everything else in the microwave sky.</p>

<p>Our new paper, <a href="https://arxiv.org/abs/2606.28099" target="_blank" rel="noreferrer"><em>Thermal Sunyaev-Zel'dovich cross-correlations with unWISE galaxies: disentangling radio contamination, dust properties, and electron pressure</em> ↗</a>, is about this hard regime. The work was led by Guandi Zhao, with Alex Krolewski and me. Guandi carried out the demanding multi-frequency analysis that made it possible to distinguish the overlapping signals. Alex's expertise with the unWISE galaxy samples and their connection to dark matter haloes was essential for turning the cleaned maps into a physical measurement of gas around galaxies.</p>

<p>The method is to cross-correlate maps of the microwave sky with maps of galaxies. A single low-mass halo is too faint to see cleanly in tSZ. But if we know where many galaxies are, we can ask whether the CMB has a statistically consistent tSZ imprint at those positions. The galaxy catalogue we use is based on unWISE, which gives wide-area infrared-selected galaxy samples. The microwave maps come from Planck and the Atacama Cosmology Telescope, ACT. Planck gives broad frequency coverage. ACT gives high angular resolution. Together they are a powerful pair.</p>

<p>But the main lesson of the paper is that the hard part is not only measuring a weak signal. The hard part is knowing what else is being measured at the same time.</p>

<p>At the relevant frequencies, the microwave sky contains more than tSZ. Dusty star-forming galaxies contribute to the cosmic infrared background. Radio emission from galaxies can also correlate with the same structures we are using as tracers. These foregrounds are not just random noise. They can be spatially correlated with the galaxies whose hot gas we are trying to measure. If we ignore them, we do not simply get a noisier answer. We can get the wrong answer.</p>

<p>In fact, without explicitly modelling radio contamination, the recovered galaxy-tSZ cross-correlation can look suppressed, or even become apparently negative on small angular scales. A negative pressure signal is not the physical interpretation one wants for hot gas around galaxies. It is a warning sign that the cleaning procedure is absorbing, mixing, or misassigning components.</p>

<p>The central result of the paper is that the data prefer a three-component model: tSZ, radio emission, and a cosmic-infrared-background amplitude term. Using the nine Planck frequency bands, this radio-inclusive model is strongly preferred over a model that omits radio contamination. Once that lesson from Planck is carried into the higher-resolution ACT plus Planck maps, the apparent negative small-scale galaxy-tSZ signal disappears. The cleaned spectra remain positive to small angular scales and can be interpreted with a conventional halo model and an electron-pressure profile.</p>

<figure class="writing-money-plot">
  <img src="/images/writing/act-planck-unwise-component-separation-low-z.png" alt="Four-panel comparison of low-redshift unWISE cross-correlations with ACT and Planck component-separated maps" loading="lazy" decoding="async" />
  <figcaption><strong>The foreground model changes the physical answer.</strong> The key comparison is in the upper-left panel. The orange curve, which models tSZ, radio emission, and infrared-background amplitude together, remains positive on small angular scales. The purple and blue curves, which do not adequately account for the radio contribution, turn negative beyond roughly multipole 2,000. The other panels track the radio and infrared components that have to be separated from the hot-gas signal. Figure from Zhao, Krolewski &amp; Afshordi (2026).</figcaption>
</figure>

<p>So the story is not simply "we found hot gas." It is more precise, and more useful:</p>

<blockquote>To infer the hot gas around low-redshift galaxies from CMB cross-correlations, radio contamination is not a minor nuisance. It is part of the measurement.</blockquote>

<p>That may sound technical, but it is actually a general lesson about cosmology. The universe does not hand us labelled maps. We observe a sky in which many physical processes overlap: primordial fluctuations, dust, radio sources, gravitational lensing, hot gas, instrumental noise, and survey selection effects. A measurement is only as meaningful as the model that separates these ingredients.</p>

<p>This problem has been in the background of my work for a long time. The <a href="/welcome/research/missing-baryons-of-the-universe/">missing-baryons page</a> on this site says the basic thing plainly: warm and hot gas between galaxies contains much of the thermal energy and baryonic content of the universe, and one way to understand it is through its impact on the CMB via the Sunyaev-Zel'dovich effect.</p>

<h2>An unfinished beginning</h2>

<p>In 2018, Natacha Altamirano led an analysis with Chiamaka Okoli and me using Planck maps and a catalogue of locally brightest galaxies. Our unfinished manuscript had the title <em>Mystery of Missing Energy in Circumgalactic Media: Dust Contamination or Cooling Flows?</em> We were trying to understand a puzzling result: around lower-mass galaxies, the inferred tSZ signal became negative. Natacha pursued the signal through different masks, frequency maps, galaxy colours, pressure templates, and dust-cleaning tests. The negative feature was remarkably difficult to remove.</p>

<p>We never finished that paper. Chiamaka became ill, and Natacha eventually left Waterloo and moved on to other work. Scientific projects are usually described through the papers that reach publication, but that record is incomplete. Some ideas survive in drafts, calculations, and questions that remain open after the collaboration that first asked them can no longer continue.</p>

<p>Chiamaka was part of the beginning of this story. Her curiosity about the hidden structure of dark matter haloes naturally extended to the ordinary matter surrounding galaxies: matter that should be there, but whose observational signature was faint and ambiguous. I wish she could have seen where that question eventually led. Remembering her in this paper is not simply ceremonial. Her name belongs to the history of the problem.</p>

<p>The old draft did not contain the answer found in the new paper. It concentrated largely on dust, the distinction between red and blue galaxies, and the possibility that the negative signal reflected unusual gas physics or cooling. But it established the puzzle with unusual persistence: why did an apparently unphysical negative tSZ signal remain after so many checks?</p>

<p>Years later, Guandi returned to this class of measurement with different galaxy samples, newer Planck and ACT data, and a much more direct treatment of the microwave frequency information. His analysis showed that dust was only part of the foreground problem. Radio emission correlated with the galaxies had to be modelled explicitly. Alex helped connect that component-separated measurement to the unWISE galaxy population and to a conventional halo and electron-pressure model. Once the radio component was included, the negative signal disappeared.</p>

<p>This is why the credit in the new paper matters. Natacha and Chiamaka helped formulate the original puzzle. Guandi and Alex supplied the new data, analysis, and physical framework that resolved it. The new result is not simply the completion of the 2018 draft; it is a stronger and more modern answer to the question that draft left behind.</p>

<div class="writing-portraits" role="group" aria-label="Researchers behind the new result and its early history">
  <figure>
    <img src="/images/online/guandi-zhao.png" alt="Guandi Zhao" loading="lazy" decoding="async" />
    <figcaption><strong>Guandi Zhao</strong><span>Led the new multi-frequency analysis.</span></figcaption>
  </figure>
  <figure>
    <img src="/images/online/alex-krolewski.jpg" alt="Alex Krolewski" loading="lazy" decoding="async" />
    <figcaption><strong>Alex Krolewski</strong><span>Connected the unWISE samples to the halo interpretation.</span></figcaption>
  </figure>
  <figure>
    <img src="/media/2018/07/img_3950-e1531213584786.jpg" alt="Natacha Altamirano" loading="lazy" decoding="async" />
    <figcaption><strong>Natacha Altamirano</strong><span>Led the original investigation of the negative signal.</span></figcaption>
  </figure>
  <figure>
    <img src="/media/2015/07/26d8193-e1440385821548.jpg" alt="Chiamaka Okoli" loading="lazy" decoding="async" />
    <figcaption><strong>Chiamaka Okoli</strong><span>Early collaborator, remembered.</span></figcaption>
  </figure>
</div>

<h2>Learning to hear the signal</h2>

<p>There is a temptation, especially in public descriptions of cosmology, to present observations as if they are photographs of invisible things. But much of modern cosmology is closer to listening through a wall in a crowded room. The universe is speaking, but many voices arrive at once. The job is not only to hear a whisper. It is to know which other voices are harmonizing with it, which are mimicking it, and which are cancelling it in the analysis.</p>

<p>The hot gas around galaxies is faint. The radio emission is not the thing we are after, but it is not optional. The dust is not the target either, but it shapes the answer. The CMB is the backlight, but the shadow only becomes meaningful after we understand what else is projected onto the screen.</p>

<p>That is why I find this paper satisfying. It does not claim a dramatic overturning of cosmology. It does something quieter and, in the long run, more important: it clarifies the conditions under which a difficult measurement can be trusted.</p>

<p>If the result holds up across related catalogues, maps, and cleaning methods, it will help make CMB-galaxy cross-correlations a sharper tool for studying baryonic feedback, circumgalactic gas, and the missing-baryon problem. It also gives a warning for future high-resolution microwave surveys: more sensitivity is not enough. Better component separation, better foreground modelling, and better physical cross-checks will matter just as much.</p>

<p class="writing-closing">The missing baryons are not simply hiding in the dark. They are hiding behind other light.</p>

<p>And sometimes the first step to seeing them is admitting that the foreground is part of the story.</p>

<aside class="writing-links" aria-label="Related links">
  <h2>Related links</h2>
  <ul>
    <li><a href="https://arxiv.org/abs/2606.28099" target="_blank" rel="noreferrer">New paper: Thermal Sunyaev-Zel'dovich cross-correlations with unWISE galaxies ↗</a></li>
    <li><a href="/welcome/research/missing-baryons-of-the-universe/">Background: Missing Baryons of the Universe</a></li>
    <li><a href="/2019/06/18/farewell-to-dr-chiamaka-okoli/">Remembering Chiamaka: Farewell to Dr Chiamaka Okoli</a></li>
  </ul>
</aside>
</article>`,
  },
];

export const writingPosts = allWritingPosts
  .filter(post => isWritingVisible(post.path))
  .map(post => ({ ...post, html: removeUnreleasedLinks(post.html) }));
