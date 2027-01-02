---
layout: post
title: "Weighing the atmosphere with my lungs"
description: "My dive computer logs how fast I get through a cylinder of air. Plot that against depth, follow the line up out of the water, and it tells you the pressure of the atmosphere."
tags: [physics, pressure, gases, diving, data, interesting-graphs, seychelles, a-level]
date: 2027-01-02
math: true
---

<style>
.br-fig{--br-a:var(--sea,#176a73);--br-b:#b5532a;margin:2rem 0;font-family:var(--font-sans)}
[data-theme=dark] .br-fig{--br-b:#e08a5c}
.post-content .br-fig h3{font-size:16px;margin:0 0 .25rem}
.br-fig svg{display:block;width:100%;font:13px var(--font-sans)}
.br-fig svg text{fill:var(--text-secondary)}
.br-ax line{stroke:var(--border-strong);stroke-opacity:.6}
.br-air{fill:var(--bg-subtle)}
.br-surf{stroke:var(--text-secondary)}
.br-pale{fill:var(--br-a);fill-opacity:.2}
.br-dot{fill:var(--br-a);fill-opacity:.7}
.br-big{fill:var(--br-a);stroke:var(--bg);stroke-width:2}
.br-err{stroke:var(--br-a);stroke-width:2}
.br-fit{stroke:var(--br-b);stroke-width:2}
.br-dash{stroke-dasharray:5 5}
.br-zero{fill:var(--br-b);stroke:var(--bg);stroke-width:2}
.br-depth,.br-meas,.br-pred,.br-const{fill:none;stroke-width:2;stroke-linejoin:round}
.br-depth{stroke:var(--text-secondary)}
.br-meas{stroke:var(--br-a);stroke-width:6;stroke-opacity:.4}
.br-pred{stroke:var(--br-b)}
.br-const{stroke:var(--text-secondary);stroke-dasharray:5 5}
.br-hair{stroke:var(--text-secondary);opacity:0}
.br-plot{position:relative;touch-action:pan-y}
.br-tip{position:absolute;left:0;top:0;pointer-events:none;background:var(--text-primary);color:var(--bg);font-size:13px;line-height:1.4;padding:6px 10px;border-radius:5px;opacity:0;white-space:nowrap;z-index:2}
.br-btns{display:flex;flex-wrap:wrap;gap:8px;margin:.75rem 0}
.br-btns button{font:inherit;font-size:14px;min-height:44px;padding:0 14px;border:1px solid var(--border-strong);border-radius:6px;background:none;color:var(--text-primary);cursor:pointer}
.br-btns button[aria-pressed=true]{background:var(--text-primary);color:var(--bg)}
.br-btns button:focus-visible{outline:2px solid var(--br-a);outline-offset:2px}
.post-content .br-read{margin:0 0 .5rem;color:var(--text-primary);font-size:15px;line-height:1.5}
.br-key{display:flex;flex-wrap:wrap;gap:4px 18px;margin:.5rem 0 .75rem;font-size:13px;color:var(--text-secondary)}
.br-key span::before{content:"";display:inline-block;width:20px;margin-right:6px;vertical-align:middle;border-top:2px solid var(--br-b)}
.br-key .k-m::before{border-top:6px solid var(--br-a);opacity:.4}
.br-key .k-c::before{border-top:2px dashed var(--text-secondary)}
.post-content table{display:block;position:relative;overflow-x:auto;border-collapse:collapse;margin:1.25rem 0}
.post-content th,.post-content td{padding:.35rem 1.5rem .35rem 0;text-align:left;border-bottom:1px solid var(--border)}
</style>

Since getting my new dive computer in September I have been logging the pressure in my cylinder every ten seconds, on each of the dives. That's quite a few dives now, around Praslin and then in Mauritius, and taking the cleanest 34, a bit under 11,000 readings of me breathing.

The obvious thing to do with it is find out how greedy I am with air. The less obvious thing is to measure the pressure of the atmosphere.

## A breath is not a fixed amount of air

A regulator gives you air at the same pressure as the water around you. It has to, or you couldn't expand your chest. So a lungful at 10 m is the same *volume* as a lungful at the surface, at about twice the pressure, and it takes about twice as much air out of the cylinder.

Say I breathe a volume $$Q$$ every minute, from a cylinder of volume $$V$$. At depth $$d$$ the pressure is $$P_0 + \rho g d$$, where $$P_0$$ is the atmosphere. Boyle's law says the pressure in the cylinder falls each minute by

$$\frac{\Delta p}{\Delta t} = \frac{Q}{V}\left(P_0 + \rho g d\right)$$

which is a straight line against depth. The gradient depends on my lungs and my cylinder. So does the intercept on the *y*-axis. But look at where it crosses the *x*-axis:

$$d = -\frac{P_0}{\rho g}$$

My lungs have cancelled. So has the cylinder. All that's left is the atmosphere and the sea. Put in 101 kPa, 1025 kg/m³ and [9.78 N/kg, because we're near the equator](/writing/the-tyranny-of-981.html), and it should cross at −10.1 m.

## So does it?

<figure class="br-fig" id="br-line">
  <h3>How fast I use air, against depth</h3>
  <div class="br-btns" role="group" aria-label="Which dives to show">
    <button type="button" data-k="all" aria-pressed="true">All 34 dives</button>
    <button type="button" data-k="one" aria-pressed="false">Pick one at random</button>
  </div>
  <p class="br-read" aria-live="polite"></p>
  <div class="br-plot"><svg role="img" aria-label="Scatter plot of air use against depth. It rises in a straight line from about 1.5 bar per minute at 5 metres to 3.6 at 26 metres. Extended backwards, the line reaches zero at about minus 10.5 metres."></svg><div class="br-tip"></div></div>
  <figcaption>Each pale dot is two minutes of breathing, 864 of them. Big dots are averages. In the 34-dive version each dive has been scaled to my average breathing rate, so a lazy dive and a busy one can share a graph. Six dots are off the top.</figcaption>
</figure>

It crosses at −10.5 m. Going by the scatter from dive to dive, the 95% range is −9.0 to −12.3 m.

Turn that back into a pressure and the atmosphere comes out at **105 kPa, give or take about 17**. The real answer is 101. I'm absurdly pleased with this, though there's a confession further down.

It's the same trick as finding absolute zero. You heat some gas between 0 and 100 °C, draw the line, and follow it back to somewhere you could never take the apparatus. Guillaume Amontons did a version of that around 1702 and [got about −240 °C](https://en.wikipedia.org/wiki/Guillaume_Amontons). Here the impossible place is ten metres *above* the sea, where the line says a breath would cost nothing. That isn't a real height. It's just the depth scale's way of saying "no pressure at all", and it means the whole atmosphere, all of it, presses on you as hard as ten metres of seawater.

Now try the other button a few times. One dive on its own is hopeless. The answers go from −4 to −31 m, because I don't breathe steadily and most dives don't cover enough depth to pin the line down. It only works because there are 34 of them.

## Predicting a dive

You can also run it the other way. Take the real value of 10.1 m, feed in where I was at every moment of a dive, and see if it gives the right cylinder pressure. This is the Cathedral in Mauritius, which goes to 28.5 m and then comes up in stages.

<figure class="br-fig" id="br-one">
  <h3>The Cathedral, 21 December 2026</h3>
  <div class="br-key"><span class="k-m">Measured</span><span class="k-b">Boyle's law</span><span class="k-c">Same rate all the way</span></div>
  <div class="br-plot"><svg role="img" aria-label="Two graphs against time. Depth falls quickly to 28 metres then rises in stages. Cylinder pressure falls from 187 to 55 bar, quickly at first and then more slowly. The Boyle's law curve follows it closely and a straight line does not."></svg><div class="br-tip"></div></div>
  <figcaption>Both lines are fitted to the same readings with the same number of free choices: a starting pressure and one breathing rate.</figcaption>
</figure>

The curve follows the bend, and it's typically within about 1.3 bar. A steady leak would be a straight line, and it's typically out by 4.6 bar. Over all 34 dives Boyle beats the straight line 33 times. The one he loses is Three Caves, and it's close.


## The bits that are a bit rubbish

**I got a bit lucky.** There are two things wrong with the graph, and they pull in opposite directions.

The first is that air at 200 bar isn't an ideal gas. The molecules are squashed close enough together to get in each other's way, so the pressure falls a bit faster than it should when the cylinder is full, which is when I'm deep. The second is that the cylinder cools down. It can sit in the sun on the boat and then it goes in the sea, and if it cools by 3 °C at 200 bar the pressure drops by about 2 bar with nobody breathing anything. You can see the measured line starting off too steep in the Cathedral graph.

I can correct the first one with the measured properties of air, and mostly dodge the second by leaving out the first five minutes of each dive:

| What I did | Line crosses at | 95% range |
|---|---|---|
| Nothing (the graph above) | −10.5 m | −9.0 to −12.3 |
| Real gas | −12.3 m | −10.5 to −14.1 |
| Left out the first five minutes | −8.3 m | −7.1 to −9.5 |
| Both | −9.9 m | −8.2 to −11.5 |

Fix only one and you get a worse answer than if you'd fixed nothing. Fix both and you're back where you started, for better reasons. The bottom row is the one I'd defend.

**The wild points matter too.** I fitted the line in a way that doesn't panic about the odd one. Ordinary least squares on the same graph gives −12.5 m.

**I'm not a pump.** The whole thing assumes $$Q$$ doesn't change with depth. If I work harder when I'm deep, the line gets steeper and crosses too close to zero.

**Not all of it goes in my lungs.** Some goes into my jacket to keep me neutrally buoyant , and the computer can't tell.

**The computer already knows.** It measures pressure and turns it into a depth using a density somebody chose. If that's for fresh water instead of salt, my answer moves by about 3%. It does take the surface as zero though, so it isn't giving away $$P_0$$.

## In a lesson

Show them the graph without the line and ask how much air I'd use at 40 m. Then ask where I'd use none. Somebody will say "at the surface", and then you've got a lesson.

1. Show that an atmosphere of 101 kPa is worth about 10.1 m of seawater.
2. The gradient is 0.097 bar per minute for each metre. Taking an 11.1 litre cylinder, work out how many litres I breathe a minute.
3. I swap to a cylinder twice the size. What happens to the gradient, and what happens to where the line crosses?
4. Where would it cross in Lake Titicaca, which is fresh water with about 64 kPa of air on top?
5. My cylinder cools in the first few minutes. Does that make the early points too high or too low?

The two-minute averages are [here as a CSV](/assets/dive-breathing/two-minute-averages.csv) if you'd like them to draw the line themselves.

The uncertainty would come down with more dives, so I'd better get on with that.

<script src="/assets/js/dive-breathing.js" defer></script>
