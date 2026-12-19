# Do relative male wage shocks show up in Mexican household consumption?

- Slug: `wage-shocks-consumption-mexico-2002`
- Type: synthesis
- Evidence status: KEEP for F498, F499, F500, F501, and F502. F503 DROP.
- Raw: MISSING
- Opened for this wiki: 2026-12-11
- Provenance: [[skoufias-parker-2002-labor-shocks]] cites Attanasio and Szekely (2001) for consumption insurance and for a cut in health and education spending. The file opened is EWP03/02.
- Claim IDs: F498, F499, F500, F501, F502, F503

Working Paper 451 was opened later on 2026-12-11. See [[idb-wp451-insurance-and-education]]. The February 2004 journal typesetting was not opened. Nothing was copied into `raw/`.

## Question

```text
Does the opened Attanasio and Székely file show that relative male wage shocks move Mexican household consumption, and that households cut education and health spending when those shocks hit?
```

## Answer

F498 keeps the document. It is IFS EWP03/02, dated 31 October 2002, 37 PDF pages. Household heads are ages 25-65 in the ENIGH surveys of 1989, 1992, 1994, 1996, 1998, and 2000. Groups are the head's schooling crossed with five-year birth cohorts. Average male unemployment in the wage sample is 2.1 percent. The shock is the group mean of male log wages, not a household head's own job loss.

F499 keeps the difference test for non-durables. Table 5's IV coefficients are 0.389 (standard error 0.139) in the total sample and 0.434 (0.147) in the urban sample, on 90 cells. The prose says every column rejects zero.

F500 keeps the levels contrast. Table 4's total-sample IV coefficient is 0.282 (0.127) on 114 cells and remains significant. The urban IV coefficient is 0.193 (0.134), and the prose says that null is not rejected.

F501 keeps the variance results. The within-group IV coefficients are not different from zero. Tabla 7 prints 10.094 with standard error 77.7. The first-difference variance instrument has R-squared 0.0002 and 0.01.

F502 keeps the macro description in this file. GDP per capita contracted by around 7 percent in real terms between 1994 and 1995, and in 1996 it was still 4.2 percent lower than in 1994. Real wages fell from 1994 to 1996 in every cohort and education group in Table 2.

F503 drops the abstract's claim that households contract education and health. Table 9's education coefficients are 0.388 (0.445) and 0.554 (0.479). The same sentence in FCND Discussion Paper No. 129, printed pp. 34-35, cites the unopened 2001 paper. This 2002 file does not print a significant education response.

## Adversarial check

The 0.389 coefficient is a rejection of full insurance across education-by-cohort groups in two-year-or-longer differences of non-durable consumption. It is not a rejection inside the household, and it is not the local-unemployment added-worker effect in [[skoufias-parker-2002-labor-shocks]]. The urban levels IV cell does not reject. The variance test does not reject. Education spending does not move on the printed standard errors. A sentence on printed p. 27 conflicts with the Table 5 header about whether columns 3 and 4 are OLS or IV. The claim uses the header.

## Links

- Source: [[attanasio-szekely-2002-wage-shocks]]
- Concept: [[relative-wage-shocks-and-consumption-insurance]]
- People: [[orazio-p-attanasio]], [[miguel-szekely]]
- Citing discussion paper: [[peso-crisis-added-worker-2002]]
