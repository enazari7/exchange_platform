# Phoenix visual design

One design, two themes, three languages. It combines Concept A, Night Desk, with the approval screen and receipt from Concept C, as the Product Owner confirmed on 2026-12-31. The earlier concepts remain in the git history at commit `0eab756`.

**These are static mockups with synthetic sample data**, not a working application. Names, accounts, addresses and prices are invented. The same numbers appear in every screen and in the [price example](../RATES-AND-TELEGRAM.md#2-price-levels).

## Public home

| Dark | Light |
|---|---|
| ![Home, dark](screens/home-en-dark.png) | ![Home, light](screens/home-en-light.png) |

The round button opens [support and social links](../UI-UX.md#9-support-and-social-button). It is shown open here. It normally starts closed.

Persian: [dark](screens/home-fa-dark.png), [light](screens/home-fa-light.png). Turkish: [light](screens/home-tr-light.png).

## Customer

### Home: wallets, own rates, open requests
| Dark | Light |
|---|---|
| ![Customer home, dark](screens/customer-en-dark.png) | ![Customer home, light](screens/customer-en-light.png) |

### Buying currency: payment details and receipt
| Dark | Light |
|---|---|
| ![Payment details, dark](screens/pay-en-dark.png) | ![Payment details, light](screens/pay-en-light.png) |

### Buying crypto from the wallet
| Dark | Light |
|---|---|
| ![Buy crypto, dark](screens/buy-en-dark.png) | ![Buy crypto, light](screens/buy-en-light.png) |

Persian: [home](screens/customer-fa-light.png), [payment details](screens/pay-fa-dark.png), [buy crypto](screens/buy-fa-dark.png).

## Administration

### Overview: work queues first
| Dark | Light |
|---|---|
| ![Overview, dark](screens/admin-en-dark.png) | ![Overview, light](screens/admin-en-light.png) |

### Settlement: check the bank, then credit
| Dark | Light |
|---|---|
| ![Settlement, dark](screens/settle-en-dark.png) | ![Settlement, light](screens/settle-en-light.png) |

### Price levels
| Dark | Light |
|---|---|
| ![Price levels, dark](screens/tiers-en-dark.png) | ![Price levels, light](screens/tiers-en-light.png) |

### Commissions
| Dark | Light |
|---|---|
| ![Commissions, dark](screens/comm-en-dark.png) | ![Commissions, light](screens/comm-en-light.png) |

### Reports
| Dark | Light |
|---|---|
| ![Reports, dark](screens/reports-en-dark.png) | ![Reports, light](screens/reports-en-light.png) |

### Delivering a crypto purchase
| Dark | Light |
|---|---|
| ![Request, dark](screens/request-en-dark.png) | ![Request, light](screens/request-en-light.png) |

### Rate editor, no code
| Dark | Light |
|---|---|
| ![Rate editor, dark](screens/pair-en-dark.png) | ![Rate editor, light](screens/pair-en-light.png) |

### Channel posts
| Dark | Light |
|---|---|
| ![Channel, dark](screens/channel-en-dark.png) | ![Channel, light](screens/channel-en-light.png) |

### Verification
| Dark | Light |
|---|---|
| ![Verification, dark](screens/kyc-en-dark.png) | ![Verification, light](screens/kyc-en-light.png) |

Persian: [overview](screens/admin-fa-dark.png), [settlement](screens/settle-fa-light.png), [price levels](screens/tiers-fa-dark.png), [commissions](screens/comm-fa-light.png), [reports](screens/reports-fa-light.png), [crypto delivery](screens/request-fa-light.png), [rate editor](screens/pair-fa-dark.png), [channel](screens/channel-fa-dark.png), [verification](screens/kyc-fa-light.png).

## Mobile and tablet

![Mobile, dark, English and Persian](screens/mobile-dark.png)
![Mobile, light, three languages](screens/mobile-light.png)
![Tablet](screens/tablet.png)

Not drawn: registration and email pages, support link, email and price validity editors, conversion, withdrawal, bank account and company account forms. They use the same request, receipt and form patterns shown here.

## Changes to the suggested palette

Backgrounds, surfaces, action and text colours are used as suggested. Two were adjusted for contrast:

- **Button text is dark navy, not white.** White on the orange reaches 2.8 in dark and 3.6 in light. The minimum is 4.5. Navy reaches 6.7 and 5.3.
- **Accent text in light mode is `#B45309`.** The suggested `#D97706` reaches 3.2 on white.

| Contrast (dark on its surface, light on the page background, the harder case) | Dark | Light |
|---|---|---|
| Main text | 14.6 | 14.7 |
| Secondary text | 7.8 | 5.7 |
| Text on button | 6.7 | 5.3 |
| Lowest status colour | 7.4 | 6.1 |
| Control border | 3.8 | 3.3 |

All values are in [UI-UX.md](../UI-UX.md#2-colour-tokens).

## Checked and not checked

Checked: contrast by calculation, no sideways scrolling at 390, 834 and 1360 px, RTL layout by eye. **Not checked:** keyboard, screen reader and zoom, because these are pictures. Persian and Turkish wording needs a native speaker with financial knowledge.

The mark, layouts and text are original. References used for patterns only: the two images the Product Owner supplied, [Modern Treasury approvals](https://docs.moderntreasury.com/payments/docs/approval-reviews), [Wise quotes](https://docs.wise.com/guides/product/send-money/quotes) and [Material Design on RTL](https://m2.material.io/go/design-bidirectionality).

## Rebuild

```bash
cd docs/design/src && node build.mjs && node shoot.mjs
```

Needs Node.js and Playwright. Set `PLAYWRIGHT_FROM` if Playwright is installed elsewhere. Images go to `src/raw/`. The committed ones were compressed, and the mobile and tablet ones joined. Fonts are under the SIL Open Font License, with licence files in `src/fonts/`.
