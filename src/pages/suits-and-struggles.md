---
layout: ../components/Article.astro
project: Suits & Struggles
title: From the court to the photograph
description: 'Suits & Struggles began with a contradiction: a suit can make someone look like they have everything together, even when nobody knows what they’re carrying.'
link: https://suits.shootforarts.com/
action: Enter the exhibition
---

<figure>
<a href="/images/exhibit-court.webp"><img src="/images/exhibit-court.webp" width="1188" height="756" alt="The three-dimensional court with two points to explore, The game and A pause." /></a>
<figcaption>In the opening scene, the game and a quiet moment on the sidelines are both available to explore.</figcaption>
</figure>

Growing up, I saw suits as more than clothing. We wore them to church, funerals, celebrations, interviews, and moments when being taken seriously mattered. They represented dignity, ambition, belonging, and sometimes the pressure to appear stronger than we felt.

For this series, I wanted to take that image beyond its usual setting. A basketball court, a haircut among friends, a payphone. Ordinary places where friendship, uncertainty, responsibility, and private struggles exist side by side.

These photographs are not just about hardship. They’re also about brotherhood, humour, care, and the moments that remind us we’re not carrying everything alone.

I didn’t want to tell people exactly what to see in every photograph. I wanted to invite them to look beyond appearances, and perhaps recognize something of themselves.

## Translating the photographs into a space

I built the exhibition around the moment just before you see a photograph. I reconstructed the court, the haircut and the payphone in 3D so you can explore each place before discovering where I put the camera. The same 12 photographs also have a direct route through the gallery.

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
