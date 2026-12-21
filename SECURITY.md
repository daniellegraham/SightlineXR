# Security reports

Use this process for a suspected vulnerability in Sightline XR, including unexpected access to files, unintended disclosure of tracking data or unsafe loading of a component. For setup or alignment issues, use [Support](SUPPORT.md).

## Report privately

1. On the GitHub project page, open **Security → Advisories → Report a vulnerability**. Use the private form if available.
2. If the option is missing, open **Question or suggestion** asking only for a private security contact. Include no technical details, affected files, personal data or attachments. Wait for a verified maintainer response.
3. In private, include the affected version, Windows version, expected behavior, impact and minimal reproduction steps using your own environment. Redact personal and simulator data.

Please avoid public demonstrations or posting sensitive details while the report is investigated. Limit testing to systems you own or have explicit permission to test. Do not supply game assets, credentials, full memory dumps or unrelated user data.

## Scope and updates

Reports about the current release are prioritized. Older development builds may require an update before investigation. No response deadline, bounty or long-term support period is promised. Confirmed fixes can be described in the release notes or a security advisory where appropriate.

If you suspect a compromised download, leave it closed. Obtain the release through the official project page and verify its SHA-256 checksum against the published value. A matching checksum alone cannot establish who published a file. If already linked, see [safe removal](docs/troubleshooting.md) and seek assistance before running a suspect executable.
