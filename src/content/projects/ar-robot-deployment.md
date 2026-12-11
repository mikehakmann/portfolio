---
title: 'AR Robot Deployment'
summary: 'An AR tool for checking robot reachability and collisions.'
category: 'XR / VR'
order: 3
featured: true
tools: ['Unity', 'C#', 'Meta Quest 3', 'Universal Robots']
question: 'Can a non-expert assess a robot task without installing hardware or building a complete digital twin?'
approach: 'A simulated Universal Robots arm is placed inside a pre-scanned room on Meta Quest 3. Movable task points, reachability visualization and live collision feedback make feasibility visible.'
media:
  - type: image
    src: ../../assets/projects/ar-robot-deployment/01-placement.jpg
    alt: 'Simulated Universal Robots arms placed in a pre-scanned room, with movable target points.'
  - type: image
    src: ../../assets/projects/ar-robot-deployment/02-reach.jpg
    alt: 'Reachability visualization — the dome shows the workspace the arm can reach.'
  - type: image
    src: ../../assets/projects/ar-robot-deployment/03-taskpoints.jpg
    alt: 'Defining a task as a sequence of numbered target points.'
  - type: image
    src: ../../assets/projects/ar-robot-deployment/04-collision.jpg
    alt: "Live feedback flags motions that aren't possible due to reach or collisions."
  - type: youtube
    id: 'z0s27ke_bso'
    title: 'Full walkthrough of the AR robot-deployment tool.'
---

An augmented-reality tool that lets non-experts judge whether a robot can actually do a job in a real space — before any hardware is installed. Built in Unity for the Meta Quest 3, it drops a simulated Universal Robots arm into a pre-scanned room, then lets you place target points and see the arm's reachable workspace overlaid on the real environment. It checks reachability and collisions live and flags any motion that won't work, so feasibility can be assessed without first building a full digital twin of the workcell.
