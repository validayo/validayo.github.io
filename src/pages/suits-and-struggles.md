---
layout: ../components/Article.astro
project: Suits & Struggles
title: From the court to the photograph
description: Three men in suits are playing basketball. In the photograph, the ball is already in the air. In the exhibition, you get to walk onto the court first.
link: https://suits.shootforarts.com/
action: Enter the exhibition
---

<figure>
<a href="/images/exhibit-court.webp"><img src="/images/exhibit-court.webp" width="1188" height="756" alt="The three-dimensional court with two points to explore, The game and A pause." /></a>
<figcaption>In the opening scene, the game and a quiet moment on the sidelines are both available to explore.</figcaption>
</figure>

I photographed a game, an outdoor haircut and a call from a payphone. The suits stay on throughout. What changes is how the men relate to each other, from the ease of playing together to the privacy of a conversation we can’t hear.

The exhibition is about Black masculinity, brotherhood and care. I wanted to give visitors a little time in each place before showing them where I put the camera.

## One scene, two ways in

Pick “The game” on the court or use the matching text button. The camera moves toward the players, then the photograph fills the screen. Pick “A pause” and the same court gives you a different moment.

I used React Three Fiber to keep a single Three.js scene mounted across the three locations. GSAP moves the camera between viewpoints. The renderer draws on demand. Each camera move requests new frames until it finishes, then the scene can sit still without redrawing.

<figure>
<a href="/images/exhibit-photo.webp"><img loading="lazy" src="/images/exhibit-photo.webp" width="1188" height="756" alt="The game opens in the full-screen viewer, showing a jump shot on the real court." /></a>
<figcaption>The game, photograph 6 of 12. From here you can return to the court or continue to the haircut.</figcaption>
</figure>

## When the screen changes

On a laptop, I laid the photographs out across a long horizontal gallery. Scrolling moves the sequence sideways, which lets a little of the next frame come into view. On a phone, the photographs stack vertically. You can scroll through them with your thumb and swipe between images in the viewer.

Visitors who prefer reduced motion get the vertical sequence and can skip the camera movement. Without WebGL, the scene controls still open the original photographs. The index also gives every photograph a direct route.

## Letting the film take over

Each place has its own ambient recording. I crossfade between them and lower the sound when a photograph opens. In the screening room, the ambience fades out so it won’t compete with the film’s soundtrack.

The film waits for you to press play. When it ends, you can replay it or move on to the closing reflection.

I directed and edited the film. Jayden Luczon shot it, Deri Hopkins narrated it and Adrianna Christie helped with creative direction and styling. The exhibition credits list the full cast and crew.
