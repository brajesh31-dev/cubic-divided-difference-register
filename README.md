# Cubic Divided Difference Register

An independent workbench for Newton's divided differences at four fixed, unevenly spaced symbolic nodes. Declare their integer values, see the actual triangular table of exact rational differences, and probe the resulting degree-at-most-three polynomial at half-step positions. This is an algebra teaching model, not a forecast, fit to observations, or physical trajectory.

![Original divided difference triangle](site/art/register.svg)

[Open the register](https://brajesh31-dev.github.io/cubic-divided-difference-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Explore uneven nodes

The positions x0,x1,x2,x3 are −2,−1,1,3. Each declared value is an integer −2 through2. The native probe index q from−4 to6 corresponds to x=q/2, spanning the entire declared interval. The draft plot and exact coefficient/probe receipt change with native controls. Apply changes a valid distinct draft, Undo restores the previous applied state, Reset returns to the initial rising cubic. Invalid typed values clear the draft samples while preserving the applied triangle and plot. The history stores up to32 applied snapshots.

| Declared y | Newton coefficients | Probe | Exact value |
|---|---|---:|---:|
| −2,−1,1,2 | −2,1,0,−1/40 | 0 | 1/20 |
| 0,0,0,0 | 0,0,0,0 | 1/2 | 0 |
| 2,1,0,−2 | 2,−1,1/6,−7/120 | 3/2 | −19/64 |
| −2,2,−2,2 | −2,4,−2,3/5 | −3/2 | 7/8 |
| 1,1,1,1 | 1,0,0,0 | 3 | 1 |

The initial triangle has order-zero entries −2,−1,1,2. First differences are1,1,1/2; second differences0,−1/8; third difference−1/40. Their leading entries form Newton's coefficients. The intervals are unequal, so ordinary equal-step subtraction is insufficient.

## Exact rational model

Let D[k,i] denote the difference at order k starting from node i. Start with D[0,i]=y[i]. For k>0, D[k,i]=(D[k−1,i+1]−D[k−1,i])/(x[i+k]−x[i]). There are four rows of lengths4,3,2,1; leading entries c[k]=D[k,0]. The polynomial is c0+(x−x0)(c1+(x−x1)(c2+(x−x2)c3)). Rational operations reduce numerator/denominator by their gcd at each operation; denominators are positive and zero is normalized to0/1. The probe uses exact x=q/2.

The independent oracle computes the polynomial directly via Lagrange basis products, with BigInt numerator and denominator and cross multiplication rather than deriving the Newton coefficients. For all 625 possible node vectors and eleven probe indices, it verifies exact rational equality, positive reduced denominators, actual node reproduction and plot bounds.

SVG displays eleven actual sampled values. Coordinates xpx=20+28(q+4), ypx=110−12y; the polyline connects sample locations as a visual guide only and is not presented as the exact continuous curve. The four original declared nodes have larger marks. The probe square is centered at its evaluated sample; both plots use the same coordinate scale. Exact fractions remain in the receipt and triangle.

```mermaid
flowchart TD
 A[Four uneven symbolic nodes] --> B[Compute rational divided differences]
 B --> C[Extract leading Newton coefficients]
 C --> D[Nested exact rational evaluation]
 D --> E[Eleven plotted samples and probe receipt]
 E --> F[Apply distinct valid snapshot]
 F --> G[Undo or reset]
```

## Run and verify

Serve site directory over HTTP; runtime has no dependencies. Node24 npm test exercises every bounded input, direct independent Lagrange BigInt oracle, normalized rational form, node reproduction, geometry and transaction validity. Hosted browser fixture checks actual sampled SVG points, selected probe coordinates, full triangle values, native keyboard and touch input, draft isolation, invalid input, zero and constant cases, all presets, strict mobile viewport, local table scroll, custom404 and no page errors. Four widths × two motion states. These are intended gates until actual hosted evidence.

## Sources and limits

Official NIST [DLMF §3.3 Interpolation](https://dlmf.nist.gov/3.3) provides factual Newton divided-difference and Lagrange interpolation context. All declared values, source code, interface and art are independently written. NASA broad independent educational challenge inspiration only; no affiliation or entry. The samples are symbolic, no actual data, real measurements, forecasting, engineering, private inputs, persistence or audio.

[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md). Public source availability does not grant a distribution license.

## Observed hosted verification (2026-12-29 UTC)
Exact source commit `4c7f0c1a66f4b3088015384ebb1f52645b730b95` passed [Pages](https://github.com/brajesh31-dev/cubic-divided-difference-register/actions/runs/52550309991) with all three Node suites, the Chromium fixture across four widths and both motion settings, and deployment. [CodeQL](https://github.com/brajesh31-dev/cubic-divided-difference-register/actions/runs/52550309889) scanned four of four JavaScript files, two of two Actions files and one of one HTML file, with uploaded results. A second independent exact oracle solved ordinary monomial coefficients by Cramer's rule for Vandermonde systems using BigInt determinants; contiguous node subsets supply independent leading coefficients for every triangle cell. Across 6,875 bounded configurations it checked 68,750 divided differences, 75,625 samples, 75,625 plotted points and 302,500 assertions, all passing.

Direct deployed browser observed the exact initial triangle and `f(0)=1/20`, 11 real SVG sample circles and probe rectangle (128,105.4,8,8). Entering out-of-range 3 in the first node blocked Apply and removed only the invalid draft plot. Restoring the node and keyboard End selected x=3, draft `f(3)=2` with probe (296,82,8,8); applied remained unchanged until Apply. Undo restored the initial receipt. Zero, Falling, Alternating and Constant presets gave respectively 0, −19/64, 7/8 and 1 at their designated probes. Reset restored values and zero history. Artwork loaded; no app console errors or document overflow observed. GitHub showed main only, zero open PRs/issues and zero open code-scanning, Dependabot, malware and secret-scanning alerts at inspection time; these are observed checks rather than a guarantee of future security.
