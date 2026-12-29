# Controls and calibration

[Home](../README.md) / [First flight](getting-started.md) · Controls · [Aircraft](aircraft.md) · [Recovery](troubleshooting.md)

## Map before flying

The 11 editable actions start unassigned on a fresh installation. The read-only **Recenter** row shows your [DCS bindings](#vr-recenter).

Go to **Tuning → Aim source** and choose **Eyes** (the default) or **Head**. Head aim uses OpenXR head tracking. Adjust the pointer to suit your seat. With **Progressive vertical offset** enabled, the vertical adjustment grows from zero at eye level to its maximum as you tilt your head down 35°. Turn it off for a fixed offset.

Open **Controls** with the headset off. Choose **Assign** and press a key, joystick button or hat direction. For a shortcut, hold one or more modifiers before pressing the main key. For example, hold **Ctrl + Shift** and press **K**. Left and right modifiers are distinct. Press **Esc** to cancel. If a switch on a different panel keeps being recorded, change **All controllers** to the device you want. Keyboard input is still available. The input monitor shows recent presses. Changes save automatically. **×** clears only the Sightline assignment.

![Controls in 1.1.0 showing a VR recenter shortcut read from the DCS UI Layer](../assets/controls.png)

Start with **Sightline Pointer**, **Left click** and **Right click**.

| Action | How to use it |
| --- | --- |
| Sightline Pointer | Tap to turn the pointer on or off. With **Hold for temporary aim** enabled, hold for at least 0.4 seconds for momentary aiming. |
| Left click / Right click | Press once or hold. Opposite directions of the same hat can be used independently. |
| Middle click | Simulate pressing the mouse wheel. |
| Wheel up / Wheel down | Press for one step. Hold to repeat when repeat is enabled. |
| Recenter | Press a supported DCS binding to recenter your view and realign the pointer. |
| Calibrate | In Eyes mode, start the guided eye-response check with one button. |
| Align pointer | Match the simulator cursor to seven ring positions using the physical mouse. |
| Toggle aim source | Press to switch between Eyes and Head. If the other tracking source is unavailable, your current mode stays active. |
| Free aim | Hold to bypass snapping temporarily. |
| Menu mode | Hold to use menu projection for an in-flight panel. |

The five mouse actions require an active pointer and a fresh valid target. The app retains the target during a gesture. Looking far away stops wheel repeat. After a tracking interruption, release any held click and press again once the cursor is back.

## Avoid conflicting commands

Open **Controls** or select **Refresh** to check readable aircraft, seat and global profiles, including aircraft without a snap map. Expand the match count next to an assignment to see the commands, devices, modifiers and sources. Amber highlights possible conflicts or recenter problems. Blue marks combinations that need a modifier.

The scanner uses saved changes, matching device presets and readable defaults. It does not execute scripts or edit bindings. **0 found** means no match was found in the readable data. **Unchecked** means the check could not be made. Generated commands, aliases, localized names, unusual layouts and custom modifiers can escape detection. Saved profiles may outlive a module.

- **To keep a DCS command**, assign a different Sightline input.
- **To change a DCS command**, first note the shortcuts you want to keep. In DCS **Options → Controls**, choose the listed profile, command and device. **Clear combo** can remove every shortcut in the cell. Add back any you still need, save in DCS and select **Refresh** in Sightline.

## VR recenter

If your view is off-center, the pointer may miss cockpit controls. Assign **recenter VR Headset** in **DCS Options → Controls → UI Layer**, then save. Open **Controls** in Sightline and select **Refresh** to see the change immediately. You can use any supported binding across multiple devices.

- **Green** means the binding can recenter DCS and realign Sightline together. For example, hold **LCtrl** and press **Backspace** if you assigned that shortcut in DCS.
- **Amber** marks a binding that Sightline cannot follow. If every assignment is amber, add a supported one in DCS. [Check the recenter limits](../CHANGELOG.md).
- For a held controller modifier, add a button under **Modifiers** in the DCS Modifiers window. For example, hold throttle Button 5 and press stick Button 11. The **Switches** section creates a toggle that Sightline cannot follow.

Recenter takes priority over another Sightline action using the same shortcut. A saved binding can remain visible while its controller is disconnected.

## Tune one symptom at a time

For Eyes mode, start with the headset’s calibration and a centered view. If targeting works, leave the corrections alone. Both guided routines need the VR overlay and suspend automatic mouse movement. Tap **Sightline Pointer** to cancel. Failed validation keeps your previous values.

| Symptom | First adjustment |
| --- | --- |
| The ring consistently picks a neighboring control | Check headset fit, seat and recentering. Tap **Calibrate** and follow seven green dots with your eyes. Five fit the response and two check it. |
| The ring is correct but the DCS cross misses | In an unpaused cockpit, press **Align pointer**. Keep your head still, move the physical mouse until the DCS cross covers the ring and press the same button again. Repeat for all seven positions. Verify afterward because this assumes that DCS and Windows cursor positions correspond. |
| The pointer jumps to adjacent switches | Reduce snap radius. Increase smoothing in small steps if the target jitters. |
| You only want mapped targets | Enable **Snap to nearby controls** and **Mapped controls only**. Hold **Free aim** when you need a different surface. |
| The cursor trails a moving view | Adjust **Movement lead**. Zero uses the submitted view. |
| Only menus are offset | Face forward, recenter in DCS and adjust **Menu gain**. |

### Two different 15-second behaviors

**Tuning → Pointer auto-off** defaults to 15 consecutive seconds without a snap in a mapped cockpit. Each snap clears the countdown. Change **Time without a snap** from 1 to 300 seconds or disable auto-off. Menus, manual free aim, gestures, calibration, seat changes and interruptions reset the timer. It stays inactive when snapping is off or a map is unavailable.

**Interruption recovery** is separate. If VR frames, VR focus or a bound input device briefly drop out, mouse output stops. The app can retain the toggle for up to 15 seconds while DCS is still the foreground application. Switching desktop windows, restarting DCS or a longer interruption turns the pointer off. Refocus DCS and tap **Sightline Pointer** to restart.
