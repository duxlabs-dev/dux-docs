import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'index',
    'getting-started',
    {
      type: 'doc',
      id: 'duxinstall',
      label: 'Dux Installer',
    },
    {
      type: 'category',
      label: 'Dux Modular Shell (DMS)',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'dms/overview',
          label: 'Overview & Architecture',
        },
        'dms/installation',
        {
          type: 'category',
          label: 'Installation - NixOS',
          collapsed: true,
          link: {
            type: 'generated-index',
            slug: '/dms/installation-nixos',
            description: 'Install DMS on NixOS with the system module or a flake.',
          },
          items: [
            {
              type: 'doc',
              id: 'dms/nixos',
              label: 'NixOS module',
            },
            {
              type: 'doc',
              id: 'dms/nixos-flake',
              label: 'Flake (NixOS/home-manager)',
            },
          ],
        },
        'dms/calendar-integration',
        'dms/lock-screen-authentication',
        'dms/network',
        'dms/vpn',
        {
          type: 'category',
          label: 'Security & Privacy',
          collapsed: false,
          items: [
            {
              type: 'doc',
              id: 'dms/outbound-connections',
              label: 'Outgoing Connections Inventory',
            },
          ],
        },
        'dms/autostart',
        'dms/system-monitor',
        'dms/battery',
        'dms/reboot-to-another-os',
        'dms/config-profiles',
        {
          type: 'doc',
          id: 'dms/managing',
          label: 'Managing Your Installation',
        },
        'dms/compositors',
        'dms/layers',
        'dms/compositor-blur',
        'dms/wallpapers',
        {
          type: 'category',
          label: 'Themes',
          collapsed: true,
          link: {
            type: 'generated-index',
            slug: '/dms/themes',
            description: 'Theme DMS, your apps and your icons, or build a custom color scheme.',
          },
          items: [
            'dms/application-themes',
            'dms/icon-theming',
            'dms/custom-themes',
          ],
        },
        'dms/bar',
        'dms/dock',
        'dms/island',
        'dms/keybinds-ipc',
        'dms/keyboard-navigation',
        {
          type: 'category',
          label: 'CLI',
          collapsed: true,
          link: {
            type: 'generated-index',
            slug: '/dms/cli',
            description: 'Command-line reference for dms: setup, updates, colors, clipboard, screenshots and more.',
          },
          items: [
            'dms/cli-setup',
            'dms/cli-doctor',
            {
              type: 'doc',
              id: 'dms/cli-system-updater',
              label: 'System updater',
            },
            {
              type: 'doc',
              id: 'dms/cli-switch',
              label: 'Switch channels',
            },
            {
              type: 'doc',
              id: 'dms/cli-migrate',
              label: 'Migrate repositories',
            },
            {
              type: 'doc',
              id: 'dms/cli-systemd',
              label: 'Systemd service',
            },
            'dms/cli-process-management',
            'dms/cli-keybinds-cheatsheets',
            {
              type: 'doc',
              id: 'dms/cli-dank16',
              label: 'Dank16 (ANSI Colors)',
            },
            {
              type: 'doc',
              id: 'dms/cli-color-picker',
              label: 'Color Picker',
            },
            'dms/cli-brightness',
            {
              type: 'doc',
              id: 'dms/cli-icc',
              label: 'ICC Color Profiles',
            },
            {
              type: 'doc',
              id: 'dms/cli-clipboard',
              label: 'Clipboard Manager',
            },
            'dms/cli-screenshot',
            {
              type: 'doc',
              id: 'dms/cli-qr',
              label: 'QR Codes',
            },
            {
              type: 'doc',
              id: 'dms/cli-dmenu',
              label: 'Dmenu',
            },
            {
              type: 'doc',
              id: 'dms/cli-notify',
              label: 'Notifications',
            },
          ],
        },
        {
          type: 'category',
          label: 'Plugins',
          collapsed: true,
          link: {
            type: 'generated-index',
            slug: '/dms/plugins',
            description: 'How DMS plugins work, and how to build your own.',
          },
          items: [
            'dms/plugins-overview',
            'dms/plugin-development',
          ],
        },
        'dms/advanced-configuration',
      ],
    },
    {
      type: 'category',
      label: 'Dux Labs Repo',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'repo/index',
          label: 'Overview',
        },
      ],
    },
    {
      type: 'category',
      label: 'Dux Greeter',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'dms-greeter/index',
          label: 'Overview',
        },
        'dms-greeter/installation',
        {
          type: 'category',
          label: 'Installation - NixOS',
          collapsed: true,
          link: {
            type: 'generated-index',
            slug: '/dms-greeter/installation-nixos',
            description: 'Install Dux Greeter on NixOS with the system module or a flake.',
          },
          items: [
            {
              type: 'doc',
              id: 'dms-greeter/nixos',
              label: 'NixOS module',
            },
            {
              type: 'doc',
              id: 'dms-greeter/nixos-flake',
              label: 'Flake',
            },
          ],
        },
        'dms-greeter/configuration',
        'dms-greeter/authentication',
      ],
    },
    {
      type: 'category',
      label: 'Dux GOP',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'dgop/index',
          label: 'Overview',
        },
        'dgop/installation',
        'dgop/configuration',
        'dgop/usage',
      ],
    },
    {
      type: 'category',
      label: 'Dux Search',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'dsearch/index',
          label: 'Overview',
        },
        'dsearch/installation',
        {
          type: 'category',
          label: 'Installation - NixOS',
          collapsed: true,
          link: {
            type: 'generated-index',
            slug: '/dsearch/installation-nixos',
            description: 'Install Dux Search on NixOS with home-manager or the system module.',
          },
          items: [
            {
              type: 'doc',
              id: 'dsearch/nixos-flake',
              label: 'Flake (home-manager)',
            },
            {
              type: 'doc',
              id: 'dsearch/nixos',
              label: 'NixOS module',
            },
          ],
        },
        'dsearch/configuration',
        'dsearch/usage',
      ],
    },
    {
      type: 'category',
      label: 'Dux Calendar',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'dcal/index',
          label: 'Overview',
        },
        'dcal/installation',
        {
          type: 'doc',
          id: 'dcal/nixos',
          label: 'Installation - NixOS',
        },
        'dcal/accounts',
        'dcal/usage',
        'dcal/navigation',
        'dcal/ipc',
      ],
    },
    {
      type: 'category',
      label: 'Dux Files',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'dfiles/index',
          label: 'Overview',
        },
        'dfiles/installation',
        {
          type: 'category',
          label: 'Installation - NixOS',
          collapsed: true,
          link: {
            type: 'generated-index',
            slug: '/dfiles/installation-nixos',
            description: 'Install Dux Files on NixOS with the system module or a flake.',
          },
          items: [
            {
              type: 'doc',
              id: 'dfiles/nixos',
              label: 'NixOS module',
            },
            {
              type: 'doc',
              id: 'dfiles/nixos-flake',
              label: 'Flake (NixOS/home-manager)',
            },
          ],
        },
        'dfiles/usage',
        'dfiles/desktop-integration',
        'dfiles/keyboard',
        'dfiles/settings',
        'dfiles/ipc',
      ],
    },
    {
      type: 'category',
      label: 'Dux Edit',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'dedit/index',
          label: 'Overview',
        },
        'dedit/installation',
        'dedit/usage',
        'dedit/keyboard',
        'dedit/settings',
        'dedit/plugins',
        'dedit/ipc',
      ],
    },
    {
      type: 'category',
      label: 'Dux Music',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'dmusic/index',
          label: 'Overview',
        },
        'dmusic/installation',
        'dmusic/sources',
        'dmusic/usage',
        'dmusic/keyboard',
        'dmusic/settings',
        'dmusic/ipc',
      ],
    },
    {
      type: 'category',
      label: 'Dux Icons',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'dicons/index',
          label: 'Overview',
        },
        'dicons/installation',
        'dicons/usage',
      ],
    },
    {
      type: 'category',
      label: 'Dux Qt Runtime',
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'qtruntime/index',
          label: 'Overview',
        },
        'qtruntime/installation',
        'qtruntime/wrappers',
        'qtruntime/qml',
        'qtruntime/rendering',
        'qtruntime/platforms',
      ],
    },
    'contributing',
    {
      type: 'doc',
      id: 'contributing-registry',
      label: 'Contributing Plugins & Themes',
    },
    'support',
    'dms/changelog',
  ],
};

export default sidebars;
