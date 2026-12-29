# Sightline XR release history

[Home](README.md) · [Upgrade instructions](docs/troubleshooting.md#updating-to-110) · [Known coverage limits](docs/aircraft.md)

## 1.1.0 Stable

Changes since 1.0.0, including features introduced in the 1.1 betas.

### Eyes and Head aim

- **Head aim** — Aim by turning your head, even without eye tracking. Choose **Eyes** or **Head** during setup or in **Tuning**.
- **Adjustable pointer position** — Choose a fixed offset or let the pointer move progressively lower as you look down. With the default settings, tilting your head down 35° aims 55° below eye level.
- **Switch in flight** — Assign **Toggle aim source** to switch between Eyes and Head. If the other source is unavailable, Sightline keeps your current mode. Switching releases held clicks and stops scrolling.
- **Steady free aim** — Reduce pointer jitter between cockpit controls in Eyes mode.

### VR recenter and controls

- **One press recenters your view in DCS and realigns the Sightline XR pointer.** Sightline reads supported bindings from **DCS Options → Controls → UI Layer → recenter VR Headset**, including **LCtrl + Backspace** ([#1](https://github.com/daniellegraham/SightlineXR/issues/1)). You can use multiple devices. The Sightline **Recenter** row is read-only.
- **Held controller modifiers** — Hold a controller button, then press a key, another button or a hat direction. For example, hold **Button 5** on your throttle and press **Button 11** on your stick.
- **Binding status** — Supported recenter bindings appear in green and unsupported ones in amber. **Overview** and **Controls** show a warning only when every assigned recenter binding is unsupported.
- **Keyboard shortcuts** — All 11 editable actions accept shortcuts such as **Ctrl + Shift + K**, including **Calibrate**, **Toggle aim source**, **Free aim** and **Menu mode**. Sightline distinguishes left and right modifiers.

**Known limitations for VR recenter**

- Numpad Enter as a separate recenter binding.
- Keyboard modifiers combined with controller buttons or hats.
- Bindings that use the **Switches** section of the DCS **Modifiers** window. This limitation does not apply to physical toggle switches on your HOTAS.

### Cockpit snapping

- **AH-64D Apache** — Snap to an MPD button and glance at its on-screen label. The pointer stays on the button while you read.
- **OH-58D Kiowa** — Snap targets follow the pilot’s collective and disappear when the grip is hidden. Equipment-specific targets match the aircraft’s CMWS or ALQ-144 installation.
- **CH-47F Chinook** — The windshield wiper, cargo hook master, GEN 1, GEN 2, APU GEN and APU switches each have one snap target.

### Language and support

- **Seven interface languages** — Choose English, 简体中文, 繁體中文, Deutsch, Español, Français or Русский from the globe in the title bar. Sightline follows the Windows display language by default. You can switch during setup or while using the app without losing your place.
- **Optional support** — **Buy me a coffee** offers Ko-fi and 爱发电 (Afdian). Your browser opens only when you choose a provider. All DCS features remain free.

### Updating from 1.0.0 or a beta

1. Close Sightline XR, DCS and its launcher.
2. Extract the **entire ZIP** into a new folder and run **Sightline.exe**. Keep the old folder until you have checked the new version.
3. Check **Controls → Recenter**. If you need to change the binding, do so in the DCS **UI Layer**.
4. Keep your existing DCS link. If **Integration** shows the OH-58D upgrade notice, select **Restore previous setup**, then **Enable integration** in 1.1.0 to get live Kiowa equipment and collective tracking. Keep DCS and its launcher closed during this step.

**Your settings carry over.** On first launch, 1.1.0 copies the most recently saved valid profile from 1.0.0, Betas 1–9 or the 1.1 cockpit and keyboard previews. Your aim settings, calibration, tuning and bindings carry over except for the old manual Recenter assignment. Earlier profiles stay intact. All versions share the DCS link.

## 1.1.0 Beta 9 · Pre-release

- Added standalone installation, DCS linking and restoration without requiring 1.0.0.
- Imported earlier settings into a separate profile while reusing the shared DCS link.

## 1.1.0 Beta 8 · Pre-release

- **Head aim** — Aim at cockpit controls by turning your head, even without eye tracking. Adjust the pointer position to suit your seat. Bind **Toggle aim source** to switch between Eyes and Head in flight with one press.
- **Progressive vertical offset** — Reach lower panels with less head movement. The pointer stays level when you look straight ahead and gradually moves lower as you tilt your head down. With the default settings, tilt your head down **35°** to aim **55° below eye level**.
- **Steady free aim** — The pointer jitters less between controls in Eyes mode. In simulated tests, Steady free aim reduced stationary cursor error by **more than 50%**.
- **Apache improvement** — Snap to a softkey, then glance at its label on the screen. The pointer stays on the button so you can read the command before clicking.
- **Reliability** — If the other tracking source is unavailable, Sightline keeps your current mode. Switching releases held clicks and stops scrolling so those actions can’t carry over to a new control.

## 1.0.0

- New profiles start with all 11 controls unassigned. Choose your own inputs in **Controls**. Existing assignments are preserved.
- The sidebar starts with **Overview**. The Workspace heading has been removed.
- **Manage link** appears on Overview only when DCS integration is incomplete. Once linked, the shortcut stays hidden even with DCS closed. **Integration** remains available in the sidebar for diagnostics and restoration.

## 0.9.0 preview

**Integration is now part of setup.** After checking the DCS folders and reviewing aircraft, the wizard offers **Enable integration** before opening Controls. Users can keep the existing link for the same profile, confirm a profile move or choose **Set up later** and assign buttons offline.

- Existing users can reopen the wizard from the title bar. Verify the selected DCS and Saved Games paths before confirming a change.
- The separate **Integration** page still offers diagnostics and **Restore previous setup**.
- DCS control bindings remain read-only. The coffee button still has no payment destination.

### Known limits

Eye tracking depends on the active OpenXR runtime, permissions and headset. The optional ring and guided alignment depend on D3D11 support. A supported map may omit moving or guarded controls. Some servers restrict access to aircraft data. Check the [seat-by-seat coverage](docs/aircraft.md) before reporting a missing target.

## Earlier development previews

| Version | Milestone |
| --- | --- |
| 0.8.0 | VR recenter comparison with the DCS UI Layer and guidance for resolving conflicts in DCS. |
| 0.7.0 | Expandable DCS assignment matches across readable aircraft, seat and global profiles. |
| 0.6.0 | Guided setup and custom window styling. |
| 0.5.0 | Sightline Pointer naming and a supported-but-uninstalled aircraft group. |
| 0.3.0–0.4.0 | Expanded aircraft coverage, module browsing and configurable pointer auto-off. |
| 0.1.0–0.2.0 | Initial offline mapping, eye aiming, mouse actions and Apache and Huey pointer work. |

This history describes development milestones. The terms included with each distributed version apply to that version.
