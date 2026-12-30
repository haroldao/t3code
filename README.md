<p align="center">
  <a href="https://t3.codes">
    <img src="./assets/prod/t3-black-web-icon-192x192.png" width="80" height="80" alt="T3 Code logo" />
  </a>
</p>

<h1 align="center">T3 Code</h1>

<p align="center">The open-source control plane for coding agents.</p>

<p align="center">
  <a href="https://t3.codes/download"><strong>Download</strong></a> ·
  <a href="https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824">iOS</a> ·
  <a href="https://play.google.com/store/apps/details?id=com.t3tools.t3code">Android</a> ·
  <a href="https://app.t3.codes">Web</a> ·
  <a href="./docs/README.md">Docs</a> ·
  <a href="https://discord.gg/jn4EGJjrvv">Discord</a>
</p>

T3 Code runs the coding agents on your machine and gives them one fast interface. Start a thread at your desk, then approve the next step from your phone.

It works with Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, GitHub Copilot, and any [ACP](./docs/user/providers-acp.md) agent. If an agent is set up on your computer, T3 Code can control it.

## What's new in this fork

### Latest changes

<table>
  <tbody>
    <tr>
      <td colspan="2"><strong>Status tabs under the search bar</strong> · Five tabs filter the sidebar, each with a live count. From left to right:
        <ul>
          <li><strong>All</strong>: every chat. This tab opens by default.</li>
          <li><strong>Active</strong>: open chats that are not running.</li>
          <li><strong>Working</strong>: chats that are running or starting.</li>
          <li><strong>Snoozed</strong>: chats hidden until later.</li>
          <li><strong>Settled</strong>: chats you have finished with.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td colspan="2" align="center"><a href="./.github/readme/sidebar-toolbar.png"><img src="./.github/readme/sidebar-toolbar.png" width="414" alt="The search field with the menu and new thread buttons, above the All, Active, Working, Snoozed, and Settled filters" /></a></td>
    </tr>
    <tr>
      <td colspan="2"><strong>Group by status</strong> · Open the menu beside the search field and turn on <strong>Group by status</strong>. Chats are then listed under Asking, Working, Review, and Settled instead of by project.</td>
    </tr>
    <tr>
      <td width="50%" valign="top"><a href="./.github/readme/status-groups.png"><img src="./.github/readme/status-groups.png" alt="Two chats under Asking and one under Working, with their sub-chats open" /></a></td>
      <td width="50%" valign="top"><a href="./.github/readme/status-groups-review.png"><img src="./.github/readme/status-groups-review.png" alt="Asking and Working are closed, and finished chats are listed under Review and Settled" /></a></td>
    </tr>
    <tr>
      <td colspan="2"><strong>Sub-chat trees</strong> · Lines connect each sub-chat to its parent, and a green check on the branch marks finished work. Ctrl-click any open arrow to close every tree at once. Ctrl-click a closed one to reopen them all.</td>
    </tr>
    <tr>
      <td width="50%" valign="top"><a href="./.github/readme/trees-open.png"><img src="./.github/readme/trees-open.png" alt="Sub-chats and their own sub-chats connected by lines, with green checks on two finished tasks" /></a></td>
      <td width="50%" valign="top"><a href="./.github/readme/trees-closed.png"><img src="./.github/readme/trees-closed.png" alt="The same sidebar after a Ctrl-click, with every tree closed" /></a></td>
    </tr>
    <tr>
      <td colspan="2"><strong>Title bar and corners</strong> · The T3 Code wordmark is gone, and the back and forward arrows moved to the right. The search field, buttons, and tabs share the same squarer corners.</td>
    </tr>
    <tr>
      <td colspan="2"><strong>Stop and Send</strong> · Both buttons now have squarer corners to match the composer. The permissions button is gone from the row below. Change permissions from the model menu.</td>
    </tr>
    <tr>
      <td colspan="2" align="center"><a href="./.github/readme/composer-stop.png"><img src="./.github/readme/composer-stop.png" width="760" alt="The composer while an agent works, with a square-cornered red stop button and the model in the row below" /></a></td>
    </tr>
  </tbody>
</table>

### Before and after

<table>
  <thead>
    <tr>
      <th width="50%">Before</th>
      <th width="50%">After</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colspan="2"><strong>Project sidebar</strong> · Expand a conversation to open its sub-chats, drawn as a tree with a check on finished work.</td>
    </tr>
    <tr>
      <td><a href="./.github/readme/sidebar-before.png"><img src="./.github/readme/sidebar-before.png" alt="The checkout review appears as a single row in the Storefront project" /></a></td>
      <td><a href="./.github/readme/sidebar-after.png"><img src="./.github/readme/sidebar-after.png" alt="Sub-chats branch from two expanded conversations, with a green check on each finished task" /></a></td>
    </tr>
    <tr>
      <td colspan="2"><strong>Desktop composer</strong> · Attach, dictate, and send beside the prompt. The branch and model stay visible below, and permissions are in the model menu.</td>
    </tr>
    <tr>
      <td><a href="./.github/readme/composer-before.png"><img src="./.github/readme/composer-before.png" alt="A two-line draft with attachment, model, voice, and send controls along the bottom" /></a></td>
      <td><a href="./.github/readme/composer.png"><img src="./.github/readme/composer.png" alt="The same draft with actions beside the text and a separate row for workspace and model settings" /></a></td>
    </tr>
    <tr>
      <td colspan="2"><strong>Panel tabs</strong> · On narrow screens, the first tab now sits beside the sidebar button.</td>
    </tr>
    <tr>
      <td><a href="./.github/readme/panel-tabs-before.png"><img src="./.github/readme/panel-tabs-before.png" alt="The sidebar button overlaps the Files icon in the maximized panel" /></a></td>
      <td><a href="./.github/readme/panel-tabs.png"><img src="./.github/readme/panel-tabs.png" alt="The Files and Browser tabs sit to the right of the sidebar button" /></a></td>
    </tr>
  </tbody>
</table>

### Try the layout

The [desktop app](#desktop-app) can load this layout from a standalone folder. Once it works, you can remove the source checkout. The screenshots use sample conversations and a custom dark theme. The layout keeps your current theme and icons.

#### 1. Build the frontend

Install Git and [Vite+](./docs/operations/00_development.md#first-checkout). On macOS or Linux, start in the directory where you want to keep the source.

```sh
git clone --filter=blob:none https://github.com/haroldao/t3code.git t3code-layout
cd t3code-layout
```

Check **About T3 Code** before building. For **v0.1.18**, run `git switch --detach b837d9324e05885fdebbf2bd4d85469a6def8370` to reproduce the [tested layout](https://github.com/haroldao/t3code/commit/b837d9324e05885fdebbf2bd4d85469a6def8370). For **v0.1.17**, use the [previous layout](https://github.com/haroldao/t3code/commit/9e98fd012c7fbcbe7161926ae3fe1361c1bda9cc) instead: `git switch --detach 9e98fd012c7fbcbe7161926ae3fe1361c1bda9cc`. For other versions, [check compatibility](./docs/user/custom-frontends.md#keep-your-fork-up-to-date) before using the latest code.

```sh
vp i
(cd apps/web && vp build)
```

#### 2. Install a standalone copy

From the checkout root, copy the entire build, including hidden files. The commands print the full path only after the copy matches the build. If the destination already exists, choose a fresh folder name in the first line.

```sh
target="$HOME/.t3/custom-frontend"
test -f apps/web/dist/index.html &&
  mkdir -p "$HOME/.t3" &&
  mkdir "$target" &&
  cp -R apps/web/dist/. "$target/" &&
  diff -qr apps/web/dist "$target" &&
  printf '%s\n' "$target"
```

1. Save unsent work. In T3 Code, open **View → Use Custom Frontend…** and paste the printed path.
2. Choose **Trust and Use** only if you trust the build. It runs with the desktop app’s permissions and can access your conversations and run commands.
3. After the window reloads, enable **Settings → Labs → Boring sidebar (group by project)**. Leave **Two-line folder rows** off for compact rows. Open a conversation with subagents to see its nested chats.

The five tabs below Search are **All**, **Active**, **Working**, **Snoozed**, and **Settled**. All opens by default. Working includes running and starting chats, even when pinned or grouped. Active shows the remaining open chats. Nested agents stay with their parent and do not add to its count. Hover for a label or use the arrow keys to switch filters. Search covers every status.

#### 3. Free up disk space (optional)

Move the `t3code-layout` checkout aside, then reopen T3 Code. Check that the new composer still appears and that **View → Use Custom Frontend…** shows the standalone path. If you have saved any local work elsewhere, you can now delete the checkout. **Keep the standalone folder** and leave `~/.t3/userdata` alone.

#### 4. Customize, update, or switch back

Edit the source files below. The generated files in `assets/` get new names when you rebuild.

| Area                      | Source                                                                                                                                                                                   |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sidebar filters           | [Status buttons](./apps/web/src/components/sidebar/SidebarStatusFilters.tsx), [search bar](./apps/web/src/components/sidebar/SidebarThreadHeader.tsx)                                    |
| Nested chats              | [Thread grouping](./apps/web/src/components/Sidebar.logic.ts), [sidebar](./apps/web/src/components/Sidebar.tsx), [thread rows](./apps/web/src/components/sidebar/SidebarThreadRow.tsx)   |
| Bottom input              | [Composer](./apps/web/src/components/chat/ChatComposer.tsx), [surface](./apps/web/src/components/chat/ComposerSurface.tsx), [workspace controls](./apps/web/src/components/ChatView.tsx) |
| Panel tabs and animations | [Tabs](./apps/web/src/components/RightPanelTabs.tsx), [styles](./apps/web/src/index.css)                                                                                                 |

To customize a pinned revision, create a branch with `git switch -c my-layout` before editing. To get the latest fork in a clean checkout, run `git switch main` and `git pull --ff-only`. If you removed the checkout, clone it again. Check desktop compatibility, repeat the build, and install to a fresh folder. Keep the previous build until you verify the new one.

To roll back, select the previous folder in **View → Use Custom Frontend…**. To return to the stock interface, choose **View → Restore Bundled Frontend**.

## What you get

<p align="center">
  <a href="https://t3.codes">
    <img src="./.github/readme/hero.webp" width="100%" alt="T3 Code on desktop with a finished Claude thread, next to the phone app asking to approve a command from Codex" />
  </a>
</p>

- **Your subscriptions.** T3 Code does not resell tokens. It drives the agents you are already signed in to.
- **Every agent in one place.** Change models in the middle of a thread. Let Claude hand a task to Codex.
- **Desktop, web, and phone.** One server, and every client shows the same threads. There are apps for iOS and Android.
- **Remote ready.** Run agents on any machine. Connect over your local network, Tailscale, or [T3 Connect](./docs/user/remote-access.md).
- **Git built in.** Each thread can work in its own worktree. Review the diff, then commit, push, and open a pull request with one button.
- **Fast.** Performance is a feature here. We measure it, and we treat a dropped frame as a bug.
- **Open.** Source code is MIT licensed. If you don't like something, fork it under your own branding (see [Trademarks and forks](#trademarks-and-forks)).

## Install

### Desktop app

[Download T3 Code](https://t3.codes/download) for macOS, Windows, or Linux. You can also use a package manager:

| Platform       | Command                                                              |
| -------------- | -------------------------------------------------------------------- |
| macOS          | `brew install --cask t3-code`                                        |
| Windows        | `winget install T3Tools.T3Code` or `scoop install extras/t3code`     |
| Arch Linux     | `yay -S t3code-bin`                                                  |
| Nix            | `nix profile add github:NixOS/nixpkgs/nixos-unstable#t3code`         |
| Debian, Ubuntu | `.deb` from [Releases](https://github.com/pingdotgg/t3code/releases) |

If you haven't added the Extras bucket, run `scoop bucket add extras` before installing with Scoop.

### Command line

This installs the `t3` command. Run `t3` to start the server and open the web app.

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://t3.codes/install.ps1 | iex
```

To try it once without an install, run `npx t3@latest`.

### Phone

Get the app from the [App Store](https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824) or [Google Play](https://play.google.com/store/apps/details?id=com.t3tools.t3code). Then follow [remote access](./docs/user/remote-access.md) to connect it to your computer.

### Sign in to an agent

T3 Code needs one agent that is installed and signed in. For example, install [Claude Code](https://claude.com/product/claude-code) and run `claude auth login`, or install [Codex CLI](https://developers.openai.com/codex/cli) and run `codex login`.

[Provider setup](./docs/user/install.md#providers) has the steps for each agent. [Install T3 Code](./docs/user/install.md) covers nightly builds, AppImage, WSL, and NixOS.

## "Wait, what are you selling me?"

Nothing. We built T3 Code because we wanted the best possible development experience with agents. We were inspired by existing solutions like the Codex desktop app, Conductor, Claude Desktop and Cursor Glass, but none met our bar.

We wanted something performant, remote-ready, and truly open. If we ever go the wrong direction, we want you to have everything you need to fork the source code and build the tool that you want, under your own name and branding.

## Documentation

- [Install and first run](./docs/user/install.md)
- [Remote access from a phone or another machine](./docs/user/remote-access.md)
- [Permission modes](./docs/user/permission-modes.md)
- [Source control](./docs/user/source-control.md)
- [Connect outside agents over MCP](./docs/user/outside-agents.md)
- [FAQ](./docs/user/faq.md)

[All docs](./docs/README.md) has the full list.

## Contributing

We have limited review capacity. Small, focused fixes are the most likely to be merged. Features need an approved discussion first.

- Read [CONTRIBUTING.md](./CONTRIBUTING.md) before you report a bug or open a pull request.
- Put feature requests in [Ideas](https://github.com/pingdotgg/t3code/discussions/categories/ideas).
- Build from source with the [development runbook](./docs/operations/00_development.md#first-checkout). The [architecture overview](./docs/internals/01_architecture.md) explains how it works.
- Get help in [Discord](https://discord.gg/jn4EGJjrvv).

## License

The source code in this repository is licensed under the [MIT License](./LICENSE).

## Trademarks and forks

The MIT license applies **only to the source code**. It does not grant any rights to T3 Tools, Inc.'s trademarks, branding, or trade dress, including the **T3 Code** name, wordmark, logos, and application icons.

If you fork, redistribute, or build on T3 Code's source code:

- **Use your own branding.** Replace the T3 Code name, wordmark, logos, and application icons in any public fork, redistributed build, website, package, or app store listing.
- **Be explicitly clear that your project is unofficial.** Do not use the T3 Code name, wordmark, logo, or branding in your own projects without making it unmistakably clear that your project is unofficial and not affiliated with or endorsed by T3 Tools, Inc.

Using our name, wordmark, logo, or branding in a way that suggests official status or affiliation is trademark infringement and unlawful. **Any project indicating or implying that it is an official version of T3 Code when it is not will be pursued to the full extent of the law.**

See [TRADEMARK.md](./TRADEMARK.md) for the full trademark and branding policy.
