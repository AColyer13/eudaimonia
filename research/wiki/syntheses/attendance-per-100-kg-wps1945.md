# Does the July 1998 placement paper print 21.1 percent?

- Slug: `attendance-per-100-kg-wps1945`
- Type: synthesis
- Evidence status: KEEP for F407, F408, and F409. F410 DROP.
- Raw: MISSING
- Opened for this wiki: 2026-12-03
- Provenance: [[wodon-1998-ffe-cost-benefit]] left Ravallion and Wodon (1998) unopened. The file opened is Policy Research Working Paper 1945, July 1998.
- Claim IDs: F407, F408, F409, F410

Lucas (2005), Clark and Oswald (1994), and the 2004 *Psychological Science* unemployment article were sought again on 2026-12-03 and were not opened. Parker’s November 23, 1999 draft and the March 2000 *Economic Journal* typesetting were not opened. Nothing was copied into `raw/`.

## Question

```text
Does Ravallion and Wodon’s July 1998 paper, the one the cost-benefit file cites for a 21.1 percent attendance gain per 100 kg, print that 21.1 percent?
```

## Answer

F407 keeps the coefficient. Table 1’s 3SLS cell for quantity of grain is 0.211 (standard error 0.039) on 3,625 rural households. The OLS cells are 0.127 (standard error 0.015) and 0.142 (standard error 0.018). Printed p. 11 says 100 kilos raises the attendance rate by 0.21, 0.13, and 0.14 on those three estimators, and that 3SLS is 66 percent higher than OLS without geographic controls and 49 percent higher than OLS with them. Village participation in the first-stage equation is 0.506 (standard error 0.021).

The file does not print the digits 21.1. The 21.1 percent in Report No. 17534-BD §4.24 and in the April 27, 1998 cost-benefit paper is this table’s 0.211, read as percent of the attendance rate. The prose of this paper already calls the companion effect at 114 kg “24 percent of the maximum feasible days.”

F408 keeps the scale of that effect. Participating households received 114 kg a year on average. The text says that ration raises the attendance rate by 0.24. The sample mean attendance rate is 62.5 percent. Participants, about one tenth of the sample, are at 79.8 percent, and non-participants are at 60.3 percent. A child who is not enrolled is coded zero. There are 235 school days a year. The village probit has a pseudo-R2 of 0.55 and a chi-square of 91.7, significant at the 0.5 percent level, on 166 observations.

F409 keeps the program rules this file prints. The pilot began in July 1993. The Primary and Mass Education Division share rose from 11 percent in 1993-94 to 26 percent in 1995-96. In 1995-96, 2.2 million children participated, about 13 percent of mainstream enrollment. The ration is 15 kg a month for one child, or 30 kg if the household has more than two children and all attend regularly. The attendance threshold is 85 percent of classes. The reference list titles the background paper “Cost-Effectiveness of Food for Education in Bangladesh.”

F410 drops the BIDS cost of Tk 760 crores or $175 million, the 84 percent participant mean, the sentence that puts participants at 60 percent, the OLS gloss of 70 percent, and any claim that this file prints “21.1 percent.”

## Adversarial check

The 0.211 cell is the strongest new KEEP. It is the digit behind the 21.1 percent that the cost-benefit paper and the poverty report use, and this file’s own prose rounds it to 0.21. The table cell times 114/100 is 0.2405, the printed 0.24. The 66 percent comparison is 0.211 against 0.127. The 49 percent comparison is 0.211 against 0.142, which is 48.6 percent before rounding.

The same paper limits the result. Printed p. 9’s participant and non-participant rates are 79.8 and 60.3. That gap is 19.5 points, not 0.24. Printed p. 11 then says participants are at 84 percent and that the mean for participants is 60 percent, and it equates the 3SLS effect to the difference of those two means. Those two sentences do not relabel 79.8 and 60.3. The outcome gives non-enrolled children a zero, so the coefficient is not an attendance gain inside the group already at school. Policy Research Working Paper 2116’s extra-100-kg schooling effects, 0.172 for boys and 0.160 for girls, remain a different regression.

## Links

- Source: [[ravallion-wodon-1998-placement]]
- Concept: [[enrollment-subsidy-and-child-labor]]
- Prior: [[ffe-cost-benefit-nine-percent]], [[primary-school-consumption-gain-1998]], [[child-labor-displace-schooling-ffe]]
- People: [[martin-ravallion]], [[quentin-wodon]]
