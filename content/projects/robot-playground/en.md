# Robot Playground

A thin layer over LeRobot, in progress, that takes a pair of SO-100 robot arms from plugged in to ready in one command, and shows exactly where a connection breaks.

## Problem

I am learning robot learning with two SO-100 arms: a leader that I move by hand, and a follower that copies it, both driven by LeRobot. Every session began by finding out again which port each arm was on and typing the same arguments, and LeLab, the graphical tool I was using, stopped seeing the arms without saying why.

I followed the connection step by step, from the USB adapter to the calibration file. The operating system was fine: the adapters, the driver and the permissions all worked. The break was in what LeLab had saved: it remembered the follower by its kernel name, `/dev/ttyACM4`, a name that changes whenever an arm is plugged in, and that device no longer existed. LeLab also expected the newer SO-101 arms, their calibration folders and another version of LeRobot.

![The connection in eight steps, from the USB adapter to the LeRobot version: the adapter, driver and permissions work, LeLab’s saved port breaks, and the port name, robot type, calibration and version add risk](connection-chain.png)

## Constraints

My laptop has no working graphics card: the link to its GeForce MX150 failed, and the card has been missing since November 2026. On its processor, one training step takes 6.4 seconds, so training one policy would take about a week. Driving the arms over USB has to happen on the laptop, in real time; training has to run on rented GPUs, paid for from limited credits.

## Design

Robot Playground wraps LeRobot, rather than replacing or forking it. Each device is remembered in a profile by its USB serial number, which never changes, and found again at connect time, whatever port it is on. A doctor command walks the connection in order and, for every step, says whether it passes, shows the evidence (the command and its output) and suggests a fix.

The work runs in three places, each with one job: the laptop for anything real-time, the Hugging Face Hub to keep and share datasets and trained models, and Nebius GPUs for training. Every script that starts a GPU machine also stops it. A web interface will come later, built on the same core as the command line, so that the two can never disagree.

This approach was weighed against using LeLab as it is, using LeRobot's own commands, phosphobot, and a fork of LeLab. Only the thin layer both explains failures and remembers the setup between sessions.

![The three places: the laptop records and drives the arms, the Hugging Face Hub stores datasets and trained models, and Nebius trains on GPUs; a live link then runs the trained policy on the real arm](architecture.png)
