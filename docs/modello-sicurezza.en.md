# Minimum security model

Version 1 · December 4, 2026 · Phase 0

Three questions: what we protect, from what, and how. We start with simple measures and raise the defenses as more sensitive data arrives.

## 1. What we protect

| Data | How sensitive |
|---|---|
| Health, journal, mood | High: it is my private life |
| Transactions, balances, investments | Very high |
| Bank API tokens (future) | Critical: they give access to the accounts |
| The app's password | Critical |
| Backups | Same as the data they contain |
| Source code | Low, but it must not contain secrets |

## 2. What we protect against

1. **Theft or loss of the laptop** (or the phone).
2. **Malware** on the laptop.
3. **Network access** (public Wi-Fi, the internet).
4. **Secrets published by mistake** on GitHub.
5. **Data loss** (failure, mistakes, deletion).
6. **Compromised libraries** (dependencies).

We do not protect against state-level attacks: this is a personal project and that risk is accepted.

## 3. Measures and when they arrive

| Measure | Protects against | Phase |
|---|---|---|
| Encrypted disk (BitLocker / device encryption), Windows password and automatic lock | Laptop theft | Before Phase 1 |
| Two-factor authentication (2FA) on GitHub, email and Tailscale | Account takeover | Before Phase 1 |
| Private GitHub repository, `.env` kept out of Git, no secrets in the code | Published secrets | Phase 1 |
| The server listens only on `localhost` until Tailscale is in place | Network access | Phase 1 |
| Validation of all incoming data (Zod); queries through Prisma | Malicious data, SQL injection | From Phase 1 |
| Automatic backup + restore test (3-2-1 rule) | Data loss | Phase 1, then Phase 9 |
| Login with a password protected by a hash (argon2) | Unauthorized access | Phase 2 |
| Tailscale, no open ports on the router, HTTPS | Network access | Phase 4 |
| Encryption of sensitive fields and of backups | Theft of the data or the file | Phase 9 |
| Read-only bank APIs, encrypted tokens, consent renewal | Abuse of the accounts | Phase 10 |
| Dependency updates (`npm audit`, Dependabot) | Compromised libraries | Always |
| Logs without sensitive data | Data leaks through logs | Always |

## 4. Golden rules

1. **No secrets in Git.** If a secret ends up in Git, it is considered compromised and is changed immediately: deleting it afterwards is not enough, it stays in the history.
2. **No real banking data before Phase 9.** Until then, fake data is used.
3. **Read-only** bank APIs: never payment permissions.
4. **No open ports on the router.** Remote access goes only through Tailscale.
5. **A backup that has not been tested is not a backup.**

## 5. Accepted risks

- The laptop is not always on: the phone sees the data only when it is on and connected.
- A single user and no professional security audit.

## 6. Checklist to do now

- [ ] The disk is encrypted (Windows 11 Home: Settings, Privacy & security, Device encryption; Pro: Manage BitLocker).
- [ ] The recovery key is saved outside the laptop.
- [ ] Windows login has a password or PIN and the screen locks automatically.
- [ ] 2FA is turned on for GitHub.
- [ ] Windows and Microsoft Defender are up to date and active.
