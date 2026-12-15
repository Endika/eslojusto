<p align="center">
  <a href="https://eslojusto.es"><img src="public/og.png" alt="eslojusto.es" width="600"></a>
</p>

<h3 align="center">Is it fair? Check it against Spanish law, item by item.</h3>

- **Final pay (finiquito)** — enter your dates, salary and what your final pay says, and see the
  legal minimum for each item: salary, holidays, extra pay, severance and notice.
- **Unemployment benefit (paro)** — an estimate of how much and for how long, with the article
  behind every figure.
- **Benefit during an ERTE (paro en ERTE)** — what you would get with a suspension or a cut in
  hours, by type of ERTE, and whether it uses up your future benefit. In beta.
- **Rent (alquiler)** — what your landlord charges against what the law allows: rent rises and
  their index, agency fees, deposit and guarantees, charges and the deposit return. In beta.
- **Employment contract (contrato)** — each condition of your contract or offer against the law:
  minimum wage, contract type and chaining, trial period, hours, holidays and clauses. In beta.
- **Household workers (empleada de hogar)** — pay, hours, holidays, final pay and the
  «desistimiento» of a domestic worker. In beta.
- **Mortgage (hipoteca)** — the set-up costs the law or the Supreme Court's split puts on the
  lender, never added together, the caps on prepayment and fixed-rate switch fees and the deed's
  clauses with dated sources. In beta.
- **Insurance (seguros)** — the dates of a home or motor insurance policy: renewal, notice,
  premium and withdrawal. In beta.
- **Credit (financiación)** — the APR, the average-rate indicator, early repayment and the dates
  of a consumer credit. In beta.
- **Bills (facturas)** — each line of a household electricity bill against the regulated tolls,
  charges, taxes and meter rental, a whole year of bills, and the penalty and exit of a mobile or
  internet contract. In beta.

The calculators run in your browser and nothing you type is sent anywhere. Reading your documents
is optional: with your explicit consent, the pages go to the API in Spain, are read by a model in
the EU and are never stored.

<h2 align="center"><a href="https://eslojusto.es">eslojusto.es →</a></h2>

It explains the law; it is not legal advice.

## Development

```bash
npm ci
npm run dev        # http://localhost:4321
npm run test:run
```

Analytics (PostHog EU, no cookies) only turn on when the build has `PUBLIC_POSTHOG_KEY`.

Document reading and the paid report only turn on when the build has all of
`PUBLIC_API_EXTRACT_URL`, `PUBLIC_API_CHECKOUT_URL` and `PUBLIC_API_PASS_URL` (the API stack's
outputs `extractUrl`, `checkoutUrl` and `passUrl`) plus `PUBLIC_TURNSTILE_SITE_KEY`; without them the site is the calculator alone. The API lives in
[`api/`](api/README.md).

## Licence

Copyright (c) 2026 Endika Iglesias, under the [GNU Affero General Public License v3.0 or later](LICENSE).
Whoever runs a modified version as a web service must offer its source to the people who use it,
under the same licence. Code published before this change keeps the MIT licence it was released
under.

The eslojusto name and logo are not covered by the licence.
