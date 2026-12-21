# Sightline XR release history

[Home](README.md) · [Upgrade instructions](docs/troubleshooting.md) · [Known coverage limits](docs/aircraft.md)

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
