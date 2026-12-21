---
title: Install Apertrust
description: Download and install Apertrust on macOS, Windows, Linux or an Android tablet, then get the sample photos.
sidebar:
  order: 1
---

Download Apertrust from the [download page](https://apertrust.org/download/), which offers the file for your system. Every file is also in the [latest release](https://github.com/apertrust/apertrust/releases/latest) on GitHub, where each file's name ends with the system and processor it is for.

The packages aren't signed with a developer's certificate yet, so each system warns you the first time you open one. Each section below says how to open it anyway.

Apertrust processes photos on the graphics card. Without one, it runs on a software one, which works but is much slower.

## macOS {#macos}

macOS 11 or later.

1. Download the disk image for your Mac: `macos-arm64.dmg` for Apple silicon, `macos-x86_64.dmg` for Intel.
2. Before you open it, remove the download's quarantine in Terminal:

   ```sh
   xattr -d com.apple.quarantine ~/Downloads/apertrust*.dmg
   ```

3. Open the disk image and drag **Apertrust** into Applications.
4. Open Apertrust from Applications.

If you'd rather not use Terminal, open it once, then choose **Open Anyway** in System Settings › Privacy & Security. On macOS 14 and earlier, <kbd>Ctrl</kbd>-click the app and choose **Open**.

## Windows {#windows}

64-bit Windows, on x64 or Arm.

1. Download the installer: `windows-x64-setup.exe`, or `windows-arm64-setup.exe` for Windows on Arm.
2. Open it. When Windows says "Windows protected your PC", choose **More info**, then **Run anyway**.
3. It installs for you alone, with no administrator's password. Open **Apertrust** from the Start menu.

Where Smart App Control is on, Windows 11 blocks the installer and offers no Run anyway.

## Linux {#linux}

x86_64 or Arm, with Vulkan: Ubuntu 22.04 or Debian 12 and later, Fedora, openSUSE, or RHEL 10.

1. Download the package for your system, then install it:
   - Debian and Ubuntu: `sudo apt install ~/Downloads/apertrust*-linux-amd64.deb` (`arm64` on Arm).
   - Fedora and RHEL: `sudo dnf install ~/Downloads/apertrust*-linux-x86_64.rpm` (`aarch64` on Arm).
   - openSUSE: `sudo zypper install --allow-unsigned-rpm ~/Downloads/apertrust*-linux-x86_64.rpm`.
   - Any other: download the `.AppImage`, then make it executable with `chmod +x` and run it.
2. Open **Apertrust** from your applications.

On a Mac or Linux you can also install or update it with one command, which downloads the right package and checks it:

```sh
curl -fsSL https://apertrust.org/install.sh | bash
```

## Android, experimental {#android}

An Android tablet with an arm64 processor, Android 11 or later, Vulkan 1.1 and at least 7 GB of memory. The app is experimental: expect more rough edges than on a computer. It doesn't run on phones.

1. On the tablet, download `apertrust-…-android-arm64.apk` from the [download page](https://apertrust.org/download/#other), or from the [latest release](https://github.com/apertrust/apertrust/releases/latest) on GitHub.
2. Open it. If Android asks, allow your browser or Files app to install unknown apps, then choose **Install**.
3. Open **Apertrust**. Its first window asks for access to all files, so it can open your photos where they are: choose to allow it on the screen Android shows.

## Try the nightly build {#nightly}

**Apertrust Nightly** is a development build, made each night from the latest code. It is untested, so expect rough edges. It installs beside Apertrust, with its own name and settings, so you can keep both.

Download it from the [nightly release](https://github.com/apertrust/apertrust/releases/tag/nightly), where each file's name starts with `apertrust-nightly-`, and install it as above. On a Mac or Linux, the one command takes `--nightly`:

```sh
curl -fsSL https://apertrust.org/install.sh | bash -s -- --nightly
```

## Get the sample photos {#sample-photos}

The Guide's examples use a set of sample photos, so you can follow along on the same files.

1. Choose **Help › Get Sample Photos…**. On a Mac, Help is in the menu bar. On Windows and Linux, it is under the Menu button at the start of the Toolbar. The window Apertrust shows the first time has no Toolbar, so open a folder first with **Open Folder…**, your Pictures folder for one.
2. Apertrust asks first, with their size, about 330 MB, and the folder they go into: Apertrust Sample Photos, in your Pictures folder. Choose **Get Photos**.
3. When the download ends, the folder opens in the [Browser](../../browser/).

Next, make [your first edit](../first-edit/).
