# Your first flight

[Home](../README.md) / Setup · [Controls](controls.md) · [Aircraft](aircraft.md) · [Recovery](troubleshooting.md)

[Sightline XR 1.1.0 for Windows x64](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.1.0) includes Eyes and Head aim in one download. Already have Sightline? [Update with your settings intact](troubleshooting.md#updating-to-110).

## Before the headset goes on

- Use 64-bit Windows with DCS World and the [x64 .NET 10 Desktop Runtime](https://dotnet.microsoft.com/en-us/download/dotnet/10.0). Run DCS at least once to create a Saved Games profile.
- For **Head**, use a headset with OpenXR head tracking. Skip eye calibration. Head aim on Quest 3 and PICO 4 still needs confirmation in DCS. [Share your results](../SUPPORT.md).
- For **Eyes**, use a headset and OpenXR runtime supporting `XR_EXT_eye_gaze_interaction`. Enable eye tracking and its permissions in your headset software. Complete the headset’s own eye calibration first.
- You can assign controls with DCS closed. The optional VR ring and the two guided adjustment routines require a compatible Direct3D 11 presentation path.
- Back up your DCS settings. Close the simulator, launcher and any other eye-pointer tools before linking. If setup says it will pause another eye pointer, leave that tool installed so you can restore it later.

Review the [licence](../LICENSE.md). In the GitHub release, download the Windows ZIP and its `.sha256` file. To check the download, open PowerShell in the download folder and run this command.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\SightlineXR-1.1.0-win-x64.zip
```

Compare the entire hash with the release value. If they differ, stop and download again from the official release. Extract the whole ZIP into a new folder. Leave the DLLs, manifests and Lua file beside **Sightline.exe**. Launch the executable with your usual Windows account.

## Set up Sightline XR

![Sightline XR setup wizard with six steps from Welcome to Controls](../assets/welcome.png)

1. **Welcome** — Use the globe in the title bar to change the language, then choose **Get started**. To repeat setup later, select **Setup wizard** in the title bar.
2. **DCS folders** — Verify both paths. Use **Browse** or **Change** if detection picked a different installation. The game folder must contain both `bin\DCS.exe` and `Mods\aircraft`. Choose the Saved Games profile that contains `Config\options.lua`, usually `%USERPROFILE%\Saved Games\DCS`. Select the profile itself, one level above `Config`. Use **Scan again** after fixing a missing path.
3. **Aircraft** — Check installed modules, supported modules you could install and aircraft limited to free aim. This list is informational. DCS chooses the aircraft and seat in flight. [See the coverage table](aircraft.md).
4. **Integration** — Check the Saved Games profile. Keep an existing link if the profile is correct. Review both paths before confirming a profile change. **Set up later** lets you assign buttons offline and link from **Integration** when ready.
5. **Aim setup** — Choose **Eyes** for eye tracking or **Head** to aim by turning your head. For a new link, choose **Enable integration** and confirm with DCS and its launcher closed. If linked, choose **Open Controls**.
6. **Controls** — Assign **Sightline Pointer**, **Left click** and **Right click**. Check **Recenter** for a supported binding in green. Set it in [DCS Options → Controls → UI Layer](controls.md#vr-recenter). You can also [add wheel and calibration controls](controls.md) or assign **Toggle aim source** to switch in flight.

After linking, the **Manage link** shortcut disappears from Overview, including when DCS is closed. To check or restore a link, open **Integration** in the sidebar.

## What linking changes

| Location | Change |
| --- | --- |
| `%LOCALAPPDATA%\SightlineXR\Link` | Copies the OpenXR manifest and native bridge. Changed previous copies can be backed up here. |
| Windows user registry | Registers the OpenXR layer in `HKCU\SOFTWARE\Khronos\OpenXR\1\ApiLayers\Implicit`. The flight integration targets `DCS.exe`. |
| Selected Saved Games profile | Installs `Scripts\Hooks\SightlineXR.lua`. The hook passes simulation and camera state to the bridge. |
| `%LOCALAPPDATA%\SightlineXR\integration.json` | Records the hook, manifest, hook hash and any per-user OpenXR layer that Sightline pauses. Keep this file until restoration succeeds. |

The app reads selected cockpit and input metadata locally. It leaves the DCS installation and DCS input files unchanged. Linking does not change your selected OpenXR runtime. Avoid running another eye pointer or repairing a paused installation while linked.

## First check in VR

Keep Sightline running. Launch DCS in OpenXR VR, enable **Use Mouse** in DCS VR options and try a parked aircraft in single-player. Use a mapped seat such as the AH-64D pilot. Unpause the simulation and give the DCS window focus.

1. Recenter in DCS. Aim at a large, harmless cockpit control and tap **Sightline Pointer** once.
2. Watch the actual DCS cursor and hover response. The optional ring shows the intended point. If the two disagree, [check alignment](controls.md) before clicking.
3. Try a single click. Tap **Sightline Pointer** again to switch it off. The auto-off timer can also switch it off after 15 seconds without a snap.

If you bring the desktop app forward, the pointer switches off. Return focus to DCS and tap the button again. Review **Overview** and **Integration** for missing signals. [Troubleshoot or restore the previous setup](troubleshooting.md).
