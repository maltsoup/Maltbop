# Maltbop

[<img src="/static/icon.png" width="160" align="right" alt="Maltbop">](https://github.com/maltsoup/Maltbop)

Maltbop is a custom Discord desktop client with [MaltCord](https://github.com/maltsoup/MaltCord) preinstalled. It is a fork of [Equibop](https://github.com/Equicord/Equibop), which is a fork of [Vesktop](https://github.com/Vencord/Vesktop).

**Main features**

- MaltCord preinstalled and updated from MaltCord releases
- More lightweight and faster than the official Discord app
- Linux screenshare with sound and Wayland support
- Better privacy, since Discord has no access to your system
- Tray customization with voice detection and notification badges
- Command-line flags to toggle microphone and deafen status on Linux

## Download

Grab an installer from the [Releases](https://github.com/maltsoup/Maltbop/releases) page.

- **Windows:** `Maltbop-Setup-<version>.exe` or the portable `.zip`
- **Linux:** `.AppImage`, `.deb`, `.rpm`, or `.tar.gz`
- **macOS:** `.dmg` or `.zip` (unsigned, so Gatekeeper will warn)

> [!NOTE]
> Builds are not code-signed. Windows SmartScreen and macOS Gatekeeper will show a warning. On macOS, right-click the app and choose Open the first time.

## Arguments

| Flag                           | Description                                 |
| ------------------------------ | ------------------------------------------- |
| `--ozone-platform=wayland`     | Force native Wayland                        |
| `--ozone-platform=x11`         | Force XWayland                              |
| `--no-sandbox`                 | Disable Chromium sandbox (use with caution) |
| `--force_high_performance_gpu` | Prefer discrete GPU                         |
| `--start-minimized`            | Launch minimized to tray                    |
| `--toggle-mic`                 | Toggle mic (bind to shortcuts)              |
| `--toggle-deafen`              | Toggle deafen (bind to shortcuts)           |
| `--toggle-vad`                 | Toggle Voice Activity Detection             |

### Persistent flags

Add flags to `${XDG_CONFIG_HOME}/maltbop-flags.conf`, one per line. Lines starting with `#` are comments.

## Building from source

You need [Git](https://git-scm.com/downloads) and [Bun](https://bun.sh).

```sh
git clone https://github.com/maltsoup/Maltbop
cd Maltbop

bun install

# Run without packaging
bun start

# Package for your current OS
bun package

# Package to a directory only
bun package:dir
```

Packaged builds are written to `dist/`.

### Building libvesktop from source

libvesktop is the small C++ helper Maltbop uses on Linux to emit D-Bus events. Prebuilt binaries for x64 and arm64 are used by default.

1. Install the build dependencies:
    - Debian/Ubuntu: `apt install build-essential python3 curl pkg-config libglib2.0-dev`
    - Fedora: `dnf install @c-development @development-tools python3 curl pkgconf-pkg-config glib2-devel`
2. Run `bun buildLibVesktop`
3. Build Maltbop again. Your local libvesktop will be used.

## Credits

Maltbop would not exist without these projects:

- [Vesktop](https://github.com/Vencord/Vesktop) and [Vencord](https://github.com/Vencord/Vencord)
- [Equibop](https://github.com/Equicord/Equibop) and [Equicord](https://github.com/Equicord/Equicord)
- [TestCord](https://codeberg.org/Testcord/TestCord)
- [MaltCord](https://github.com/maltsoup/MaltCord)

All upstream projects are licensed under the GNU General Public License v3.0. See [LICENSE](./LICENSE).
