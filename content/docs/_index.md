---
title: Documentation
seo_title: Documentation for RGB Shades — R3D1
description: >-
  Guides for R3D1 hardware. All of them are planned; none is published yet.

# Hidden for now: no guide exists yet, and the product page links to the
# documentation in the repository. While this is a draft the footer's
# "Documentation" link goes to params.docs.url in hugo.toml. To publish the
# page again, remove "draft: true".
draft: true

heading: Documentation is planned.
lead: >-
  Guides for RGB Shades will be published here. None exists yet.

# The outline. "desc" is the public one-line summary of each guide. The
# "Needs" comments list what is required from you before it can be written.
guides:
  - title: Getting started
    desc: >-
      Powering the device from a USB-C power bank or a phone, switching it on
      and connecting over Bluetooth Low Energy.
    # Needs: the real first-use steps, what the LEDs show at power-on, pairing.
  - title: Assembly
    desc: >-
      Step-by-step instructions for assembling the kit. No soldering is
      needed.
    # Needs: what the kit contains, the steps in order, a photo of each step.
  - title: Using the app
    desc: >-
      Installing the companion app on Android, iOS or Mac and connecting it to
      the device.
    # Needs: the app's name, its screens and features, download links.
  - title: Writing an animation
    desc: >-
      How the 68 LEDs are addressed and how to program an animation of your
      own.
    # Needs: LED numbering and layout, where animations live, one example.
  - title: Building and flashing the firmware
    desc: Building the firmware for the ESP32-C6 and flashing it to the board.
    # Needs: toolchain and version, build and flash commands, repository URL.
  - title: Bluetooth interface
    desc: >-
      The Bluetooth Low Energy interface, for controlling the device from your
      own software.
    # Needs: services, characteristics and data formats.
  - title: Hardware reference
    desc: Schematic, board layout, connectors and power for REV 01.
    # Needs: published hardware sources, pinout, power limits.
  - title: Revisions
    desc: What changed between hardware revisions and between firmware versions.
    # Needs: a changelog, and whether to mention the REV 00 prototypes.
---
