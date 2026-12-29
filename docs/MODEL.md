# Exact nonuniform Newton differences

Fixed x=[−2,−1,1,3], four dense integer values −2..2, q integer−4..6. State validity rejects null and sparse arrays. D[0,i]=y[i]; for k=1..3, D[k,i]=(D[k−1,i+1]−D[k−1,i])/(x[i+k]−x[i]); each row shorter by1. Newton coefficients c[k]=D[k,0]. Evaluate using nested multiplication from c3 backward with factors x−x[i], x=q/2. Rational gcd reduction at each operation, positive denominator and ordinary zero.

Independent BigInt direct Lagrange expression sums y[i] times products over j!=i of (q−2*x[j])/(2*(x[i]−x[j])). It does not use divided differences. Compare by cross multiplication and check reduced form and actual node reproduction for 625×11 states. Plot all eleven half-step samples at xpx20+28(q+4), ypx110−12y, fixed viewBox320×220. Connecting segments are visual interpolation guides, not the exact polynomial between samples.

History snapshots clone dense values; valid distinct Apply, Undo synchronizes draft, Reset restores. Invalid draft suppresses plotted samples and keeps applied state.
