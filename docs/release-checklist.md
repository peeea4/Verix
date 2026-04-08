# Release Checklist

## Functional smoke
- [ ] App launches offline and shows existing accounts.
- [ ] Manual account creation works and code rotates every 30 seconds.
- [ ] Tapping code copies raw token to clipboard.
- [ ] QR import works for valid `otpauth://totp/...` payloads.
- [ ] Non-premium user is redirected to Paywall from scanner action.
- [ ] Purchase and restore update premium flag.

## Security and privacy
- [ ] Secrets are not printed in logs.
- [ ] Secrets are stored only in secure storage.
- [ ] App lock prompts biometric/passcode on app start.
- [ ] Time offset persisted and reused after restart.

## Stability
- [ ] Camera permission denied flow is handled gracefully.
- [ ] RevenueCat API key placeholder path does not crash app.
- [ ] Invalid QR code does not crash scanner modal.

## Pre-release build checks
- [ ] iOS release build succeeds.
- [ ] Android release build succeeds.
- [ ] Source maps and debug-only tools disabled for production.
