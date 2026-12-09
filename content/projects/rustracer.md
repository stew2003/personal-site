---
title: "Rustracer"
tech: "Rust"
description: "A ray tracer rebuilt from scratch in Rust with a partner, reverse-engineering the scaffolding of the CS1230 course ray tracer."
order: 2
collaborators: "With Thomas Castleman"
image:
  src: "/projects/rustracer/take_forever_recursiveSpheres3.png"
  caption: "Recursive spheres with reflections and supersampling."
links:
  - label: "View the code on GitHub"
    href: "https://github.com/thomascastleman/rustracer"
---

Rustracer is an offline ray tracer written in Rust, inspired by the ray tracing project in Brown's CS1230 (Introduction to Computer Graphics). The course version comes with a lot of starter code, so a partner and I rebuilt the whole thing from nothing, reverse-engineering the scaffolding the course provides.

## Features

Rustracer reads scenes in the same XML format CS1230 uses and renders spheres, cubes, cylinders and cones with Phong lighting from point, directional and spot lights. Shadows, recursive mirror reflections, texture mapping and stochastic supersampling can each be switched on from the command line, and rendering can run in parallel across all cores.

## Testing

Every render is checked against the course's benchmark images. The test suite is generated from the folder of scene files: each scene becomes a test that renders the image, compares it with the benchmark, and fails if they differ significantly.

## Results

::gallery
![Recursive mirror reflections.](/projects/rustracer/feature_mirror_refl.png)

![Texture mapping on each primitive shape.](/projects/rustracer/feature_texture_cheese.png)

![Colored spot lights and shadows.](/projects/rustracer/spot_light_2.png)

::
