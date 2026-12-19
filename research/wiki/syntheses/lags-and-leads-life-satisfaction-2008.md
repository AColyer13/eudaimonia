# Lags and leads in life satisfaction (2008)

- Slug: `lags-and-leads-life-satisfaction-2008`
- Type: synthesis
- Evidence status: KEEP for F127, F128, F129, and F130. F131 DROP.
- Raw: MISSING
- Opened for this wiki: 2026-11-18
- Provenance: standing open leads were Lucas (2005), Clark and Oswald (1994), and the 2004 *Psychological Science* unemployment article
- Claim IDs: F127, F128, F129, F130, F131

Those three texts were sought again on 2026-11-18 and were not opened. This page opens the January 2008 SOEPpaper by Clark, Diener, Georgellis, and Lucas, which puts unemployment, marriage, divorce, widowhood, birth of a child, and layoff into one fixed-effects design on twenty waves of the West German GSOEP. Nothing was copied into `raw/`. The *Economic Journal* typesetting was not the file opened.

## Question

```text
In the same German panel, after unemployment, marriage, and widowhood, which life-satisfaction movements last, and which return to an insignificant long-run coefficient?
```

## Kept

### F127

- Wiki status: KEEP
- Legacy disposition: none
- Locator: Clark et al. 2008 SOEPpaper, printed pp. 6–7 and Tables 1 and 2, printed p. 19
- URL: https://hdl.handle.net/10419/150633

Claim:

```text
The January 2008 SOEPpaper uses the West German GSOEP, 1984–2003. Ages 16–60 give 65,658 male and 65,447 female person-years. Life satisfaction is 0 to 10. The mode is 8. First in-sample events include 1,087 male and 1,019 female unemployment spells, and 123 male and 377 female widowhoods.
```

Reopen note: Opened 2026-11-18. Widowhood is estimated on ages 16–80, and birth of a child on ages 16–40. Raw: MISSING.

### F128

- Wiki status: KEEP
- Legacy disposition: none
- Locator: Clark et al. 2008 SOEPpaper, Table 3, printed p. 20, and Table A2, printed p. 22
- URL: https://hdl.handle.net/10419/150633

Claim:

```text
Men who remain unemployed are still lower at long duration. The 0–1 year coefficient is −0.763 (SE 0.048) and the 5-or-more-years coefficient is −0.520 (SE 0.192). Both are significant at 1%. Table 4 calls men’s adaptation “Little.”
```

Reopen note: Opened 2026-11-18. The other male duration coefficients are −0.781, −0.586, −0.667, and −0.846, each significant at 1%. Raw: MISSING.

### F129

- Wiki status: KEEP
- Legacy disposition: none
- Locator: Clark et al. 2008 SOEPpaper, Tables A1 and A2, printed pp. 21–22, and printed p. 11
- URL: https://hdl.handle.net/10419/150633

Claim:

```text
Women’s unemployment coefficient is −0.527 (SE 0.048) in the first year. At 4–5 years it is −0.344 (SE 0.281) and at 5 or more years it is −0.147 (SE 0.274). Neither long coefficient is significant. Those cells have 27 and 33 observations.
```

Reopen note: Opened 2026-11-18. Table 4 calls this “Some, after 4 Years.” The paper says the insignificant long female coefficients should be read circumspectly. Raw: MISSING.

### F130

- Wiki status: KEEP
- Legacy disposition: none
- Locator: Clark et al. 2008 SOEPpaper, Table A2, printed p. 22, and printed p. 13
- URL: https://hdl.handle.net/10419/150633

Claim:

```text
Widowhood in the event year is −1.021 (SE 0.135) for men and −1.016 (SE 0.084) for women. At 5 or more years the coefficients are 0.306 (SE 0.144) for men and 0.317 (SE 0.075) for women. The first pair is significant at 1%. The male long-run coefficient is significant at 5%, and the female one at 1%.
```

Reopen note: Opened 2026-11-18. The paper calls the impact the largest of the six events and says the longer-run effect is zero or even positive. This is not the linear year-8 path in [[reexamining-adaptation-lucas-2003]]. The 2003 model and this dummy specification are different estimands, so F084 stays KEEP and is not marked CONTESTED. Raw: MISSING.

## Dropped

### F131

- Wiki status: DROP
- Legacy disposition: none
- Locator: Clark et al. 2008 SOEPpaper, abstract, printed p. 1, and Table A2, printed p. 22
- URL: https://hdl.handle.net/10419/150633

Claim:

```text
This SOEPpaper shows complete adaptation to marriage for both sexes.
```

Reopen note: Opened 2026-11-18. The paper’s own definition of complete adaptation is no significant long-run effect. Men married 5 or more years are −0.075 (SE 0.051), not significant. Women are −0.159 (SE 0.059), significant at 1%. DROP.

## Adversarial check

Checked 2026-11-18 against the opened SOEPpaper. The strongest KEEP is F128, the male unemployment coefficients that stay negative through 5 or more years. Printed p. 10 limits that result. The duration dummies apply only while the person is still unemployed. A person who has returned to work has every unemployment-duration dummy set to zero. The paper says that following everyone who entered unemployment, whether or not they later worked, would mix adaptation with the satisfaction jump from finding a job and would show more bounce-back. Robustness check E, printed p. 14, keeps only continuous spells and still finds no adaptation for men. The male 5-or-more-years cell has 70 observations. This estimate is not the reemployment gap gated as F095 on the February 2002 draft.

Lucas (2005), Clark and Oswald (1994), and the 2004 *Psychological Science* unemployment article remain unopened.

See [[clark-diener-georgellis-lucas-2008]], [[baseline-hypothesis]], and [[hedonic-treadmill]].
