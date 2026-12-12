# Textile Inspection

An automated inspection system for a textile mill: a line-scan camera watches the fabric as it runs, and every defect is marked and logged for the quality team.

## Design

A line-scan camera reads the fabric one line at a time as it runs through the inspection machine, over a backlight. I designed and built the system: I selected the electronic and electrical components, and planned how a PC running Python would exchange data with the machine's PLC.

The control panel brings the PLC together with a network switch, relays, a power supply and the electrical protection.

![Plan of the control panel: a circuit board, the PLC and a network switch on the top rail; terminals, relays, protection and the power supply below](panel-layout.jpg)

## Build

A Python program on the PC talks to the PLC directly, machine to machine, and the PLC has each defect marked on the fabric. Every defect goes into a database.

I built the interface that records the images and displays quality statistics. The team wired the control panel and mounted the camera above the machine.

![The wired control panel: power supply, network switch, relays, a circuit board and terminals on DIN rails](control-panel.jpg)

## Results

We prototyped the camera holder iteratively, one version after another, until the camera captured a better image of the fabric.

The system logs the defects in a database as the fabric runs. Area supervisors used the Power BI dashboards I built to coordinate quality control.

I planned the milestones in Microsoft Project and led a team of two, and we delivered on time within tight manufacturing constraints.

![First prototype: two arms clamped to the top of the machine, the camera held in red 3D-printed brackets](mount-prototype-1.jpg)
![Second prototype: the camera on an adjustable aluminium arm, on a stand in the office](mount-prototype-2.jpg)
![On the bench: the camera on an adjustable head, on a rail driven by a lead screw](mount-on-rail.jpg)
![On the machine: the camera head on an aluminium profile, held by green and red 3D-printed parts](mount-on-machine.jpg)
![The finished installation: fabric lit from behind on the inspection machine, the camera mounts overhead, and the operator's screen and keyboard](camera-installed.jpg)
