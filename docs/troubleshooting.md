# Troubleshooting and removal

[Home](../README.md) / [First flight](getting-started.md) · [Controls](controls.md) · [Aircraft](aircraft.md) · Recovery

Without eye tracking, select **Tuning → Aim source → Head** and skip the eye tracking checks. [Upgrading to 1.1.0?](#updating-to-110)

## Find the first missing signal

Check **Overview** and **Integration → Live diagnostics** in order. When you return to DCS after checking the desktop window, focus DCS and tap **Sightline Pointer** again.

| What you see | What to try |
| --- | --- |
| Sightline will not start | Extract the full Windows ZIP. Keep the supplied files together. Check for the [.NET 10 Desktop Runtime for Windows x64](https://dotnet.microsoft.com/en-us/download/dotnet/10.0). |
| Unable to find DCS | Choose the game root above `bin` and `Mods`. For Saved Games choose the active profile above `Config`. Launch DCS once to generate missing settings. |
| A hook already exists or the link needs review | Check for an older installation and use its **Restore previous setup** first. Preserve unknown hooks and the integration receipt. Avoid overwriting them. |
| DCS is running but no VR frames arrive | The process, configured runtime and live session are separate. Verify **Linked for next launch**, then restart DCS in OpenXR VR with Sightline running. Close competing pointer tools. |
| Frames arrive but tracking is unavailable | Verify headset tracking. For Eyes, check runtime permission and support for `XR_EXT_eye_gaze_interaction`. Give the DCS window focus and keep the headset awake. |
| Tracking works but there is no visible ring | Check the VR marker setting and the D3D11 overlay path. Look for the actual DCS cursor. A missing marker alone does not establish that tracking failed. |
| No snap in the cockpit | Unpause, check the seat, map status and **Snap to nearby controls**. Release **Free aim** and **Menu mode**. Wait for fresh camera data after changing seats. Some servers restrict ownship export. Try single-player. |
| The ring and cursor disagree | Recenter and verify **Use Mouse** in DCS VR settings. See [Calibrate and Align pointer](controls.md) for the two different corrections. |
| The pointer stops or a hold ends | Check **Last interruption**, controller connection and the [two timers](controls.md). Release all inputs. Refocus DCS and try a fresh press. |
| A button has two effects | Expand its match count on **Controls**. Change a binding in the appropriate application, then refresh. Sightline never clears a DCS assignment for you. |

## If DCS stops launching

1. Close the launcher and simulator. Open Sightline and choose **Integration → Restore previous setup**. Restart DCS without linking again.
2. If Restore reports a changed hook, preserve a copy of **only** `Scripts\Hooks\SightlineXR.lua` from the selected Saved Games profile outside the Hooks folder. Move that specific file out of Hooks, then retry Restore. Leave other hooks and registry entries alone.
3. For a temporary diagnostic launch, the Sightline OpenXR manifest supports the environment variable `SIGHTLINE_DISABLE=1`. It must be set in the environment inherited by the newly started simulator. An already running Steam client may not pass it on. This affects the layer only. The Saved Games hook and integration receipt remain.
4. If the receipt is missing or verification fails, keep the remaining files and [ask for help](../SUPPORT.md) before deleting anything.

## Updating to 1.1.0

1. Close Sightline XR, DCS and its launcher. [Download and verify the 1.1.0 Windows ZIP](getting-started.md#before-the-headset-goes-on).
2. Extract the **entire ZIP into a new folder**. Keep the previous folder until you have checked the new version. Replacing only the executable leaves old libraries in place.
3. Run **Sightline.exe** and check your [recenter bindings](controls.md#vr-recenter). Recenter now follows DCS. Your old manual assignment is ignored.

On first launch, Sightline copies your most recently saved valid profile from 1.0.0 or a 1.1 beta or preview into `%LOCALAPPDATA%\SightlineXR\options-1.1.json`. Earlier profiles stay intact. Extracting to a different folder does not reset your settings.

**Keep your existing DCS link.** If **Integration** shows the OH-58D upgrade notice, close DCS and its launcher. In 1.1.0, choose **Restore previous setup**, then **Enable integration** for live equipment and collective tracking. All versions share the link.

## Switch profile or uninstall

- **Switch profiles** — With DCS closed, reopen **Setup wizard**, choose the other Saved Games profile and confirm both paths at **Integration**. If a link needs repair, restore it before changing profiles.
- **Remove integration for all versions** — Close DCS and its launcher. Choose **Integration → Restore previous setup**. This unregisters Sightline, re-enables any per-user OpenXR layer that Sightline paused and removes the unchanged Sightline hook. Check that Restore finished before proceeding.
- **Remove an older copy** — If you still use Sightline, leave integration enabled. Close the old copy and remove only its extracted app folder.
- **Remove all versions** — After successful restoration, exit Sightline and remove the extracted application folder. To erase local settings, calibration, logs, imported maps and inactive link files, separately remove `%LOCALAPPDATA%\SightlineXR` if you no longer need them. Keep any backups you intend to reuse. Leave your DCS installation, Saved Games profile and shared .NET runtime in place.

See [Privacy](../PRIVACY.md) for the local file inventory. Do not attach a whole data folder to a support request.
