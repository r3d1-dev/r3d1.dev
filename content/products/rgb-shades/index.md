---
title: RGB Shades
# The browser-tab and search-result title. "title" stays short for menus.
seo_title: "RGB Shades: programmable RGB LED glasses (ESP32-C6) — R3D1"
description: >-
  Programmable RGB LED glasses. REV 01: ESP32-C6, 68 addressable RGB LEDs,
  Bluetooth Low Energy, powered from a USB-C power bank or a phone.
weight: 10

lead: Programmable RGB LED glasses.
revision: REV 01
platform: ESP32-C6 · 68 RGB LEDs · BLE

# Tag states used on this page: published, planned, tbd.

# Photographs go in this folder. List them here with alt text; every slot
# without a file shows a "no photo yet" placeholder instead.
#
# These are R3D1's own photos of RGB Shades. Each file is a cleaned copy of
# a phone photo: cropped, colours set for the web, and saved without the
# location and camera data a phone adds. Give a new photo the same treatment
# before it goes in here (see "Photos" in README.md).
build:
  publishResources: false      # image files reach the output only when shown
photos:
  # A word printed on every photo, and beside the photo count in the photo
  # viewer. The glasses in these photos are a prototype. Remove the line once
  # the photos show the version that is sold. One photo can carry its own
  # label, or label: "" for none.
  label: Prototype
  hero:                        # homepage hero
    src: rgb-shades-controller-side.jpg
    alt: "RGB Shades from the side with the LEDs lit: the controller board on one arm, with two buttons and a red light"
  gallery:                     # up to five; the first is the main photo
    - src: rgb-shades-three-quarter.jpg
      alt: "RGB Shades LED glasses on a table, seen from the front left, every LED lit in pink, white and orange"
    - src: rgb-shades-front.jpg
      alt: "RGB Shades from the front: five rows of LEDs, the top row orange and the rest pink and violet, mirrored in the table"
    - src: rgb-shades-controller-side.jpg
      alt: "RGB Shades from the side with the LEDs lit: the controller board on one arm, with two buttons and a red light"
    - src: rgb-shades-from-above.jpg
      alt: "RGB Shades seen from above with the LEDs lit, a cable plugged into the end of the far arm"
    - src: rgb-shades-panel.jpg
      alt: "The RGB Shades circuit boards as one panel before assembly: the LED front, the controller arm, the second arm and the hinge parts"
  detail:                      # wide photo under the overview
    src: rgb-shades-controller.jpg
    alt: "Close-up of the controller board on the arm: two buttons, a slide switch, two rows of labelled pads and a lit red LED"

# One row per version, shown under "Where to buy". "amount" is text, shown
# as written; "note" is the small line under the version's name. Leave
# "prices" empty until a price is set: the block then shows a TBD tag.
# "price_currency" is printed beside the word "Price".
price_currency: USD
prices:
  - {label: Kit, note: "Assembly needed, no soldering", amount: "$115"}
  - {label: Assembled, amount: "$130"}

# Leave url empty until the listing exists. Empty shows the Planned tag.
marketplaces:
  - name: Tindie
    url: ""
  - name: Lectronz
    url: ""
purchase_note: >-
  Sold on Tindie and Lectronz once the listings open. Prices may change
  before then.

card_specs:
  - {label: MCU, value: ESP32-C6}
  - {label: LEDs, value: 68 addressable RGB}
  - {label: Wireless, value: BLE}
  - {label: Power, value: USB-C power bank or phone}

overview:
  title: What it does.
  features:
    - title: Display
      text: >-
        68 addressable RGB LEDs, each controlled individually. You can see
        through the glasses while you wear them.
    - title: Control
      text: >-
        An ESP32-C6 runs the animations. The companion app connects over
        Bluetooth Low Energy and controls brightness.
    - title: Power
      text: >-
        Runs from an external USB-C power bank, or from a phone over a USB-C
        cable. A power bank and cables are not included.
    - title: Animations
      text: >-
        Draw your own animations in the companion app, or switch to its
        equalizer mode or clock mode.

specs:
  # "title" is the heading under the "Specifications" label. Without it the
  # heading is "Specifications" and the label is left out.
  title: The hardware.
  # "intro" is optional: a line of text under the heading.
  rows:
    - {label: Hardware revision, value: REV 01}
    - {label: Microcontroller, value: ESP32-C6}
    - {label: LEDs, value: 68 addressable RGB}
    - {label: Wireless, value: Bluetooth Low Energy (BLE)}
    - {label: Power, value: "External USB-C power bank, or a phone over a USB-C cable"}
    - {label: Versions, value: "Kit (assembly, no soldering) or assembled"}
    # A row can show a TBD tag in place of a value, for example
    # {label: Weight, state: tbd}. No row uses it now.

# Companion app. Leave each url empty until that download exists.
app:
  title: An app for Android, iOS and Mac.
  body: >-
    The app connects over Bluetooth Low Energy, has an equalizer mode and a
    clock mode, controls brightness, and lets you draw your own animations.
    It is open source, and its code is on GitHub. Downloads will be linked
    here once they are public.
  downloads:
    - {platform: Android, icon: smartphone, url: ""}
    - {platform: iOS, icon: smartphone, url: ""}
    - {platform: Mac, icon: laptop, url: ""}
  repository:
    title: App on GitHub
    desc: Source code of the companion app, under the MIT License.
    state: published
    url: "https://github.com/r3d1-dev/rgb-shades"   # TODO: the app's folder in the repository (see misc/TODO.md)

# A resource links out only when its state is "published" and it has a url.
#
# The section is written as published. Everything is in one repository (a
# mono repo). Rows marked TODO point at its front page for now; each can link
# straight to its folder or file once the repository has them. The list is in
# misc/TODO.md.
source:
  state: published
  tag: Open source
  title: Sources on GitHub.
  body: >-
    The board's hardware files, the firmware and the companion app are in
    one repository on GitHub, each under its license.
  resources:
    # "desc" is optional. Leave it out when it would only repeat the title.
    - title: GitHub repository
      state: published
      url: "https://github.com/r3d1-dev/rgb-shades"
    - title: Hardware sources
      desc: Schematic and PCB design files for REV 01.
      state: published
      url: "https://github.com/r3d1-dev/rgb-shades"   # TODO: the hardware folder
    - title: Firmware sources
      state: published
      url: "https://github.com/r3d1-dev/rgb-shades"   # TODO: the firmware folder
    - title: Documentation
      state: published
      url: "https://github.com/r3d1-dev/rgb-shades"   # TODO: the documentation folder
    - title: Assembly instructions
      state: published
      url: "https://github.com/r3d1-dev/rgb-shades"   # TODO: the assembly instructions file
    - title: License
      # "list" is optional on any row: bullet points shown between the title
      # and the description. "name" is set in stronger type, "note" follows it.
      list:
        - name: CERN Open Hardware Licence v1.2
          note: for the board's hardware files
        - name: MIT License
          note: for the firmware and the companion app
      state: published
      url: "https://github.com/r3d1-dev/rgb-shades"   # TODO: the license files

# Questions and answers, shown after the Open source section. Published.
# To hide the section from the normal build again, add "draft: true" as the
# first line under "faq:". It then shows only in draft previews.
faq:
  title: Questions and answers.
  items:
    - q: How is it powered?
      a: >-
        From an external USB-C power bank, or from a phone over a USB-C cable.
        A power bank and cables are not included.
    - q: How do I control it?
      a: >-
        Over Bluetooth Low Energy, from the companion app for Android, iOS and
        Mac. The app has an equalizer mode and a clock mode, controls
        brightness, and lets you draw your own animations. Its downloads are
        not public yet.
    - q: Is RGB Shades open source?
      a: >-
        Yes. The board's hardware files are published under the CERN Open
        Hardware Licence v1.2, and the firmware and the companion app under
        the MIT License. They are in the
        [RGB Shades repository on GitHub](https://github.com/r3d1-dev/rgb-shades).
    - q: Where can I buy it, and what does it cost?
      a: >-
        It is not on sale yet. It will be sold on Tindie and Lectronz at $115
        for the kit and $130 assembled, in US dollars, and these prices may
        change before the listings open.
    - q: Does it need assembly or soldering?
      a: >-
        Neither version needs soldering. The kit needs assembly: you put it
        together yourself, following the assembly instructions linked in the
        Open source section.
    - q: What does REV 01 mean?
      a: >-
        It is the hardware revision of the board.
    - q: Is it related to the macetech RGB Shades?
      # Credit and licence notice. macetech's licence name and the links were
      # read from macetech's documentation and repository. R3D1's own
      # licences are the studio's decision: CERN OHL v1.2 for the board
      # (required, as it builds on macetech's), MIT for the firmware and the
      # app. The answer says nothing about macetech's firmware because R3D1's
      # firmware is its own. If it ever reuses macetech code, that code's
      # copyright notice has to stay with it in the repository.
      a: |-
        Yes. The board of R3D1's RGB Shades builds on the
        open-source RGB Shades design published by macetech. macetech released
        its hardware files under the CERN Open Hardware Licence v1.2, and
        R3D1's board files are released under the same license.

        The firmware is R3D1's own, written for the ESP32-C6. It and the
        companion app are released under the MIT License.

        The two are separate products from different makers. R3D1 is not
        affiliated with, endorsed by or sponsored by macetech, and macetech is
        not responsible for R3D1's product. The name "macetech" and the names
        of its products belong to their owner. They are used here only to give
        credit and to tell the two products apart.

        macetech's original files:
        [documentation and hardware files](https://docs.macetech.com/doku.php/rgb_shades),
        [firmware](https://github.com/macetech/RGBShades).
        License text:
        [CERN OHL v1.2](https://spdx.org/licenses/CERN-OHL-1.2.html).

# The closing section repeats the marketplace links. It appears only once a
# marketplace above has a url. Until then the Planned tags in "Where to buy"
# at the top of the page are the one place that says no listing exists.
availability:
  title: Where to buy.
  body: >-
    RGB Shades is sold on Tindie and Lectronz.
---

Eyewear with 68 addressable RGB LEDs, driven by an ESP32-C6 and controlled
over Bluetooth Low Energy. Power comes from an external USB-C power bank, or
from a phone over a USB-C cable. Draw your own animations in the companion
app.
