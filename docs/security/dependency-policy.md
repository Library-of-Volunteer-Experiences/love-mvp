# Dependency policy

## Adding a dependency

Before `npm install`-ing anything, check:

1. **Need** — can existing code or a package already in the tree do it?
2. **Health** — actively maintained, widely used, has a security policy.
3. **License** — MIT/Apache-2.0/BSD/ISC preferred. Avoid GPL/AGPL (check the package's licence by hand;
   there is no automated licence check).
4. **Scope** — install into the narrowest workspace (`npm install <pkg> -w @love/web`). Don't
   add another database SDK; Convex is the backend (ADR 0007).
5. **Audit** — `npm audit` shows no new high/critical advisories.

## Automated checks

| Check                        | When               | Blocks merge?                                      |
| ---------------------------- | ------------------ | -------------------------------------------------- |
| `npm audit` (web + packages) | every push, weekly | Yes, on **high** or **critical**                   |
| `npm audit` (mobile)         | every push, weekly | Yes, on **critical**; high is reported (see below) |
| Dependabot                   | weekly             | Opens PRs                                          |

## Known accepted advisories

Reviewed **2026-12-01**. Re-review whenever Expo is upgraded.

| Package (path)                                              | Advisory                                                   | Why accepted                                                                                                                                                                                                                            |
| ----------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `decode-uri-component` (via `expo-router` → `query-string`) | GHSA-qr28-fpjm-wq7f (high), GHSA-vcc3-ghjq-m6fr (moderate) | Denial of service only: a crafted percent-encoded URL (e.g. a deep link) can make decoding slow and freeze the app on the device that opens it. No data is exposed. The fix is `expo-router` 58, which needs the next Expo SDK upgrade. |
| `minimatch` (via `expo` → `@expo/fingerprint`)              | GHSA-g3hv-75wg-m249 (moderate)                             | Build-time tool only (hashes the project for builds and updates); its glob patterns come from our own config, not from users. npm's only offered fix is a downgrade to Expo 52; track the next Expo SDK upgrade.                        |

Resolved on 2026-12-01 by `npm audit fix`: `cross-spawn` GHSA-ghv9-86vm-4v8m (critical, now 7.1.2),
plus two rows removed from this table: `node-forge` GHSA-86w9-cpqp-85rv (now 1.4.4) and `uuid@7`
GHSA-w5hq-g745-h8pq (via `xcode` 4).

These sit only in the mobile app and its Expo build tools, never in web or server code, which is
why mobile audits block on **critical** while web/server code blocks on **high**. Remove rows as
soon as upstream fixes land.
