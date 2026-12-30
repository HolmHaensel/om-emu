# The E-M1 (E109, firmware 4.6) in this fork

This fork adds one body to [flatpanda/om-emu](https://github.com/flatpanda/om-emu): the first Olympus E-M1, firmware
4.6. It is based on upstream commit `8783d53` (2026-12-17); later upstream work is not in it. The port is a trial: enough
to start the firmware's user interface and look at its screens. It is used to try the patches of
[em1-fwmod](https://github.com/HolmHaensel/em1-fwmod) before a camera test.

This is an independent project, not affiliated with Olympus or OM System.

## Run it

You need node 22 or newer and your own copy of the firmware file `OLY_E_109_4600_0000_0000.BIN`. It is not in this
repository and must not be added to it.

```sh
mkdir -p fw/old && cp /path/to/OLY_E_109_4600_0000_0000.BIN fw/old/
node emu/bin/fetch-fw.mjs --model E109                                    # check the digest and unpack
node emu/bin/session.mjs --model E109 --nvram off info ok menu menu       # a scripted session
node emu/bin/play.mjs --model E109                                        # the player in your browser
node emu/bin/session.mjs --model E109 --nvram off --main PATCHED.BIN info ok menu menu   # a patched build
```

## What was run

On 2026-12-30, with the stock firmware:

| Input | Result |
|---|---|
| start on the monitor | the shooting screen |
| INFO, OK, MENU | the display changes; the Super Control Panel and the menu open and close |
| half press and full press (`s1`, `s2`) | accepted without an error; the picture is a stand-in |
| `play` | the playback screen with no picture |
| sub dial | accepted |
| main dial | **fails**: the firmware does not read the counter the lab writes |
| start on the viewfinder (`--device evf`) | **fails**: all tasks blocked |
| a patched firmware file with `--main` | starts and passes the same steps |

## What it cannot show

- **HDMI:** the output is not emulated for this body.
- **USB and Wi-Fi:** no connection to a computer or phone. PTP properties cannot be tested as a host would use them.
- **Pictures:** no sensor, autofocus, image processing, video encoding or real live view.
- **The card:** the camera's own card file system was not tried on this body.
- **Touch, the mode dial and the switch between monitor and viewfinder** do not work.
- **Updating:** the bootloader, the flash memory and the update itself are not covered. A pass does **not** mean that a
  file is safe to flash. It also does not show that the patched code ran at all.

Every firmware change still needs a test on a camera, with a way back to the stock firmware.

## What differs from upstream

- `emu/src/fw/models.mjs`, `emu/src/fw/overrides-E109.mjs` and `emu/src/fw/ports.mjs`: the body's entry, the addresses
  set by hand with their evidence, and its generated table. They hold addresses and digests, no firmware.
- `emu/src/fw/expand.mjs`, `facts.mjs`, `model.mjs` and `emu/src/machine.mjs`: data that the boot copies below the
  image, a larger memory, and facts given by hand.
- `emu/src/lab/display.mjs`, `menu.mjs` and `play.mjs`: the order of two start steps and a simpler key table.
- `emu/bin/port.mjs`: with `OM_PORT_REF_TABLE=1` the port takes the PEN-F's finished table as its reference, so it needs
  only the firmware of E109, E122 and E143.
- `emu/test/test_facts.mjs`: the checks that compare with independently found values are left out for E109, because
  there are none yet.
- `.github/workflows/test.yml`: the firmware-free tests also run on `e109`, and can be started by hand.

## Licence

MIT, as upstream: see [LICENSE](../LICENSE). It covers the code, not the firmware.
