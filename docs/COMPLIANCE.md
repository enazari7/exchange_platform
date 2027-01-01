# Compliance and launch gates

This records facts for qualified counsel to test. It is **not legal advice**, and it assumes no conclusion. Checked 2026-12-31. Items marked [S] come from secondary sources.

## 1. Why this comes first

Licensing takes roughly 6 to 18 months [S] and is likely to outlast the software build. It also decides the vendors, hosting location and languages that can be published. The legal track should start now, in parallel with the build.

**Removing custody does not remove licensing.** Exchanging crypto for money is itself listed as a crypto-asset service in the EU's [MiCA regulation, article 3(1)(16)(c)](https://eur-lex.europa.eu/eli/reg/2023/1114/oj), and other countries have similar rules. Two features carry separate obligations, so counsel should treat them separately:

| Feature | Question for counsel |
|---|---|
| Selling crypto delivered to an external wallet | Licence, Travel Rule data for the transfer, screening of the destination |
| **Holding customers' fiat balances, now the centre of v1** | Whether this is a payment, e-money or deposit activity, and how the money must be kept apart. Also whether [debts after a bank recall](LEDGER.md#4-when-a-bank-takes-money-back) may be taken from the wallet, and what happens to money nobody claims |
| Exchanging currency for the public | Exchange office licence in the chosen country. Some countries allow it only in person |
| Rial or toman wallets | Sanctions, in almost every banking relationship |
| **Several receiving accounts for one payment** | Whether each account may receive customer money, also if the holder is not the company (D-29). Splitting to stay below a reporting or bank limit is an offence in many countries. The platform [counts the total](WORKFLOWS.md#payment-instructions) |
| **Videos of faces and voices** | Whether they are specially protected data, the basis for consent, place and length of storage. Whether a recorded video is an accepted check at all |
| Requests by phone or messenger | Which evidence of the order is needed. The customer always accepts in their own account |
| Suppliers of currency | Their checks, contracts and screening. They are business partners, not customers |
| Formal accounts | Accounting rules for open positions. [Seven questions](TREASURY-AND-PNL.md#9-questions-for-the-accountant-d-24) |

The wallet can be built and tested without a licence. Using it with real customer money cannot. If counsel advises against stored balances at launch, a setting can require that each purchase is paid out at once, but the business would then differ from the confirmed model.

## 2. Facts that affect the product

### European Union
MiCA's transitional period ended on 1 July 2026. Firms without authorisation may not serve or solicit EU clients, and firms outside the EU [may not provide MiCA services to them](https://www.esma.europa.eu/sites/default/files/2026-06/ESMA75-113276571-1710%5FPublic%5FStatement%5FMiCA%5Ftransitional%5Fperiod%5Fends.pdf) outside a narrow exception.

### Türkiye
[Communiqué III-35/B.2, article 9](https://mevzuat.spk.gov.tr/api/Mevzuat/File/264) treats a foreign crypto provider as targeting residents of Türkiye if **any one** of these is true: it opens a workplace there, it **creates a Turkish-language website**, or it promotes itself there. Reported 2026 minimum capital is [TRY 250 million for a platform](https://hukukcularevi.com/en/foreign-crypto-exchange-turkey-platform-cmb-licence-capital-markets-law-35b-99a-share-acquisition/) [S].

Turkish stays a confirmed language and will be built. **[Proposed D-8]** Do not publish it, or post Turkish rates to the channel, until counsel clears it.

### Iran
- On 24 August 2026, OFAC made the digital asset and technology sectors of the Iranian economy [subject to sanctions](https://www.federalregister.gov/documents/2026/08/27/2026-17487/publication-of-a-determination-issued-pursuant-to-executive-order-13902). It can reach people of any nationality.
- Several Iranian exchanges, and firms in Istanbul and Dubai, were designated in 2026 ([example](https://home.treasury.gov/news/press-releases/sb0576)). OFAC says **every** Iranian digital asset exchange is blocked, [listed or not](https://ofac.treasury.gov/faqs/1250), and that non-US persons who deal with the designated ones [may face sanctions](https://ofac.treasury.gov/faqs/1257). This is why we do not use them as rate sources (D-17). See [RATE-SOURCES.md](RATE-SOURCES.md#2-iranian-exchanges) and, for identity providers, [KYC.md](KYC.md#7-iranian-providers).
- On 6 November 2026 OFAC [designated eight Canadian money businesses](https://home.treasury.gov/news/press-releases/sb0686) over exchanging rials and other currencies for digital assets. Small firms outside the US are within reach. **This is close to our own model:** rial wallets and crypto purchases in one product. Counsel must see this first.
- UN and EU measures were reimposed in [September 2025](https://www.consilium.europa.eu/en/press/press-releases/2025/09/29/iran-sanctions-snapback-council-reimposes-restrictive-measures/).
- Some international vendors exclude Iran, including for end users ([example](https://www.turnkey.com/legal/terms)).

Speaking Persian is not residence in Iran, and Persian-speaking customers elsewhere can be a legitimate market. But the product must be able to **prove** residence and block ineligible customers. **[Proposed D-7]** Adopt a written policy: no customers resident in Iran, proof of address required, location screening, and no advice to anyone on hiding their location.

### Iranian IP subscription
**[Confirmed D-3, 2026-12-31]** This is out of v1. It is a separate, legally gated project. Gate GX requires its own entity and a written opinion from sanctions counsel before any work, and it must share no accounts or infrastructure with the exchange. The reasons:

- It means buying connectivity **from** Iran. The US rule on communications services covers supplying them [**to** Iran](https://www.ecfr.gov/current/title-31/section-560.540). We found nothing that clearly covers the reverse.
- Iranian infrastructure companies are themselves [designated](https://home.treasury.gov/news/press-releases/jy1518).
- Its legal status inside Iran is unsettled.
- An exchange must detect Iranian IP addresses. Selling them under the same brand contradicts that control, and could cost us banking, KYC and custody relationships.

## 3. Obligations to plan for

Entity and licence, AML programme and responsible officer, KYC and source of funds, sanctions screening, transaction monitoring and reporting, Travel Rule, segregation of customer funds, privacy, disclosures, complaints, tax, record retention.

Country eligibility is **deny by default**. A country is opened only with a recorded approval.

## 4. Gates

| Gate | Opens | Requires |
|---|---|---|
| G1 | Start of building | Owner approves the baseline (D-16, D-18) |
| G2 | Any public page or channel | Counsel clears the countries, languages and wording. Rate licences cover both surfaces |
| G3 | Real personal data, first real customer | **Repository private** and its history scanned (D-20), entity, privacy basis, retention schedule **also for videos**, approved tool for live calls, FFmpeg licence check, trained reviewers, staff passkeys, malware scanning or an equivalent control, contract with any KYC provider |
| G4 | Real money | Licence or written legal basis, bank account, **written right to use every receiving account** (D-29), written rule for the company's external crypto wallet, rules for holding customer money, manual KYC accepted by counsel, screening in use, outside security and ledger reviews closed, written answer from counsel and bank on two-person approval (D-12), runbooks and restore drill |
| GR | Live Iranian rate source or provider, or IRR in public | Written sanctions opinion (D-17), and written permission from the source |
| GS | Any other live rate source, by API or web page | Its [permission record](RATE-SOURCES.md#permission-for-web-pages), saved by an owner |
| G5 | General launch | Limited pilot with low limits, reconciled daily without unexplained differences |
| GX | Iranian IP work of any kind | Written opinion from sanctions counsel and a separate entity |

Until G2, staging stays behind access control. Until G4, there are no live deposits, withdrawals, purchases or exchanges.

**Seven separate stages.** Reaching one never opens the next by itself.

| Stage | People and data | Money | Repository | Opens with |
|---|---|---|---|---|
| Software development | Invented only | None | Public | G1 |
| Private sandbox, on existing servers behind a login | Invented only | Test money | Public | G1 |
| Public marketing pages | No accounts, no customer data | None | Public | G2 |
| Real personal data | Real, with consent and purpose | None | **Private** | G3 |
| Real customer money | Real | Real, only inside the pilot | Private | G4 |
| Limited pilot | Few chosen customers | Real, low limits | Private | G3 and G4 |
| General launch | Public | Real | Private | G5 |

At every stage: no secret, real document, bank detail or server login in Git history. Rate sources and providers with open permission or sanctions questions stay switched off until GR.
