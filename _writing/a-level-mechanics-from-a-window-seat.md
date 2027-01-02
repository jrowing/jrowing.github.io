---
layout: post
title: "A-level mechanics from a window seat"
description: "A phone's GPS writes down your speed once a second. Take it on a plane and you get a take-off to differentiate, a turn to put a circle round, and a good argument about noisy data."
tags: [physics, mechanics, circular motion, data, interesting-graphs, teaching, seychelles, a-level]
date: 2027-01-02
math: true
---

<style>
.post-content table{display:block;position:relative;overflow-x:auto;border-collapse:collapse;margin:1.25rem 0}
.post-content th,.post-content td{padding:.35rem 1.5rem .35rem 0;text-align:left;border-bottom:1px solid var(--border)}
.post-content .katex-display{position:relative;overflow-x:auto;overflow-y:hidden;padding:.2rem 0}
.post-content details{margin:1.25rem 0;padding:.75rem 1rem;border:1px solid var(--border-strong);border-radius:var(--radius)}
.post-content summary{cursor:pointer;color:var(--text-primary)}
</style>

On the way home from Mauritius I left [phyphox](https://phyphox.org/) running on my phone for two flights: a jet out of Mauritius, as far as the cruise, and then the little hop from Mahé to Praslin. Its GPS experiment writes down position, height and speed once a second.

That's all you need for a surprising amount of A-level mechanics, and the numbers haven't been made up by an exam board.

## Taking off

<figure>
  <img src="{{ '/images/writing/window-seat-mechanics/two-take-offs.png' | relative_url }}" alt="Speed against time for two take-offs. The hop from Mahé rises steeply, curves over and lifts off at 52 metres per second after 22 seconds. The jet rises for 41 seconds and lifts off at 86 metres per second. The area under the hop's line up to lift-off is shaded and labelled 666 metres.">
  <figcaption>Speed over the ground, from phone GPS &middot; 30 December 2026</figcaption>
</figure>

| | Jet | Hop |
|---|---|---|
| Speed at lift-off | 86 m/s | 52 m/s |
| Time on the runway | 41 s | 22 s |
| Average acceleration | 2.1 m/s² | 2.4 m/s² |
| Biggest acceleration | 2.7 m/s² | 3.0 m/s² |
| Distance, from the map | 2060 m | 695 m |

The little plane wins to begin with. It just can't keep it up, and its line curves over well before it leaves the ground. The jet carries on for nearly twice as long.

That curve is useful, because it's what happens when you use *suvat* where you shouldn't. Pretend the hop had a constant acceleration and the distance is

$$s = \tfrac{1}{2}(u+v)t = \tfrac{1}{2}(0 + 52)(22) \approx 570\ \mathrm{m}$$

which is over 100 m short. Count the area under the real line instead and you get 666 m. Much better, though it's still 29 m less than the map says, and I'll come back to that.

## Getting an acceleration out of it

The phone doesn't give you an acceleration, so you have to find the gradient. There's more than one way to do that, and they aren't equally good.

<figure>
  <img src="{{ '/images/writing/window-seat-mechanics/three-accelerations.png' | relative_url }}" alt="Three graphs of acceleration against time for the same take-off. The one from position is very jagged, the one from speed is much cleaner, and the one fitted over eleven seconds is smooth but has a lower, more rounded peak.">
  <figcaption>Same phone, same take-off</figcaption>
</figure>

The top one starts from the positions. Each is only good to a few metres, and you have to take differences twice, so a small wobble in where you are turns into a big wobble in how fast you're speeding up. In the jet's cruise, when nothing much was happening, it jitters by about ±0.3 m/s².

The middle one starts from the speed that the phone reports. That only needs one lot of differences, and the jitter in the cruise drops to about ±0.05 m/s².

The bottom one fits a curve to 11 seconds of speed at a time and takes the gradient of that. It's lovely and smooth, and it's also telling fibs. The peak has come down from 3.4 to 3.0 m/s², and the plane appears to start accelerating a few seconds before it moves.

There isn't a right answer here. You're choosing between noise and detail, which is the same choice as how big to draw the triangle on a tangent.

## Going round a corner

Both planes did a big left turn soon after take-off.

<figure>
  <img src="{{ '/images/writing/window-seat-mechanics/two-turns.png' | relative_url }}" alt="Maps of the two turns at the same scale with circles fitted to them. The jet's circle has a radius of 2.7 kilometres and the hop's has a radius of 1.4 kilometres.">
  <figcaption>Ground tracks, with a circle fitted to the middle 20 seconds of each</figcaption>
</figure>

In a properly flown turn the only things acting sideways or vertically are the lift and the weight. Tilt the lift over by an angle $$\theta$$ and split it into components:

$$L\cos\theta = mg \qquad L\sin\theta = \frac{mv^2}{r}$$

Divide one by the other and the mass goes, along with the lift:

$$\tan\theta = \frac{v^2}{rg}$$

So you can work out how far the plane was leaning from a map.

| | Jet | Hop |
|---|---|---|
| Speed | 106 m/s | 57 m/s |
| Radius | 2.7 km | 1.4 km |
| Rate of turn | 2.3° per second | 2.2° per second |
| Centripetal acceleration | 4.2 m/s² | 2.2 m/s² |
| Angle of bank | 23° | 13° |

Look at the third row. The two planes were swinging round at practically the same rate, but the jet was going nearly twice as fast, so it needed nearly twice the acceleration and had to lean over a lot further. It's $$a = v\omega$$, with $$\omega$$ helpfully held constant for you.

There's a demonstration in this as well. Hang something on a bit of string. On the runway it swings back towards the tail, by about 17° at 3.0 m/s². In a well-flown turn you'd expect it to lean too, but it shouldn't. It should point straight at the cabin floor, even though the floor is at 23° to the ground. The string can't tell you you're turning, and if you couldn't see out, neither could you. All you'd get is a bit of extra weight, 9% in the jet and 3% in the hop.

## Power, without knowing what the plane weighs

I don't know the mass of either plane. You can get quite a long way without it, by working out the power *per kilogram* going into kinetic energy and height:

$$\frac{P}{m} = va + gv_{\mathrm{up}}$$

| | Jet | Hop |
|---|---|---|
| Best on the runway | 126 W/kg, at 71 m/s | 90 W/kg, at 39 m/s |
| Climbing steadily | 131 W/kg | 38 W/kg |

On the runway it's all going into speed. In the climb it's nearly all height: the jet was going up at 11.7 m/s, and the hop at 3.8.

The jet is managing much the same both times. The hop is down by more than half. Some of that will be drag, which this doesn't count, and some of it might just be the pilot easing off. I can't tell which from here, and "what else would you need to know?" is a good question to leave hanging.

## The bits that are a bit rubbish

**The speed is late.** This is where those 29 m went. For the hop, the area under the graph is 29 m too small on take-off and 32 m too *big* when it lands. If the speed were just wrong by some percentage, both would be off in the same direction. What fits is the phone reporting the speed it was doing half a second to a second ago: too low when you're speeding up, too high when you're slowing down.

**The jet's start is a bit of a guess.** The phone's position was frozen until about when we got going, so the 41 s could be a few seconds too short.

**It's speed over the ground.** Wings care about speed through the air. I don't know what the wind was doing, so don't read too much into the lift-off speeds, and the angles of bank will be out a bit too.

**Heights jump about.** Coming in to Praslin the height drops 12 m in a single second. That didn't happen. It's in the data if you want somebody to find it.

**One phone, one seat, two flights.** I didn't check the speeds against anything better.

## In a lesson

Start with this one and no explanation at all.

<figure>
  <img src="{{ '/images/writing/window-seat-mechanics/what-is-happening.png' | relative_url }}" alt="Two unlabelled graphs against time for a journey of nearly 14 minutes. Speed has a small bump, a stop, a fast rise to about 50, a second rise to about 75, then falls in two stages to near zero. Acceleration has a tall positive spike near the start and a negative one at the end.">
  <figcaption>Right-click to save it, and keep the answer to yourself</figcaption>
</figure>

Ask what it is. Then get them to mark on where it queued, when it left the ground, when it levelled off and when it landed. The bump at the start, where it taxis out and stops, is a nice one to argue about.

After that:

1. The hop reaches 52 m/s in 22 s. Use *suvat* to estimate the length of its take-off run. The real answer is 695 m. Why is yours too small?
2. A phone on a string hangs in the cabin while the plane accelerates at 3.0 m/s². What angle does it make with the vertical?
3. The jet turns at 106 m/s with a radius of 2.7 km. Find the angle of bank, and how much heavier the passengers feel.
4. The hop lands at 45 m/s and slows down at an average of 1.7 m/s². How far does it need to stop?
5. The speed readings are late by a time $$\tau$$. Show that the area under the graph is wrong by $$\tau\,\Delta v$$, and use the 29 m to estimate $$\tau$$.

<details>
<summary>Answers</summary>
<ol>
<li>About 570 m. The acceleration is biggest at the start, so the real graph bulges above the straight line and has more area under it.</li>
<li>tan θ = 3.0/9.8, so 17°, leaning back.</li>
<li>a = 106²/2700 = 4.2 m/s², so tan θ = 4.2/9.8 and θ = 23°. They feel heavier by a factor of 1/cos 23° = 1.09.</li>
<li>45²/(2 × 1.7), or about 600 m.</li>
<li>Each reading is too low by about aτ, and adding those up over the run gives τΔv. So τ = 29/52, or about 0.6 s. The landing gives about 0.8 s.</li>
</ol>
</details>

The data is here: [Mahé to Praslin](/assets/window-seat-mechanics/mahe-to-praslin.csv), which is the one to start with, and [the climb out of Mauritius](/assets/window-seat-mechanics/mauritius-climb.csv). They go straight into a spreadsheet. If you want them to find the accelerations for themselves, delete the last column first.

You don't need a plane, either. GPS isn't much use indoors, but a bus or a car will do the same job, as long as somebody else is driving.
