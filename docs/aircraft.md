# Aircraft and seat coverage

[Home](../README.md) / [First flight](getting-started.md) · [Controls](controls.md) · Aircraft · [Recovery](troubleshooting.md)

Sightline XR 1.1.0 includes readers for **11 module entries**. A supported reader can locate snap targets from an installed module. Coverage varies by seat, aircraft version and control. A reader does not supply the aircraft or grant a DCS module licence.

## What has been checked

The numbers below are a snapshot from a test installation. Counts refer to distinct control identifiers across seats. Several controls may share a click position. An offline check uses simulated head and eye positions. A live check means the pointer was tried in a headset during development. Neither checks every switch or every build.

| Module | Mapped seats | Controls | Verification |
| --- | --- | ---: | --- |
| AH-64D Apache | Pilot and CPG | 411 | Pilot tried in VR, CPG mapped offline |
| UH-1H Huey | Both front seats | 193 | Tried in VR, both seats mapped |
| A-10C | Pilot | 473 | Offline |
| A-10C II | Pilot | 486 | Offline |
| CH-47F Chinook | Pilot, copilot, troop commander and three additional interphone stations | 927 | Offline |
| F-16C Viper | Pilot | 288 | Offline |
| F/A-18C Hornet | Pilot | 285 | Offline |
| Ka-50 Black Shark 2 | Pilot | 280 | Offline |
| Ka-50 Black Shark 3 | Pilot | 281 | Offline |
| OH-58D Kiowa | Pilot and copilot | 310 | Offline |
| TF-51D Mustang | Pilot | 174 | Offline |

**Su-25T and Su-33** exposed no clickable cockpit definitions in the test installation. Free aim remains available. Hold **Free aim** or turn off **Mapped controls only** if necessary. Free aim cannot make a non-clickable instrument interactive.

## Read the Cockpit page

| Group | Meaning |
| --- | --- |
| Supported · Installed | A usable local map was found. Choose the aircraft and seat to preview it. |
| Supported · Not installed | A reader exists. Install the module through the simulator or Steam and choose **Rescan**. |
| Not supported | No snapping map is available for the installed module. Select the row for details. |
| Map error | The reader could not build a map. Verify the DCS path and module version, then rescan. |

Hover over a dot to try snapping, scroll to zoom, drag to pan and double-click to reset. Use the diagonal arrow to expand the map. The preview uses a nominal seat position and sends no input to DCS. In flight DCS reports the aircraft and seat automatically.

**Rescan** preserves an imported map. Select **Use local maps** to switch back to built-in readers. Import only Sightline-format maps you have permission to use. Please keep local game data out of issue reports.

## Where alignment may vary

- **Apache** — The reader located 206 pilot and 205 CPG controls. It skipped 67 moving or unresolved entries.
- **Huey** — The reader found 162 fixed and 31 estimated rest positions. It excludes 24 unverified or moving controls. The door gunner seats have no map.
- **Kiowa** — The offline preview uses CMWS (310 controls). With the [updated DCS link](troubleshooting.md#updating-to-110), live snapping follows the collective and equipment fit. ALQ-144 has 306 targets in this test installation. If the fit is unknown, only the 304 shared targets are available.
- **Chinook** — Six switches with duplicate DCS definitions now have one target each. Two knobs fell too far from the assigned seat.
- **All aircraft** — Guards, animated geometry, duplicate positions and crew restrictions affect clicks. Free aim uses an estimated depth. Check the actual DCS hover response, especially near small or guarded switches.

If a module changes after a DCS update, [report the affected aircraft, seat and control](../SUPPORT.md).
