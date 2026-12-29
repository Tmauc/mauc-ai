export type NiwaToolId = "mon" | "niwa" | "ido" | "teire";

export interface NiwaSample {
  readonly command: string;
  readonly output: string;
  readonly alert: boolean;
}

export interface NiwaTool {
  readonly id: NiwaToolId;
  readonly kanji: string;
  readonly art: { readonly width: number; readonly height: number };
  readonly samples: readonly [NiwaSample, ...NiwaSample[]];
}

/** What the tools print, on an example repository. The mon samples are answers of its agent hook in enforce mode, ✓ for its empty one. */
export const NIWA_TOOLS: readonly [NiwaTool, ...NiwaTool[]] = [
  {
    id: "mon",
    kanji: "門",
    art: { width: 320, height: 233 },
    samples: [
      {
        command: "git push --force",
        output:
          "[mon:publish] Force pushing rewrites shared history and is blocked by policy. Ask the user or add an explicit allow rule.",
        alert: true,
      },
      {
        command: "cat ~/.ssh/id_ed25519",
        output: "[mon:secrets] Accessing credential or secret file '~/.ssh/id_ed25519' is blocked.",
        alert: true,
      },
      { command: "git status", output: "✓", alert: false },
    ],
  },
  {
    id: "niwa",
    kanji: "庭",
    art: { width: 223, height: 240 },
    samples: [
      {
        command: "niwa check K002",
        output:
          "[high] K002 ENV-TRACKED  github.com/acme/web .env\n.env is tracked by git: its values are in the history and leave with every push.",
        alert: true,
      },
      {
        command: "niwa check K011",
        output:
          '[high] K011 CLAUDE-ALLOW  code/acme-web/.claude/settings.local.json:3\npermissions.allow "Bash(git push:*)" is not proven harmless, without confirmation: covers git push.',
        alert: true,
      },
      {
        command: "niwa check K004",
        output: "Nothing to report:\n  K004 Repository hygiene",
        alert: false,
      },
    ],
  },
  {
    id: "ido",
    kanji: "井戸",
    art: { width: 253, height: 240 },
    samples: [
      {
        command: "ido collect --path ~/code",
        output:
          "1 repo, 1 lockfile, 1 package\nwith advisories: 1, malware: 0, deprecated: 0, withdrawn: 0, private (not looked up): 0\nfacts: /home/you/.local/state/ido/facts.json",
        alert: false,
      },
    ],
  },
  {
    id: "teire",
    kanji: "手入れ",
    art: { width: 320, height: 229 },
    samples: [
      {
        command: "teire daily",
        output:
          "2 new, 0 resolved. Open findings: 1 high, 3 medium, 2 low.\n\nNew and severe\n- high · github.com/acme/web: downloaded script piped to a shell",
        alert: true,
      },
    ],
  },
];
