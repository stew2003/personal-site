---
title: "Cubosity"
tech: "C++"
description: "An implementation of Cubic Stylization, which deforms 3D meshes into cube-like shapes, built on top of my ARAP code. I led the core geometry work while a partner built the UI."
order: 1
collaborators: "With Zack Amiton"
image:
  src: "/projects/cubosity/cube-bunny.png"
  caption: "The Stanford bunny after cubic stylization."
links:
  - label: "View the code on GitHub"
    href: "https://github.com/Nathansbud/Cubosity"
---

Cubosity is an interactive implementation of Cubic Stylization (Liu & Jacobson, 2019), a technique that deforms a 3D mesh so it looks like it was carved out of cubes while keeping the shape recognizable. It was our final project for CSCI 2240, Brown's graduate course on advanced computer graphics, in Spring 2023.

I led the core geometry work, extending my earlier As-Rigid-As-Possible (ARAP) deformation code into the stylization solver, while my partner built the Qt interface.

## How it works

Cubic stylization adds a term to the ARAP energy that pushes each vertex normal to line up with the coordinate axes. The solver alternates between a local step, which finds the best rotation for each vertex's neighborhood, and a global step, which solves a sparse linear system for the new vertex positions. A per-group λ controls how strongly the shape is pulled toward the cube. Values between 0 and 3 gave the best results; larger values let the stylization term overpower ARAP's rigidity and the mesh starts to crumple.

## Beyond cubes

The paper uses ADMM for the cube case. We also implemented polyhedral generalization, so the mesh can be pulled toward any set of directions (an octahedron, a dodecahedron, or a custom basis) instead of only the three axes. The paper relies on CVXGEN, which isn't publicly available, so we solved the per-vertex quadratic programs with OSQP instead.

Vertices can be split into orientation groups, each with its own basis and λ, so different parts of one mesh can be stylized differently.

## Progressive meshes

The solver's cost grows with vertex count, so large meshes are slow. To get around this, Cubosity simplifies meshes with quadric error edge collapses and records the collapse sequence in a custom file format. A low-resolution mesh can be stylized interactively, then expanded back to full resolution with the modified geometry carried along.

## Results

::gallery
![Orientation groups in the editor, each with its own basis vectors and λ.](/projects/cubosity/orientation-groups.png)

::
