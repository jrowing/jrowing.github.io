---
layout: post
title: "Cannons"
description: "How fast does a cannonball leave an old French cannon? Quite a lot faster than I thought, and you can work it out with A-level physics."
tags: [physics, mechanics, modelling, history of physics, a-level]
date: 2026-12-29
math: true
---

<style>
.post-content table{display:block;position:relative;overflow-x:auto;border-collapse:collapse;margin:1.25rem 0}
.post-content th,.post-content td{padding:.35rem 1.1rem .35rem 0;text-align:left;border-bottom:1px solid var(--border);white-space:nowrap}
.post-content .katex-display{position:relative;overflow-x:auto;overflow-y:hidden;padding:.2rem 0}
</style>

I have been on holiday this week in Mauritius. Whilst doing holiday things we visited the old coastal fort at Pointe du Diable, just up the coast from Vieux Grand Port. The French put a battery there in the 18th century to stop the British getting into the bay and some of the cannons remain. As any physics teacher will do, I started composing problems for my students using the angle of the cannons and the size of the cannon ball etc. It was on calculating I got a shock back to the harsh reality of this sunny, sleepy viewpoint. The cannons are terrifying. 

In August 1810 a Captain Willoughby landed, took the place and [put its guns out of action](https://sites.rootsweb.com/~pbtyc/Naval_History/Vol_V/P_277.html), all eight 24-pounders and a pair of 13-inch mortars, then blew up the magazine for good measure. The British went on to lose the Battle of Grand Port a week or so later. I can't prove that the guns sitting there now are the same eight, because people do move cannons about, but a French 24-pounder would seem to be a decent bet. The French pound was a bit heavier than the British one, so a "24-pound" ball is about 11.7 kg.

<figure>
  <img src="{{ '/images/writing/mauritius-cannon.jpg' | relative_url }}" alt="A green-painted iron cannon on a concrete mount behind a low stone wall, pointing up and out to sea at Pointe du Diable, Mauritius">
  <figcaption>One of the guns at Pointe du Diable, aimed at nothing in particular.</figcaption>
</figure>



## Working out Muzzle velocity

Benjamin Robins did this in 1742. He treated the burning powder as a lump of very high pressure gas that expands at constant temperature and shoves the ball along the barrel, which is a $$p\,\mathrm{d}V$$ integral and not much else. Set the work done by the gas equal to the kinetic energy and you get

$$v = \sqrt{\frac{2 P_0 V_c \ln(L/c)}{m + m_c/3}}$$

The $$m_c/3$$ is there because the gas has to push itself down the barrel as well as the ball. I haven't been at the thing with a tape measure, so these are sensible guesses:

| Quantity | Value |
|---|---|
| Mass of ball, $$m$$ | 11.7 kg |
| Mass of powder, $$m_c$$ (a third of the ball) | 3.9 kg |
| Starting pressure, $$P_0$$ | $$1.5 \times 10^{8}$$ Pa |
| Volume of the charge, $$V_c$$ | $$4.2 \times 10^{-3}$$ m³ |
| Length of the bore, $$L$$ | 2.7 m |
| Length of the charge, $$c$$ | 0.23 m |

$$v = \sqrt{\frac{2(1.5 \times 10^{8})(4.2 \times 10^{-3})\ln(2.7/0.23)}{11.7 + 1.3}} \approx 490\ \mathrm{m\,s^{-1}}$$

That assumes a perfect seal, and there wasn't one. The ball had to be small enough to roll down a barrel full of soot, so a fair bit of the gas just went round the side of it. If you lose a quarter of the energy that way you come down to about 420 m/s, which is why I'd say 400 to 450 and not get too attached to any particular number.

What I like about this is that Robins came up with a way to check. He invented the [ballistic pendulum](https://en.wikipedia.org/wiki/Ballistic_pendulum), fired musket balls into it and got the speed from how far it swung, and his theory [agreed with the experiment to within about 5%](https://arxiv.org/pdf/1804.00716). It's the same ballistic pendulum that turns up in momentum questions now, usually with the guns politely removed.

## How much is that, really?

Take 450 m/s, since it makes no odds:

$$E_k = \tfrac{1}{2}(11.7)(450)^2 \approx 1.2\ \mathrm{MJ}$$

which is a 1.5 tonne car doing about 90 mph, all in something the size of a small melon.

That's terrifying, despite how dreadfully inefficient black powder is. Black powder holds about 3 MJ per kilogram, so there was nearly 12 MJ in the charge and only about 10% of it ended up in the ball. The rest made heat, smoke and a very loud noise.

Getting to 450 m/s in under 2.5 m of barrel means an average acceleration of about 4,000*g*, and the whole business takes roughly a hundredth of a second. Then there's the other end of the gun. The ball has a momentum of about 5,300 kg m/s and the gas coming out after it adds perhaps another 2,000, so if the gun and its carriage are 3.5 tonnes between them they set off backwards at

$$v = \frac{7300}{3500} \approx 2\ \mathrm{m\,s^{-1}}$$

That's a brisk walk, but it's a brisk walk by three and a half tonnes of iron and wood. All in all, with the smoke, and the fire and the noise, I'd want to be standing somewhere else.

I couldn't help but wonder... 

## How far would it go?

The cannon in the photo is propped up at about 25°, so start with the version everybody learns, where there's no air:

$$R = \frac{v^2 \sin 2\theta}{g} = \frac{(450)^2 \sin 50^\circ}{9.81} \approx 15.8\ \mathrm{km}$$

Unlike the simple A-level classroom, in stuff like this we have to look at the drag on the ball as it flies. The drag force is

$$F = \tfrac{1}{2}\rho C_D A v^2$$

where $$\rho$$ is the density of the air (1.18 kg/m³ on a warm day by the sea), $$A$$ is the cross-section of the ball, which is 0.0172 m² for one 148 mm across, and $$C_D$$ is the drag coefficient. As it leaves the barrel $$C_D$$ is about 0.98, so

$$F = \tfrac{1}{2}(1.18)(0.98)(0.0172)(450)^2 \approx 2000\ \mathrm{N}$$

The ball weighs 115 N. "Air resistance is negligible" is clearly not the thing.

### The drag coefficient

At school $$C_D$$ is a constant, about 0.47 for a sphere. That's no good here because it depends on how close you are to the speed of sound. The best measurements for something this big and this fast [come from 18th and 19th century cannon firings](https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/sphere-drag-at-mach-numbers-from-03-to-20-at-reynolds-numbers-approaching-107/1BFFCABA95ED266E9EAE2E3A47983AE4), which is handy. A.R. Collins has [fitted a curve to them](https://arc.id.au/CannonballDrag.html), and for a ball this size it gives:

| Mach number | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 | 1.2 | 1.5 |
|---|---|---|---|---|---|---|---|
| $$C_D$$ | 0.10 | 0.15 | 0.29 | 0.57 | 0.82 | 0.94 | 1.00 |

So the ball gets about ten times more slippery as it slows down, on top of the $$v^2$$.

### Setting it up

Drag always points backwards along the direction of travel. Split it into components, with $$v = \sqrt{v_x^2 + v_y^2}$$, and Newton's second law gives

$$a_x = -\frac{\rho C_D A}{2m}\,v\,v_x$$

$$a_y = -g - \frac{\rho C_D A}{2m}\,v\,v_y$$

The $$v$$ in both of them is the whole speed, so the horizontal and vertical motions are no longer independent, and that's the end of *suvat*. You can't do it properly with a neat formula, so you do it in small steps: work out the force, change the velocity a bit, move the ball a bit, go round again.

Here's the first step at 25°. The ball sets off with $$v_x = 450\cos 25^\circ = 408$$ m/s and $$v_y = 450\sin 25^\circ = 190$$ m/s, and the drag on its own gives a deceleration of

$$\frac{F}{m} = \frac{2010}{11.7} \approx 172\ \mathrm{m\,s^{-2}}$$

which is 17.5*g*. In components:

$$a_x = -172\cos 25^\circ = -156\ \mathrm{m\,s^{-2}}$$

$$a_y = -9.81 - 172\sin 25^\circ = -82.6\ \mathrm{m\,s^{-2}}$$

Let that run for a tenth of a second and do it again with the new speed:

| Time / s | $$v$$ / m/s | $$C_D$$ | $$a_x$$ / m/s² | $$a_y$$ / m/s² | new $$v_x$$ / m/s | new $$v_y$$ / m/s |
|---|---|---|---|---|---|---|
| 0.0 | 450 | 0.98 | -156 | -82.6 | 392 | 182 |
| 0.1 | 432 | 0.97 | -143 | -76.0 | 378 | 174 |
| 0.2 | 416 | 0.95 | -130 | -69.6 | 365 | 167 |

It's lost about 50 m/s in 0.3 s. You could carry on by hand, but there are a couple of hundred rows to go, so here it is in Python with a smaller step:

```python
from math import sin, cos, radians, hypot, exp, pi

m, d, v0, angle = 11.7, 0.148, 450, 25      # kg, m, m/s, degrees
A = pi * d**2 / 4

# drag coefficient against Mach number for this ball
mach = [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.5]
cd   = [0.10, 0.12, 0.15, 0.21, 0.29, 0.41, 0.57, 0.72, 0.82, 0.89, 0.94, 1.00]

def drag_coefficient(v):
    M = v / 340
    if M <= mach[0]:  return cd[0]
    if M >= mach[-1]: return cd[-1]
    i = max(j for j in range(len(mach)) if mach[j] <= M)
    return cd[i] + (cd[i+1] - cd[i]) * (M - mach[i]) / (mach[i+1] - mach[i])

x, y, t, dt = 0, 0, 0, 0.01
vx, vy = v0 * cos(radians(angle)), v0 * sin(radians(angle))

while y >= 0:
    v = hypot(vx, vy)
    rho = 1.18 * exp(-y / 9650)             # the air thins out a bit as you go up
    k = rho * drag_coefficient(v) * A / (2 * m)
    ax, ay = -k * v * vx, -9.81 - k * v * vy
    vx, vy = vx + ax * dt, vy + ay * dt
    x, y, t = x + vx * dt, y + vy * dt, t + dt

print(f"{x:.0f} m in {t:.1f} s, landing at {hypot(vx, vy):.0f} m/s")
```

That prints `3899 m in 21.8 s, landing at 160 m/s`. Change the angle and you get:

| Angle | Range with no air | Range with air | Time in flight | Landing speed |
|---|---|---|---|---|
| 1° | 720 m | 530 m | 1.5 s | 300 m/s |
| 5° | 3.6 km | 1.6 km | 6 s | 200 m/s |
| 10° | 7.1 km | 2.4 km | 11 s | 180 m/s |
| 25° | 15.8 km | 3.9 km | 22 s | 160 m/s |
| 45° | 20.6 km | 4.5 km | 34 s | 170 m/s |

Or do it here. Switch the drag off to go back to the A-level classroom.

<div id="cannon-model"><noscript>The live model needs JavaScript. The table above has the main results.</noscript></div>
<script defer src="{{ '/assets/js/cannon-range.js' | relative_url }}"></script>

At 25° the air has reduced the range by about 75%. Going from 25° to 45° hardly gains you anything either, and the best angle comes out at about 43° rather than the 45° we all teach. The ball drops below the speed of sound after only about 350 m, which might be why, up to this set of calculations, I had a mental image of cannonballs as relatively slow, lobbed things.

### Is it right?

There are [recorded ranges for a 24-pounder](https://www.arc.id.au/CannonBallistics.html) to check it against. That was a British gun with a slightly smaller ball, and with its full charge the shot should leave at about 514 m/s, so I put those numbers in instead:

| Angle | Recorded | Calculated |
|---|---|---|
| 1° | 660 m | 710 m |
| 3° | 1130 m | 1340 m |
| 5° | 1650 m | 1790 m |
| 8° | 2280 m | 2320 m |
| 10° | 2620 m | 2620 m |

It's too far by up to 18% at the low angles and spot on by 10°. I'd trust the 45° row a lot less. A 24-pounder at 45° was recorded as [throwing its shot 4,300 yards](https://epe.lac-bac.gc.ca/100/205/301/ic/cdc/fort_henry/BackWay/weaponsArtillery.html), or 3.9 km, and with the faster British numbers I get 4.8 km. On a high shot the ball spends most of its time well below the speed of sound, where $$C_D$$ is small and depends a lot on how smooth the ball is.

Nobody would really have fired it at 25° though. These guns were [rarely raised more than three or four degrees](https://epe.lac-bac.gc.ca/100/205/301/ic/cdc/fort_henry/BackWay/weaponsShotGuns.html) on land, because you had to be able to see what you were aiming at. The jaunty angle is down to the lack of proper gun carriage etc.

All in all the exercise has reminded me of a thing that should have been obvious, these quaint cannons on a sleepy viewpoint are still weapons of war. They were cutting edge at the time and it would have been an qwful thing to fire them, let alone face them.

## In a lesson

I'd put a picture of the cannon up and get everyone to write down a speed before anybody does any physics. Then there's a whole mechanics revision lesson in it: kinetic energy, *suvat* for the acceleration, momentum for the recoil, efficiency for the powder. The range one is a good excuse for a spreadsheet, because they can put the drag in themselves and watch 16 km turn into 4. The Robins equation is a good one for anybody doing further maths who's feeling smug.
