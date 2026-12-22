---
title: "FlowCloth: Real-Time Cloth State Estimation for Robotic Manipulation via Conditional Flow Matching"
description: "A 4-step conditional flow-matching estimator that predicts full 3D cloth meshes, including self-occluded layers, from a single depth view in real time for closed-loop robotic manipulation."
pubDate: "2026-12-21"
heroImage: "/flowcloth.png"
preprint: true
authors: "Carlos Jiménez-Farfán, Irene Garcia-Camacho, Jay Kamat, Júlia Borràs"
venue: "arXiv preprint 2026"
arxiv: "https://arxiv.org/abs/2612.35292"
project: "https://flow-cloth.github.io/"
tags: ["Cloth Manipulation", "Cloth State Estimation", "Conditional Flow Matching", "Deformable Objects", "Point Clouds", "Robotic Manipulation"]
---

Closed-loop robotic manipulation of cloth requires estimating the full 3D state of the cloth, including its self-occluded layers, from a single depth view at camera rate. While diffusion-based estimators can represent such spatial ambiguities, their iterative sampling is typically too slow for real-time robotic control. FlowCloth introduces a 4-step conditional flow-matching estimator that predicts the full cloth mesh from a partial point cloud, running 25× faster than its diffusion counterpart while achieving higher accuracy on crumpled cloth. Complemented with 11,000 simulated table-top folds along with an observation relief and a size-aware template for deployment-consistent training, FlowCloth achieves real-time performance on a consumer GPU (12.7 FPS for full-mesh estimation, and 23 FPS for a 1-step contour-only variant) to guide real-world robotic cloth-folding rollouts.
