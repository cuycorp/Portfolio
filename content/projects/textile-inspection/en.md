# Textile Inspection

An automated inspection system for a textile mill: a line-scan camera watches the fabric as it runs, and every defect is marked and logged for the quality team.

## Design

A line-scan camera reads the fabric one line at a time as it runs through the inspection machine, over a backlight. I designed the system around it: I selected the electronic and electrical components, and planned how a PC running Python would exchange data with the machine's PLC.

The control panel brings the PLC together with a network switch, relays, a power supply and the electrical protection.

![Plan of the control panel: a circuit board, the PLC and a network switch on the top rail; terminals, relays, protection and the power supply below](panel-layout.jpg)

## Build

A Python program on the PC talks to the PLC directly, machine to machine, and the PLC has each defect marked on the fabric. Every defect goes into a database.

I built the interface that records the images and displays quality statistics. With the team, we wired the control panel and mounted the camera above the machine on adjustable mounts, 3D printed for fine alignment.

![The wired control panel: power supply, network switch, relays, a circuit board and terminals on DIN rails](control-panel.jpg)

## Results

The system logs the defects in a database as the fabric runs. Area supervisors used the Power BI dashboards I built from that data to coordinate quality control.

I planned the milestones in Microsoft Project and led a team of two, and we delivered on time within tight manufacturing constraints.

![The finished installation: fabric lit from behind on the inspection machine, the camera mounts overhead, and the operator's screen and keyboard](camera-installed.jpg)
