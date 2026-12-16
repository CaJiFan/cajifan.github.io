---
title: "Integrated AI-Powered Machine Vision for Collaborative Robots on an Embedded Platform"
description: "A fully standalone collaborative robot that combines embedded voice commands and deep-learning vision on an NVIDIA Jetson Nano for human-robot interaction."
pubDate: "2026-12-01"
heroImage: "/cobot-paper.png"
authors: "Daniela Espin-Ramos, Rolando Mendieta, Sara Guerrero, Melany León, Carlos Jiménez Farfán, Edwin Valarezo-Añazco"
venue: "Emerging Science Journal 2026"
url: "https://ijournalse.org/index.php/ESJ/article/view/4065"
pdf: "/papers/espin-ramos2026integrated.pdf"
tags: ["Collaborative Robots", "Human-Robot Interaction", "Machine Vision", "Natural Language Processing", "Robot Manipulation"]
---

This research addresses the challenge of achieving object manipulation and natural voice communication in collaborative robots under edge hardware and latency constraints. To overcome these limitations, a fully standalone collaborative robot (cobot) system is proposed, merging embedded Natural Language Processing (NLP) and Deep Learning-based computer vision for Human-Robot Interaction (HRI). The proposed cobot system integrates a Niryo One robotic arm, an RGB-D camera, and an NVIDIA Jetson Nano as an edge processor. Methodologically, user voice commands are interpreted locally via a speech-to-intent engine, while a fine-tuned YOLOv8n-seg model performs multi-object segmentation, fusing 2D masks with raw depth streams to resolve 3D target coordinates for inverse kinematics execution. The experimental validation over 200 trials shows a macro-averaged classification accuracy of 93.0% with an mAP@0.5 of 95.0%, an mAP@0.5:0.95 of 79.9% on the testing set, a grasping success rate of 98.5%, and an end-to-end relocation success rate of 88.5%. Regarding latency, the local voice module operates at an inference time of 0.53 [ms], the fine-tuned YOLOv8n-seg model operates at an inference latency of 3.38 [s] per frame, and the kinematic module achieves a communication delay of 2.43 [ms]. These findings validate the technical feasibility of integrating deep learning-based machine vision intelligence within a fully embedded platform to perform HRI tasks.
