# <img src="assets/pulse.png" width="38" align="center" alt=""> Sightline XR | DCS Edition

**Look at a switch. Click it from your HOTAS.** Sightline XR uses eye tracking to aim the cursor in DCS World VR. It snaps to nearby cockpit controls so you can press buttons and turn knobs without reaching for the mouse.

**[Download for Windows x64](https://github.com/daniellegraham/SightlineXR/releases/latest)** · **[▶ Watch on YouTube](https://youtu.be/4yf47vbfIeY)** · [Free for personal use](LICENSE.md) · [11 supported modules](docs/aircraft.md) · [First flight](docs/getting-started.md) · [Controls](docs/controls.md)

### **▶ Click the image to watch the video on YouTube**

[![Watch the Sightline XR demo on YouTube. Aim with your eyes and operate the AH-64D Apache cockpit with your HOTAS in DCS World VR.](assets/sightline-xr-demo.jpg)](https://youtu.be/4yf47vbfIeY)

## Supported aircraft

Preview your cockpit before you fly. In **Cockpit**, choose an aircraft and seat, zoom in and hover over a dot to see which control the pointer selects. In flight, Sightline follows your aircraft and seat automatically.

![Sightline XR Cockpit page with all 11 supported modules beside the AH-64D Apache pilot map. Blue dots mark switches and keys, amber dots mark rotary controls, and a green ring highlights the right display’s brightness knob.](assets/apache-pilot.png)

**AH-64D Apache · Pilot seat** — The green ring marks the right display’s brightness knob, one of **206 mapped controls**. Select **CPG** in Sightline to explore the copilot/gunner’s 205 controls.

- **Helicopters** — AH-64D Apache, CH-47F Chinook, Ka-50 Black Shark 2 and 3, OH-58D Kiowa and UH-1H Huey.
- **Fixed-wing aircraft** — A-10C, A-10C II, F-16C Viper, F/A-18C Hornet and TF-51D Mustang.

[Compare mapped seats, control counts and VR test coverage](docs/aircraft.md)

## Download

**Version 1.0.0** · Windows x64 · OpenXR eye tracking · Free for personal, non-commercial use

Read the [proprietary freeware licence](LICENSE.md) before installing. If you accept it, open the [version 1.0.0 download page](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.0.0). Under **Assets**, choose **`SightlineXR-1.0.0-win-x64.zip`** for the Windows app. GitHub’s automatic source archives contain only the public repository files.

You’ll need DCS World, the [Microsoft .NET 10 Desktop Runtime for Windows x64](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) and an OpenXR headset and runtime that expose eye tracking. You can set up buttons before putting on your headset.

1. Launch DCS once to create your Saved Games profile. Close DCS and its launcher.
2. Extract the entire ZIP to a permanent folder. Run **Sightline.exe** as your usual Windows user.
3. Confirm both DCS folders in the setup wizard. Review your aircraft and choose **Enable integration** on step 4. You can also choose **Set up later** for offline mapping.
4. Assign **Sightline Pointer**, **Left click**, **Right click** and **Recenter**. Match Recenter to the DCS **UI Layer** assignment.
5. Keep Sightline open, start DCS in OpenXR VR with **Use Mouse** enabled and enter a parked aircraft. Tap **Sightline Pointer**. Check the DCS cursor over a button before clicking.

**Manage link** appears on Overview only until integration is complete. You can always open **Integration** from the sidebar.

Integration registers a per-user OpenXR layer and installs a hook in Saved Games. It leaves game installation files and DCS control bindings untouched. **Use Integration → Restore previous setup before moving or removing the app.** [See exactly what changes](docs/getting-started.md).

## 下载与安装

**1.0.0 版** · Windows x64 · OpenXR 眼动追踪 · 个人非商业用途免费 · [English setup guide](docs/getting-started.md)

安装前请先阅读[专有免费软件许可协议](LICENSE.md)。如果你同意协议条款，请打开 [1.0.0 版下载页](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.0.0)，在 **Assets** 下下载 **`SightlineXR-1.0.0-win-x64.zip`**。GitHub 自动生成的 **Source code** 压缩包只包含公开仓库中的文件，不含 Windows 应用程序。

你需要安装 DCS World 和 [Microsoft .NET 10 桌面运行时（Windows x64）](https://dotnet.microsoft.com/en-us/download/dotnet/10.0)。VR 头显和 OpenXR 运行环境都需要支持眼动追踪。戴上头显前就可以设置按键。

1. 首次使用时，先启动一次 DCS，让它在“保存的游戏”（Saved Games）中创建配置文件夹。然后关闭 DCS 和启动器。
2. 将 ZIP 压缩包完整解压到一个固定的文件夹，用你平时登录 Windows 的账户运行 **Sightline.exe**。
3. 在设置向导中确认 DCS 安装目录和“保存的游戏”中的 DCS 配置目录。核对机型后，在第 4 步选择 **Enable integration**（启用集成）。如果想先离线设置按键，可以选择 **Set up later**（稍后设置）。
4. 为 **Sightline Pointer**（眼动指针开关）、**Left click**（左键）、**Right click**（右键）和 **Recenter**（视角回正）绑定按键。**Recenter** 要与 DCS 的 **UI Layer** 中 **recenter VR Headset** 的按键保持一致。
5. 保持 Sightline 运行，在 DCS 的 VR 设置中勾选 **Use Mouse**（使用鼠标），以 OpenXR VR 模式启动 DCS。先进入一架停在地面的飞机，轻按 **Sightline Pointer**，看向座舱里的一个按钮。确认 DCS 光标落在目标按钮上后再点击。

完成集成后，**Overview**（概览）页面上的 **Manage link**（管理连接）快捷入口会消失。你随时可以从侧边栏打开 **Integration**（集成）页面。

启用集成后，Sightline 会为当前 Windows 用户注册一个 OpenXR 层，并在“保存的游戏”目录中安装一个钩子脚本。DCS 的游戏安装文件和按键绑定均保持不变。**移动或删除 Sightline 前，请先在 Integration 页面选择 Restore previous setup（恢复原有设置）。** [查看集成会更改哪些内容](docs/getting-started.md#what-linking-changes)

☕ **[送我一杯Luckin](https://ifdian.net/a/sightlineXL)**

## What you can do

| In Sightline XR | What to try |
| --- | --- |
| **Overview** | Check the DCS process, configured OpenXR runtime, live VR session, tracking and cockpit alignment separately. |
| **Controls** | Assign keyboard keys, joystick buttons and hat directions offline. Check DCS matches across profiles, including seats and global commands. |
| **Cockpit** | Review 11 supported module entries, inspect available seats and try snapping on the map. [See which seats have been flown in VR](docs/aircraft.md). |
| **Tuning** | Set snap radius, smoothing and pointer auto-off. The default is 15 seconds without a snap in a mapped cockpit. |
| **Integration** | Link, verify or restore the local setup. Review live diagnostics if the pointer stops responding. |

## Can I share it?

**Yes, you can make and monetize videos, tutorials, screenshots and streams.** Please share the project link when someone asks for a copy. The [licence](LICENSE.md) reserves modification, redistribution, resale and other commercial uses. Simulator footage and third-party materials have their own terms.

The DCS Edition is free for personal use. All features are included.

## Help and project information

- [Controls and calibration](docs/controls.md) · [Recovery and removal](docs/troubleshooting.md) · [Support](SUPPORT.md)
- [Release notes](CHANGELOG.md) · [Feedback](CONTRIBUTING.md) · [Community guidelines](CODE_OF_CONDUCT.md)
- [Privacy](PRIVACY.md) · [Security reports](SECURITY.md) · [Credits and third-party notices](NOTICE.md)

© 2026 [@daniellegraham](https://github.com/daniellegraham). Independent project. No simulator or hardware vendor endorses this application.
