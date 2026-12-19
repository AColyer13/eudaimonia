# Do prospects of upward mobility lower support for redistribution?

- Slug: `preferences-for-redistribution-land-of-opportunities`
- Type: synthesis
- Evidence status: KEEP for F245, F246, F247, F248, and F249. F250, F251, and F252 DROP.
- Raw: MISSING
- Opened for this wiki: 2026-11-23
- Provenance: F237–F241 recorded World Values Survey beliefs about whether the poor are trapped or lazy. Standing closed leads were Lucas (2005), Clark and Oswald (1994), and the 2004 *Psychological Science* unemployment article.
- Claim IDs: F245, F246, F247, F248, F249, F250, F251, F252

Those three texts were sought again on 2026-11-23 and were not opened. This page opens Harvard Institute of Economic Research Discussion Paper No. 1936 by Alesina and La Ferrara. Nothing was copied into `raw/`. The *Journal of Public Economics* typesetting was not the file opened.

## Question

```text
In the HIER 1936 file, what GSS question measures support for redistribution, how large is the association with the chance of moving into the top four income deciles, and do 1984 beliefs about hard work and educational opportunity change the expected-income coefficient?
```

## Answer

The opened file is not the 2005 journal article. Its HIER cover is dated November 2001. Its title page says July 2000, revised March 2001.

F245 keeps the question. GSS variable EQWLTH runs from 1, government ought to reduce income differences, to 7, government should not. The authors rescale it as (8 − EQWLTH). GOVRED equals 1 when the original score is below 4. Table 3’s full-sample GOVRED cell is .47. Appendix Table A1’s mean of that dummy is .485 on 11,237 observations.

F247 keeps the mobility result on the matched sample. In the ordered logit, the probability of moving from the respondent’s decile into deciles 7 through 10 has coefficient −.316 (standard error .084) on 7,714 observations. The probit marginal effect is −.080 (standard error .040) on 4,891. Expected income in the ordered logit is −.005, with .001 printed beneath it.

F248 keeps the 1984 belief split. Eighty-nine percent say hard work is essential or very important. For that group the expected-income coefficient is −.0001 (standard error .002). For the others it is .008 (standard error .004), and the test that the two coefficients are equal has p-value .00. Twenty-eight percent say not everyone can get an education matching their talents. Their expected-income coefficient is −.004 and is not starred. The coefficient for the people who do not say that is −.008 (standard error .003).

F246 keeps the individual ordered logit on 11,782 observations. The Black coefficient is .753 (standard error .093). Log real family income is −.274. A spell of unemployment in the last five years is .230 (standard error .037). F249 keeps the PSID window used to build the mobility index: household heads aged 21–59 in 1968–93. In the national one-year matrix, averaged over 1967–92, 61.57 percent of the bottom decile stay there and 74.00 percent of the top decile stay there.

F250 drops the sentence on printed p. 14 that age does not significantly affect preferences. Table 4 stars the age coefficient in every column. F251 drops the prose figures of 6.5 and 12 percentage points. The decile means those sentences use are not printed. F252 drops reading the two stars on Married .019 (standard error .042) as a 5 percent result, and drops treating Table 3’s .47 as the sum of the printed shares .17, .11, and .20.

## Adversarial check

The strongest KEEP is the −.316 coefficient on 7,714 people. In the same file, adding income-decile dummies leaves expected income at −.001 (standard error .002), with no star. Generic mobility indexes in Table 8 are mostly unstarred. The belief split is one GSS year and has no printed sample size. This is not the life-satisfaction result in [[income-emotional-well-being-life-evaluation]], and it is not the World Values Survey shares in [[beliefs-about-the-poor-alesina-2001]].

Lucas (2005), Clark and Oswald (1994), and the 2004 *Psychological Science* unemployment article remain unopened. The theoretical statement of the prospect those mobility coefficients test was opened on 2026-11-24 as [[poum-hypothesis-benabou-ok-2001]].
