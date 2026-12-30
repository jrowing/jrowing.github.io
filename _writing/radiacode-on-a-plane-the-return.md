---
layout: post
title: "I took a radiation detector on a plane again"
description: "Mauritius to Mahé with the altitude written down this time, then a hop home to Praslin. Cosmic rays at 11.4 km, the Earth's magnetic field showing up in a pocket gadget, and an island you can spot with a gamma detector."
tags: [physics, radioactivity, cosmic rays, data, physics-equipment, seychelles]
date: 2026-12-30
math: true
---

<style>
.post-content table{display:block;position:relative;overflow-x:auto;border-collapse:collapse;margin:1.25rem 0}
.post-content th,.post-content td{padding:.35rem 1.5rem .35rem 0;text-align:left;border-bottom:1px solid var(--border)}
</style>

[Last time](/writing/radiacode-on-a-plane.html) I took a RadiaCode-103 from Mahé to Mauritius and came back with a graph that had a guessed altitude on it and a large hole where the cruise should have been. I said I'd do it properly on the next one.

This is the next one. There are two flights: Mauritius back to Mahé, and then the little hop over to Praslin. 

## Going up

Thanks to a bit of work with [phyphox](https://phyphox.org/), I now have a proper GPS track with the altitude in it. It's a free app from RWTH Aachen University that lets you get at the sensors in your phone, and its GPS experiment wrote down where we were and how high, once a second, for the whole climb. After that it's just a matter of matching up the times with the RadiaCode's log. The RadiaCode's own track has a height in it this time too, and the two agree to within about 6 m, which at 11 km I'm quite happy with.

<figure>
  <img src="{{ '/images/writing/radiacode-return/count-rate-vs-height.png' | relative_url }}" alt="Count rate against height leaving Mauritius. It falls from about 0.7 counts per second near the ground to 0.48 at about 1.5 km, then rises ever more steeply to about 12 at 11.4 km. An inset enlarges the first 3 km.">
  <figcaption>RadiaCode-103 &middot; leaving Mauritius &middot; 30 December 2026 &middot; height from phyphox &middot; ten readings where the log hiccuped have been taken out</figcaption>
</figure>

It's the same shape as before. The count drops as the ground goes away, bottoms out at 0.48 per second, and then the cosmic rays take over. By the top of the climb it was above 12, so about 25 times the minimum.

The minimum comes out at about 1.5 km, when last time I said 0.8. I don't believe either of them very much. The detector averages its readings, and from how much they jitter I reckon it's running something like a minute behind. A plane goes up a long way in a minute, so the real turning point is lower than the graph says, probably by several hundred metres.

You can see the same thing at the other end. That vertical streak at 11.4 km is partly the plane levelling off and the detector catching up.

## Going along

After that we flew more or less due north, at the same height, for an hour and a half. The same height means the same amount of air overhead, so you might expect the count to sit still but amazingly, it doesn't.

<figure>
  <img src="{{ '/images/writing/radiacode-return/count-rate-vs-latitude.png' | relative_url }}" alt="Count rate against latitude in level flight at 11.4 km. Ten-minute averages fall from about 12.4 counts per second at 17 degrees south to about 11.0 at 7.5 degrees south.">
  <figcaption>88 minutes of level flight &middot; the pale dots are the detector's own running average, so neighbouring ones aren't independent</figcaption>
</figure>

It fell by about 13% between 17.6°S and 6.9°S. The gradient is −0.15 ± 0.015 counts per second for each degree, so it's about ten times bigger than its own uncertainty.

What's changing is the magnetic field. Most cosmic rays are protons and other nuclei, which are charged, so on the way in they bend. This is just the A-level one:

$$r = \frac{p}{BQ}$$

Put in a proton with a momentum of 10 GeV/*c* and a field of 30 µT, which is about right for the surface near the equator, and you get a radius of about 1,100 km. That's a lot smaller than the Earth. Near the magnetic equator the field lies across the path of anything coming straight down, and the slower particles get turned round and sent away. Near the poles they can follow the field lines in.

So every place has a cutoff, and a particle arriving from straight above needs at least that much momentum per unit charge to get in. If you pretend the Earth is a bar magnet, it's

$$R_c \approx 14\cos^4\lambda \ \mathrm{GV}$$

where $$\lambda$$ is the magnetic latitude. (Older books have [14.9 at the front](https://arxiv.org/pdf/1205.5007). The field has got weaker since.) Along our route that goes from about 10 GV up to about 13, which means fewer particles get in, fewer showers, and fewer counts.

## Somebody had already done this one too

They always have. In 1927 [Jacob Clay](https://en.wikipedia.org/wiki/Jacob_Clay) took a detector on the boat between Java and the Netherlands and found that the cosmic rays were [weakest near the magnetic equator](https://www.nature.com/articles/132781a0.pdf). Arthur Compton then organised [measurements all over the world](https://www.nature.com/articles/131713a0.pdf), which agreed.

It mattered because people were still arguing about what cosmic rays were. If they were gamma rays, the magnetic field shouldn't make any difference to them. It did, so a good part of them had to be charged particles.

## Home

Mahé to Praslin takes about twelve minutes and never gets above 900 m. There's not enough height for the cosmic rays to do much, so this one is all about what's underneath.

<figure>
  <img src="{{ '/images/writing/radiacode-return/mahe-to-praslin.png' | relative_url }}" alt="Two stacked graphs against time for the flight from Mahé to Praslin. Count rate is 4 on the runway at Mahé, drops to about 0.4 over the sea, and leaps to about 8 on landing at Praslin. Height rises to about 850 metres and comes back down.">
  <figcaption>Mahé to Praslin &middot; 30 December 2026 &middot; no prizes for spotting the islands</figcaption>
</figure>

That's four counts a second on the runway at Mahé, less than half a count over the sea, and then *bang*, Praslin. One reading says 0.41. The next, two seconds later and with the plane a few metres off the ground, says 4.38. Six seconds after that it's 8.75.

As before, the edge is sharper than it ought to be, because I think the detector throws away its old average when it notices a big change. The islands are real enough though.

Here is everywhere I've been today, as seen by a cube of caesium iodide:

| Where | What's underneath | Counts per second |
|---|---|---|
| Mauritius, taxiing | basalt | 0.9 |
| Mahé, taxiing | granite | 4.0 |
| Over the sea, at about 800 m | water | 0.45 |
| Praslin, taxiing | granite | 8.0 |

Mauritius and the inner Seychelles are both islands in the Indian Ocean with nice beaches, and they're completely different things. Mauritius is a volcano. The [inner Seychelles are a bit of old continent](https://en.wikipedia.org/wiki/Geology_of_Seychelles), about 750 million years old, that got left behind. An average granite has [about five times the potassium and uranium of an average basalt, and seven times the thorium](https://www.slideshare.net/slideshow/w-van-schmus-natural-radioactivity-of-the-crust-and-mantle-short-article-1995/238975195), and those are what the detector is seeing.

I don't know why Praslin is twice Mahé. It could be the rock, or it could be whatever they made the runway out of.

## The bits that are a bit rubbish

**The descent into Mahé is missing.** The log says 1.9 counts a second at 9.6 km. On the way up it was 8.7 at that height. I think the GPS lost the plot and carried on reporting an old altitude while the plane got on with landing, so I've left it out.

**The detector got warmer.** It went from about 29 to 31.5 °C during the cruise, at the same time as we went north. If the count drifts a bit with temperature then some of my 13% is that, and I can't separate them with one flight.

**The Earth isn't a bar magnet.** The real field is lumpier than $$\cos^4\lambda$$, so the cutoffs are rough.

**Runways aren't geology.** I've measured the ground at three airports, not three islands.

**It's still a gamma detector.** Same as last time: the counts are fine for a trend, but they're not my dose.

## In a lesson

Give them the Praslin graph with the labels off and ask where the sea is. Then give them the table and ask which island is the volcano.

The latitude one is good for Year 13, because it's *r = p/BQ* doing something you can go and measure. A few questions:

1. Work out the radius for a proton with a momentum of 10 GeV/*c* in a field of 30 µT. How does it compare with the radius of the Earth?
2. The big dots are averages over about 585 seconds, at about 12 counts a second. Show that the uncertainty on each should be about ±0.14.
3. If cosmic rays were all gamma rays, what would the latitude graph look like?
4. How would you find out whether the 13% is the magnetic field or the temperature?

The data is here if you want it: [Mauritius to Mahé](/assets/radiacode-return/mauritius-to-mahe.csv) and [Mahé to Praslin](/assets/radiacode-return/mahe-to-praslin.csv).

For question 4, I'd say fly back the other way. I'm willing to make that sacrifice.
