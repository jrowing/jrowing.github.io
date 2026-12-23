---
layout: post
title: "5 developments in physics this year, and how to add them to your teaching"
description: "Nuclear clocks, neutrinos, toothless gears, wavy sodium and one xenon atom, and where I'd put them in a normal scheme of work."
tags: [physics, teaching, a-level, igcse]
date: 2026-12-23
math: true
---

I wrote [one of these last year]({{ '/writing/five-big-physics-stories-this-year.html' | relative_url }}) too. This time I've only picked things that fit into a lesson you'd be teaching anyway, because It's hard to find a spare hour for the frontiers of physics.

## Nuclear clocks

Two groups, one led from Vienna and the other from Beijing, have built the [first working nuclear clocks](https://physicsworld.com/a/builders-of-the-first-nuclear-clocks-share-the-physics-world-2026-breakthrough-of-the-year/). An atomic clock is tuned to electrons changing energy level, and these are tuned to the nucleus of thorium-229. You can't normally do that with a laser because nuclear energy levels are much too far apart, but thorium-229 happens to have one low enough to reach with ultraviolet at [148.4 nm](https://arxiv.org/abs/2606.04997).

I'd use it as a photon energy question once they've done energy levels:

$$E = \frac{hc}{\lambda} = \frac{(6.63 \times 10^{-34})(3.00 \times 10^{8})}{148.4 \times 10^{-9}} = 1.34 \times 10^{-18}\ \mathrm{J} \approx 8.4\ \mathrm{eV}$$

Ask them what emitted it before you tell them. They'll say an electron, and they've got every reason to, since 8.4 eV looks just like the hydrogen numbers they've been staring at all week. Once they know it's from a nucleus you can ask if it's a gamma ray. It's a great chance to talk about the arbitrary nature of the e-m spectrum labels.

## The Nobel Prize

This year's went to [Francis Halzen](https://www.nobelprize.org/prizes/physics/2026/popular-information/) for IceCube, which is a cubic kilometre of Antarctic ice with 5,160 light sensors frozen into it. When a neutrino hits a nucleus in the ice it can knock out a charged particle that's travelling faster than light does in ice, and the sensors pick up the blue glow that comes off it (Cherenkov radiation, same as the glow in a reactor pool).

I'd save this one for refractive index. For ice $$n$$ is about 1.31, so

$$v = \frac{c}{n} = \frac{3.00 \times 10^{8}}{1.31} \approx 2.3 \times 10^{8}\ \mathrm{m\,s^{-1}}$$

and a fast enough electron will happily beat that. Somebody will object that nothing can go faster than light, and sorting out what that rule really says is a better use of ten minutes than another ray diagram.

With younger classes I'd skip all of that and do standard form. About 65 billion solar neutrinos go through your little fingernail every second, so how many is that in a lesson?

## Gears with no teeth

A group at New York University put two cylinders side by side in a mix of water and glycerol, [drove one of them with a motor](https://physicsworld.com/a/fluid-gears-make-their-debut/) and left the other free to turn. The cylinders never touch, but the moving liquid gets the second one going anyway. When they're very close together it spins the opposite way to the first, as a gear would. Move them further apart, speed up the driven one, and it spins the same way instead, because the liquid is now going round the outside of it like a belt on a pulley.

I like this one because you can ask it before you've taught anything. Draw two circles, put an arrow on one, tell them the gap is full of something gloopy and have them vote on which way the other one turns. Whichever way they vote they'll be right some of the time, so they have to explain what the liquid is doing to the surface of the cylinder, and that gets you drag, viscosity and turning effects without having to announce any of them.

You could try building it with two bottles in a washing-up bowl. I haven't had a chance yet, so I wouldn't promise it to a class until you've had a go yourself but there are videos with the [university's write-up](https://www.eurekalert.org/news-releases/1112476) if it all goes wrong.

## Sodium being a wave

Another one from Vienna. They got clusters of [over 7,000 sodium atoms](https://arxiv.org/abs/2507.21211) to interfere with themselves. The clusters are about 170,000 u and move at [roughly 160 m/s](https://physicsworld.com/a/schrodinger-cat-state-sets-new-size-record/), so this goes straight into the de Broglie lesson:

$$\lambda = \frac{h}{mv} = \frac{6.63 \times 10^{-34}}{(1.7 \times 10^{5} \times 1.66 \times 10^{-27})(160)} \approx 1.5 \times 10^{-14}\ \mathrm{m}$$

Each cluster is [about 8 nm wide](https://www.scientificamerican.com/article/quantum-physicists-just-supersized-schroedingers-cat/), which makes the wavelength around half a million times smaller than the object. I personally think this beats the usual question about the wavelength of a cricket ball, where they get a silly number, write "too small to observe" and move on without wondering where the cut-off is. As far as anyone knows there might not be one.

## Maybe dark matter

LUX-ZEPLIN is a big tank of liquid xenon nearly a mile underground in South Dakota. In September the team [announced](https://www.science.org/content/article/world-s-biggest-dark-matter-detector-spots-single-weird-particle) that in June 2023 one xenon nucleus had recoiled with [248 keV](https://arxiv.org/abs/2609.01592) and they couldn't explain it. They've been very clear that they're not claiming it's dark matter.

For mechanics, get them to find the speed of the nucleus:

$$v = \sqrt{\frac{2E}{m}} = \sqrt{\frac{2(248 \times 10^{3})(1.60 \times 10^{-19})}{131 \times 1.66 \times 10^{-27}}} \approx 6 \times 10^{5}\ \mathrm{m\,s^{-1}}$$

Dark matter should be going at something like $$3 \times 10^{5}\ \mathrm{m\,s^{-1}}$$. In an elastic collision the most you can give a stationary target is twice your own speed, and only if you're a lot heavier than it is and hit it dead on. So it's just about possible, and they can work that out with nothing beyond momentum and kinetic energy.

The other thing I'd do is coins. Everyone tosses one ten times, and in a class of 30 it's about 80% likely that somebody gets eight heads or more. The LZ event has the same problem. Taken alone it's a 3.4 sigma result, but they'd tried 616 different models on the data, and allowing for that brings it down to 2.6, which is roughly a 1 in 200 fluke. If they enjoy that, there's plenty more on the [spurious correlations page]({{ '/writing/spurious-correlations.html' | relative_url }}).

I'd start with the coins, mostly because you've already got some. If you try any of these, or you've decided what to call an ultraviolet photon from a nucleus, let me know in the comments.
