# US Self-Employed Tax Constants (2026 & 2027)

Primary-source verified, machine-readable JSON constants for **US 1099 freelancers, Solo LLC owners, and 1-person S-Corps** covering **Tax Year 2026** and **Tax Year 2027**.

Maintained by **[SoloTakeHome](https://solotakehome.com)** — open-source mirror of our live production dataset documented at **[solotakehome.com/methodology/](https://solotakehome.com/methodology/)**.

- **Live JSON Endpoint:** `https://solotakehome.com/data/us-tax-params-2026-2027.json`
- **Local Dataset File:** [`data/us-tax-params-2026-2027.json`](./data/us-tax-params-2026-2027.json)

---

## Verified 2026 vs. 2027 Statutory Highlights

| Parameter | Tax Year 2026 | Tax Year 2027 | Primary Authority |
| --- | :---: | :---: | --- |
| **Social Security Wage Base (OASDI)** | $184,500 | $192,300 | SSA Contribution & Benefit Base |
| **Max SS Tax (Employee 6.2% / SE 12.4%)** | $11,439 / $22,878 | $11,922.60 / $23,845.20 | SSA / IRC §1401 |
| **Schedule SE Net Earnings Multiplier** | 92.35% | 92.35% | IRS Schedule SE (`1 - 0.0765`) |
| **Standard Deduction (Single / MFJ / HOH)** | $16,100 / $32,200 / $24,150 | $16,600 / $33,200 / $24,925 | IRS Rev. Proc. 2025-32 & 2026-35 |
| **Section 199A QBI Threshold (Single / MFJ)** | $201,750 / $403,500 | $208,300 / $416,600 | OBBBA Permanent §199A / Rev. Proc. 2026-35 |
| **Active QBI Minimum Deduction Floor** | $400 (≥ $1,000 QBI) | $415 (≥ $1,030 QBI) | OBBBA / Rev. Proc. 2026-35 |
| **Solo 401(k) Employee Deferral** | $24,500 | $25,500 | IRS Annual Retirement Limits |
| **Solo 401(k) Catch-Up (Ages 50–59 & 64+)** | $8,000 | $8,500 | IRS Annual Retirement Limits |
| **Solo 401(k) Super Catch-Up (Ages 60–63)** | $11,250 | $11,750 | SECURE 2.0 / IRS |
| **Section 415(c) Defined Contribution Cap** | $72,000 | $75,000 | IRS (Solo 401(k) / SEP IRA) |
| **Section 401(a)(17) Max Compensation Cap** | $360,000 | $375,000 | IRS |
| **Section 179 Expensing Limit** | $2,560,000 | $2,640,000 | IRS Rev. Proc. 2025-32 & 2026-35 |
| **Form 1099-NEC / 1099-MISC Threshold** | $2,000 | $2,100 | OBBBA (raised from $600) / Rev. Proc. 2026-35 §4.52 |

---

## Quick Usage

### Fetch Live JSON (JavaScript / Node 20+)
```js
const res = await fetch('https://solotakehome.com/data/us-tax-params-2026-2027.json');
const { federal } = await res.json();
console.log(federal['2027'].socialSecurityWageBase); // 192300
```

### Python
```python
import json, urllib.request

with urllib.request.urlopen("https://solotakehome.com/data/us-tax-params-2026-2027.json") as r:
    data = json.load(r)

print(data["federal"]["2027"]["qbi"]["phaseIn"]["single"])
```

### Run Local Verification Tests
```bash
npm test
```

---

## Interactive Calculators Powered by This Dataset

- [LLC vs. S-Corp Tax Savings Calculator (True Net TCO)](https://solotakehome.com/calculators/llc-vs-scorp/)
- [1099 vs. W-2 Take-Home Pay Calculator](https://solotakehome.com/calculators/1099-vs-w2/)
- [Self-Employment Tax Calculator (Schedule SE)](https://solotakehome.com/calculators/self-employment-tax/)
- [Quarterly Estimated Tax Calculator (Form 1040-ES)](https://solotakehome.com/calculators/quarterly-estimated-tax/)
- [Solo 401(k) vs. SEP IRA Calculator (SECURE 2.0 Super Catch-Up)](https://solotakehome.com/calculators/solo-401k-vs-sep-ira/)
- [Section 199A QBI Deduction Calculator](https://solotakehome.com/calculators/qbi-deduction/)
- [Full Methodology & Changelog](https://solotakehome.com/methodology/)

---

## Disclaimer & License

> **Educational Scope:** For educational and estimation purposes only; not licensed US CPA, tax, or legal advice. Verify final filings with a qualified tax professional.

Code and dataset packaging are released under the [MIT License](./LICENSE). Underlying US federal statutory tax figures are public domain government publications (IRS, SSA).
