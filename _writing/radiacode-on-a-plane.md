---
layout: post
title: "I took a radiation detector on a plane"
description: "A RadiaCode-103, a flight from Mahé to Mauritius, and an accidental repeat of a Nobel Prize-winning balloon trip. The radiation drops as you leave the granite, then climbs with you."
tags: [physics, radioactivity, cosmic rays, data, physics-equipment, seychelles]
date: 2026-12-30
math: true
---

<style>
.post-content table{display:block;position:relative;overflow-x:auto;border-collapse:collapse;margin:1.25rem 0}
.post-content thead{display:none}
.post-content td{padding:.35rem 1.5rem .35rem 0;text-align:left;border-bottom:1px solid var(--border)}
</style>

Some people take a neck pillow on a flight, I had a gamma-ray spectrometer running on the flight from Mahé to Mauritius, because it fits in a pocket and I have a poweful curiosity.

Sitting on Mahé, which is a large lump of granite with an airport stuck to the side, it ticked along at two and a half to three counts a second. We took off, and the count fell off a cliff. Then, as we climbed, it started creeping back up again.

The first bit is the ground going away. The second bit is the cosmic rays from space.

<figure>
  <img src="{{ '/images/writing/radiacode-flight/track.png' | relative_url }}" alt="Count rate against time for the flight. It drops sharply just after lift-off at about 09:21, then rises during the climb. A map shows the departure track from Mahé, coloured by count rate.">
  <figcaption>RadiaCode-103 &middot; Mahé to Mauritius &middot; 9 December 2026 &middot; the large hole in the middle is the part you'd actually want</figcaption>
</figure>

## The gadget

The [RadiaCode-103](https://www.radiacode.com/products/radiacode-103) is a little plastic detector 123 mm long that weighs 65 g, and it is absurdly good. I've [gone on about its sibling, the 102](/writing/radiacode-102-review.html), before.

It isn't a Geiger counter. A Geiger counter uses sparks in a little semi-evacuated tube. Inside *this* thing is a one-centimetre cube of caesium iodide doped with thallium. A gamma ray hits the crystal, the crystal makes a tiny flash of light, and a silicon photomultiplier measures how bright the flash was. A brighter flash means more energy, so you get a count *and* a spectrum, and with a spectrum you can start working out what the stuff that's irradiating you actually is.

The [numbers](https://radiacode.com/docs/en/devices/introduction/technical-specification), for those who like that sort of thing:

| | |
|---|---|
| Crystal | CsI(Tl), about 1 cm³ |
| Energy range | 0.02 to 3 MeV |
| Resolution at 662 keV | 8.4% |
| Sensitivity (Cs-137) | 30 counts per second at 1 µSv/h |
| Battery | up to 200 hours |

Proper gamma spectroscopy used to mean a llot of lead and a technician who didn't want you touching anything. This one talks to your phone, and it'll log a GPS track while it's at it, which is how I come to have a map of the radiation on the way out of Mahé.

## Goodbye, granite

Granite is mildly radioactive. It has uranium, thorium and potassium-40 in it, it has had them for hundreds of millions of years, and the inner Seychelles are made of it. Live here and you're being very gently irradiated by the scenery. Same with Devon as it goes.

Just after lift-off the count went from 2.48 to 0.66 per second between one reading and the next, two seconds apart. We didn't leave that fast. The detector averages its readings, and I think it noticed something had changed, binned the old average and started again. The drop is real, but the cliff edge is partly software.

Still, about three quarters of the count vanished once there was a bit of air and then a lot of sea underneath us. Seawater, though also full of radioisotopes, is a very poor substitute for granite.

## Hello, universe

The count bottomed out at 0.42 per second about a minute and a half after take-off. Then it turned round. By the last good point, four and a bit minutes after take-off, it was back up to 0.98, more than double.

There's no rock up there. What there is, however, is less air. Cosmic rays hit the top of the atmosphere and make showers of particles, and the air above you soaks most of them up. Every metre you climb is a metre less shielding. I've just posted about [counting the same showers from the ground in Exeter](/writing/cosmic-rays-over-exeter.html), where a change in the weather is enough to shift the numbers. Going up in a plane is the brute force version.

<figure>
  <img src="{{ '/images/writing/radiacode-flight/elevation-vs-count-rate.png' | relative_url }}" alt="Estimated elevation against count rate. The count falls to a minimum at an estimated 0.8 km and then increases with height up to about 2.6 km.">
  <figcaption>Height is estimated, not measured &middot; assumes a steady 2,000 ft per minute &middot; pale bars are 1,500 to 2,500</figcaption>
</figure>

A confession about that graph: the track file doesn't record altitude. I've taken data from a flight recorder, and worked it out from the time. So the shape is right, because we were definitely going up, but it's just approximate.

With that said, the turning point comes out at around 0.8 km.

## Somebody got a Nobel Prize for this

In 1911 and 1912 [Victor Hess](https://en.wikipedia.org/wiki/Victor_Francis_Hess) went up in a balloon with some electroscopes. Everyone knew there was radiation about, and the sensible assumption was that it came from the ground, so it ought to fade as you went up. It did, for about the first kilometre. Then it started rising, and by 5 km it was roughly double what it was at sea level.

He decided it was coming from space, and he was right, and in 1936 they gave him a share of the Nobel Prize in Physics.


## The bits that are a bit rubbish

**The best part is missing.** There isn't a single point between 09:25 and 11:45, so the whole cruise is gone. By the time the track wakes up for Mauritius, it reckons it knows where it is to within 149 km. Mauritius is about 65 km long.

**There isn't much to count.** At half a count a second, ten seconds gets you five counts, and the uncertainty on five counts is

$$\sqrt{5} \approx 2.2$$

which is nearly half of it. The detector smooths this out by averaging, so the line looks a lot calmer than the universe is.

**It's a gamma detector.** It's calibrated with caesium-137, and what's flying about at altitude is a zoo of muons, electrons, neutrons and so on. It'll show you the trend nicely, but it isn't measuring your real in-flight dose, so I've stuck to counts.

## In a lesson

Put the count rate graph up with the labels off and tell them it's a journey. Ask what happened at 09:21. Somebody will say the detector broke, which is a perfectly good hypothesis, and then you ask why it starts going up again.

After that you've got background radiation, where it comes from, shielding, counting statistics and Hess, all off one graph. Then ask how they'd fix the experiment. If nobody says "write down the altitude", stare at them until they do.

I'll be doing that on the next one.
