# Publishing a Project Download

This repository is a public downloads hub. Source code should remain in each
project's own repository; only compiled distributable files belong in Releases.

## Naming

- Tag: `<project-slug>-v<version>`
- Example: `bom-ocr-v1.0.0`
- Give every uploaded asset a clear, unique filename

## Publish with GitHub CLI

```powershell
gh release create <project-slug>-v<version> `
  "C:\path\to\application.exe" `
  --repo Neil-Doshi/project-downloads `
  --title "<Project Name> v<version>" `
  --notes "Short release notes"
```

After publishing, add or update the application's row in `README.md`. Use the
version-specific asset URL so another project's newer release cannot change the
download destination:

```text
https://github.com/Neil-Doshi/project-downloads/releases/download/<tag>/<filename>
```
