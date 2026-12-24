# <img src="assets/pulse.png" width="38" align="center" alt=""> Sightline XR | DCS Edition

**Aim at a switch. Click it from your HOTAS.** Sightline XR snaps the DCS World VR cursor to nearby cockpit controls so you can press buttons and turn knobs without reaching for the mouse.

| Windows x64 | How to aim |
| --- | --- |
| **[1.0.0 · Stable](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.0.0)** | Aim with OpenXR eye tracking. This is the recommended release for eye tracking. |
| **[1.1.0 Beta 8 · Pre-release](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.1.0-beta.8)** | Aim with your head, even without eye tracking, or switch between Eyes and Head in flight. Requires the DCS integration from 1.0.0. |

[Free for personal use](LICENSE.md) · [11 supported modules](docs/aircraft.md) · [First flight](docs/getting-started.md) · [Controls](docs/controls.md) · [Release notes](CHANGELOG.md)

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

### Try 1.1.0 Beta 8

1. If you already linked DCS in [1.0.0](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.0.0), leave that link enabled. Otherwise follow steps 1–3 under **Stable 1.0.0** below and choose **Enable integration**. You can do this without eye tracking.
2. Close 1.0.0. Download **`SightlineXR-1.1.0-beta.8-win-x64.zip`** from the [Beta 8 release](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.1.0-beta.8), verify its SHA-256 checksum and extract it to a separate folder. Keep the 1.0.0 folder in place.
3. Launch **Sightline.exe** from the beta folder. For head tracking, select **Tuning → Aim source → Head**. Check your bindings under **Controls** before starting DCS. You can skip eye calibration in Head mode.

Beta 8 saves its settings separately. To return to stable, close Beta 8 and reopen 1.0.0. Leave the integration enabled when switching versions.

**Testing with a Quest 3 or PICO 4?** Head aim is still awaiting confirmation on these headsets. Please [share your results on GitHub](https://github.com/daniellegraham/SightlineXR/issues/new/choose), even if everything works. Include your headset, OpenXR runtime and whether you could aim, click and scroll in the cockpit.

### Stable 1.0.0

**1.0.0** · Windows x64 · OpenXR eye tracking · Free for personal, non-commercial use

Read the [proprietary freeware licence](LICENSE.md) before installing. If you accept it, open the [version 1.0.0 download page](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.0.0). Under **Assets**, choose **`SightlineXR-1.0.0-win-x64.zip`** for the Windows app. GitHub’s automatic source archives contain only the public repository files.

Both versions require DCS World, the [Microsoft .NET 10 Desktop Runtime for Windows x64](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) and an OpenXR headset and runtime. Flying with 1.0.0 requires eye tracking. You can set up buttons before putting on your headset.

1. Launch DCS once to create your Saved Games profile. Close DCS and its launcher.
2. Extract the entire ZIP to a permanent folder. Run **Sightline.exe** as your usual Windows user.
3. Confirm both DCS folders. Review your aircraft and choose **Enable integration** on step 4. You can also choose **Set up later** for offline mapping.
4. Assign **Sightline Pointer**, **Left click**, **Right click** and **Recenter**. Match Recenter to the DCS **UI Layer** assignment.
5. Keep Sightline open, start DCS in OpenXR VR with **Use Mouse** enabled and enter a parked aircraft. Tap **Sightline Pointer**. Check the DCS cursor over a button before clicking.

**Manage link** appears on Overview only until integration is complete. You can always open **Integration** from the sidebar.

Integration registers a per-user OpenXR layer and installs a hook in Saved Games. It leaves game installation files and DCS control bindings untouched. **Use Integration → Restore previous setup before moving or removing the app.** [See exactly what changes](docs/getting-started.md).

## 下载与安装

### 试用 1.1.0 Beta 8

1. 如果已在 [1.0.0 稳定版](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.0.0) 中启用 DCS 集成，请保持启用。首次使用时，请先完成下方稳定版的第 1 至 3 步，选择 **Enable integration**。这一步无需眼动追踪。
2. 关闭稳定版，从 [Beta 8 发布页](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.1.0-beta.8) 下载 **`SightlineXR-1.1.0-beta.8-win-x64.zip`**，核对 SHA-256 校验值后解压到单独的文件夹。请保留原来的稳定版文件夹。
3. 打开测试版的 **Sightline.exe**，在 **Tuning → Aim source** 中选择 **Head**（头部瞄准），再到 **Controls** 检查按键。头部瞄准无需眼动校准。

测试版单独保存设置。要切回稳定版，关闭测试版后重新打开 1.0.0 即可，无需解除集成。

**使用 Quest 3 或 PICO 4？** 这两款头显的兼容性还有待用户验证。欢迎[在 GitHub 上反馈](https://github.com/daniellegraham/SightlineXR/issues/new/choose)你的头显型号、OpenXR 运行时，以及能否在座舱内正常瞄准、点击和滚动。使用顺利也欢迎告诉我们。

### 稳定版 1.0.0

**1.0.0 版** · Windows x64 · OpenXR 眼动追踪 · 个人非商业用途免费 · [English setup guide](docs/getting-started.md)

安装前请先阅读[专有免费软件许可协议](LICENSE.md)。如果你同意协议条款，请打开 [1.0.0 版下载页](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.0.0)，在 **Assets** 下下载 **`SightlineXR-1.0.0-win-x64.zip`**。GitHub 自动生成的 **Source code** 压缩包只包含公开仓库中的文件，不含 Windows 应用程序。

你需要安装 DCS World 和 [Microsoft .NET 10 桌面运行时（Windows x64）](https://dotnet.microsoft.com/en-us/download/dotnet/10.0)。使用 1.0.0 飞行时，VR 头显和 OpenXR 运行环境都需要支持眼动追踪。戴上头显前就可以设置按键。

1. 首次使用时，先启动一次 DCS，让它在“保存的游戏”（Saved Games）中创建配置文件夹。然后关闭 DCS 和启动器。
2. 将 ZIP 压缩包完整解压到一个固定的文件夹，用你平时登录 Windows 的账户运行 **Sightline.exe**。
3. 确认 DCS 安装目录和“保存的游戏”中的 DCS 配置目录。核对机型后，在第 4 步选择 **Enable integration**（启用集成）。如果想先离线设置按键，可以选择 **Set up later**（稍后设置）。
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
| **Tuning** | Set snap radius, smoothing and pointer auto-off. Beta 8 also lets you adjust where Head aim points. |
| **Integration** | Use 1.0.0 to enable or restore integration. Review live diagnostics if the pointer stops responding. |

## Can I share it?

**Yes, you can make and monetize videos, tutorials, screenshots and streams.** Please share the project link when someone asks for a copy. The [licence](LICENSE.md) reserves modification, redistribution, resale and other commercial uses. Simulator footage and third-party materials have their own terms.

The DCS Edition is free for personal use. All features are included.

## Help and project information

- [Controls and calibration](docs/controls.md) · [Recovery and removal](docs/troubleshooting.md) · [Support](SUPPORT.md)
- [Release notes](CHANGELOG.md) · [Feedback](CONTRIBUTING.md) · [Community guidelines](CODE_OF_CONDUCT.md)
- [Privacy](PRIVACY.md) · [Security reports](SECURITY.md) · [Credits and third-party notices](NOTICE.md)

© 2026 [@daniellegraham](https://github.com/daniellegraham). Independent project. No simulator or hardware vendor endorses this application.
