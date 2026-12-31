/* The Pugs' Data Viz Studies: plain-language "i" tooltips for statistics terms.
   Loaded (deferred) on every page. It finds each named test or method in the page text, puts a small
   "i" button right after it, and shows a lay explanation on hover, focus or tap.
   Skips SVG chart text, links and buttons (an icon can't sit inside those).
   A page can replace or add explanations with  window.STAT_TIPS = { key: { t: "Title", s: [[heading, text], ...] } }
   defined before this script runs. */
(function () {
  "use strict";

  var TIPS = {
    fisher: { t: "Fisher’s exact test", s: [
      ["What it does", "Checks whether two groups differ in how often something happens (for example, making the poll) by more than luck would explain. It counts every way the outcomes could have been split between the groups, so it stays valid even for tiny groups."],
      ["How to read p", "p is how often luck alone would produce a split at least this lopsided if the groups made no difference. Near 1 means the split is about as ordinary as luck gets. Below about 0.05 is the usual bar for calling a difference real."],
      ["What it doesn’t say", "A high p is not proof that there is no difference, and it is not the chance that there is none. Small groups can only reveal very large gaps."]
    ] },
    spearman: { t: "Rank correlation (Spearman)", s: [
      ["What it does", "Ranks every item on each measure (1st, 2nd, 3rd…) and checks whether the two sets of ranks move together. Because it uses only the order, a few extreme values can’t dominate it, and it doesn’t assume a straight-line relationship."],
      ["How to read it", "The score runs from −1 to +1. +1 means the ranks move in perfect step, 0 means no consistent link, and −1 means one goes up exactly as the other goes down. The closer to either end, the stronger the link."],
      ["What it doesn’t say", "A link is not a cause. With few items, even a sizable score can be luck; the p-value and the range around it show how much."]
    ] },
    mw: { t: "Mann–Whitney test and AUC", s: [
      ["What it does", "Compares two groups without assuming the data follow a bell curve. It pairs every item in one group with every item in the other and asks which one is bigger."],
      ["How to read the AUC", "The AUC is the share of those pairings where the first group is bigger, with ties counted as half. 0.5 is a coin flip, 1 means the first group is always bigger, and 0 means it is always smaller. An AUC of 0.82 means a random item from the first group beats a random item from the second about 82% of the time."],
      ["What it doesn’t say", "It shows how consistently one group is bigger, not by how much."]
    ] },
    wilcoxon: { t: "Wilcoxon signed-rank test", s: [
      ["What it does", "Compares two measurements taken on the same subject, such as each runner’s night lap and day lap. It ranks the size of every runner’s difference and checks whether the differences lean the same way more than luck would explain."],
      ["How to read it", "A small p means the shift is consistent across subjects, not driven by a few. It doesn’t assume a bell curve, and it says nothing about why the shift happens."]
    ] },
    williams: { t: "Williams t-test", s: [
      ["What it does", "Asks whether two correlations that share one variable are truly different, or differ only by luck. For example: does measure A or measure B track the same result better? Because both are measured against the same result, they are not independent, and this test accounts for that."],
      ["How to read it", "A small p means one correlation is genuinely stronger. A large p means the data can’t tell them apart."]
    ] },
    ztest: { t: "Two-proportion z-test", s: [
      ["What it does", "Compares two shares, such as the percent of 2026 starters who reached 48 yards versus the percent in 2020. It asks whether the gap between the two percentages is bigger than luck alone would usually produce, given how many people are in each group."],
      ["How to read it", "A small p (under about 0.05) means the gap is hard to explain by luck alone. A large p means the data can’t tell the two shares apart. It doesn’t say why they differ, and with big groups even a tiny gap can look significant."]
    ] },
    ttest: { t: "t-test", s: [
      ["What it does", "Asks whether the average in two groups differs by more than luck would produce, given how much values vary inside each group."],
      ["How to read it", "A small p (under about 0.05) means the gap is hard to explain by luck alone. It says nothing about whether the gap matters in practice."]
    ] },
    poisson: { t: "Poisson test and intervals", s: [
      ["What it does", "Poisson methods are for counts of events that happen independently at some average rate, like UFO reports per state or stops per yard. They tell you how many events luck alone would produce."],
      ["How to read an interval", "A Poisson interval (for example 90%) is the range of counts expected by chance around that average rate. A place outside the range has more, or fewer, events than chance explains. Small counts are noisy, so their intervals are wide."]
    ] },
    logit: { t: "Logistic regression", s: [
      ["What it does", "A model for yes/no outcomes, such as ranked or not, or stopped or kept running. It fits an S-shaped curve linking the chance of “yes” to a factor such as budget, and it can hold other factors constant (“adjusting” for them)."],
      ["How to read it", "Read the curve as “at this value, the fitted chance of yes is about this.” Its steepness is usually reported as an odds ratio."]
    ] },
    or: { t: "Odds ratio", s: [
      ["What it does", "Odds are how often something happens compared with how often it doesn’t: odds of 1 to 3 are a 25% chance. An odds ratio shows how much the odds are multiplied for each step up, or for one group compared with another."],
      ["How to read it", "1 means no change. 5.5 means the odds are multiplied by 5.5 (1 to 3 becomes 5.5 to 3). Below 1 means lower odds. A range that includes 1 means no clear effect."],
      ["Careful", "When something is already common, odds climb faster than chances, so an odds ratio can sound bigger than the change in chance."]
    ] },
    boot: { t: "Bootstrap", s: [
      ["What it does", "Redraws samples from your own data thousands of times, picking items with replacement, and recomputes the result each time. The spread of those results shows how much the answer would wobble if the data had come out slightly differently."],
      ["How to read it", "The middle 95% of the results becomes the 95% range. A wide range means a shaky estimate. A range that includes zero means the data can’t rule out no effect."]
    ] },
    perm: { t: "Rank-shuffling (permutation) test", s: [
      ["What it does", "Shuffles the data thousands of times at random, which breaks any real link, and counts how often a link as strong as the real one shows up by luck alone. That share is the p-value."],
      ["Why it is useful", "It makes no assumption about bell curves, so it is a good check on tests that do."]
    ] },
    holm: { t: "Holm correction", s: [
      ["What it does", "When many claims are tested at once, a few will look significant by luck. Holm correction raises the bar for each claim (it adjusts the p-values) so that the chance of even one false alarm across the whole set stays under 5%."],
      ["How to read it", "A claim that stays under 0.05 after the correction is much harder to explain by luck than one that passes on its own."]
    ] },
    ols: { t: "Least-squares trendline", s: [
      ["What it does", "The straight line that sits as close as possible to all the points. It is chosen to make the total of the squared vertical misses as small as possible."],
      ["How to read it", "Its slope says how much the vertical measure changes for each step along the horizontal one. The line describes a pattern. It doesn’t prove that one thing causes the other."]
    ] },
    ci: { t: "95% interval (confidence interval)", s: [
      ["What it does", "A range around an estimate that shows how much it could wobble from the luck of the draw. If you could repeat the study many times and build the range the same way each time, about 95 of every 100 ranges would contain the true value."],
      ["How to read it", "A wide range means a shaky estimate. A range that includes zero (or 1, for ratios) means the data can’t rule out no effect."]
    ] },
    pi: { t: "95% prediction band", s: [
      ["What it does", "The shaded zone where a single new case is expected to land about 95% of the time, given the trendline."],
      ["How to read it", "It is wider than the confidence band, because individual cases vary far more than an average does."]
    ] },
    pval: { t: "p-value", s: [
      ["What it is", "A score from 0 to 1 for how surprising a gap would be if there were really no difference and only luck were at work. p = 0.026 means luck alone would produce a gap this big about 1 time in 40."],
      ["What to look for", "Under about 0.05 (p = 0.01, p < 0.001): the gap is hard to explain by luck, so the comparison is called statistically significant. The smaller the p, the stronger the evidence. Above 0.05 (p = 0.30): the data can’t tell the groups apart, so don’t read the gap as real. When many comparisons are run at once, the bar gets stricter, so look for the adjusted p where one is shown."],
      ["Check next", "Look at the size of the gap and its 95% range too. A significant p on a tiny gap may not matter, and a non-significant p on small groups often just means there is too little data to tell."],
      ["What it doesn’t say", "It is not the chance that the finding is wrong, and it doesn’t measure how big or important the effect is."]
    ] },
    r2: { t: "R²", s: [
      ["What it does", "The share of the differences in one measure that a straight-line fit with the other accounts for, from 0 (none) to 1 (all)."],
      ["How to read it", "An R² of 0.36 means about a third of the differences are accounted for. The rest comes from other things."]
    ] }
  };
  // Plain-language words, per study: [key, title, pattern, explanation]. An "i" goes after the first use in each section.
  var WORDS = {"airline-grounding": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["gs", "Ground stop", "\\bground stop\\b", "An order from air-traffic officials holding flights on the ground before they take off."], ["base", "Baseline", "\\bbaseline\\b", "A normal day used for comparison."]], "ai-workslop": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["pp", "Percentage points", "percentage points?", "The plain difference between two percentages. Going from 10% to 15% is a rise of 5 percentage points."]], "bears-will-be-boys": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["wavg", "Weighted", "\\bweighted\\b", "Some items are deliberately counted more than others, usually in proportion to their size."], ["logs", "Stretched scale (log scale)", "\\blog(?:arithmic)?[ -]scales?\\b|\\(log\\)|; logarithmic scale", "Equal steps mean multiplying, not adding: the distance from 1 to 10 is the same as from 10 to 100. It lets tiny and huge values share one chart."], ["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."]], "big-mac": [["pp", "Percentage points", "percentage points?", "The plain difference between two percentages. Going from 10% to 15% is a rise of 5 percentage points."], ["infl", "Inflation", "\\binflation\\b|\\bCPI(?:-U)?\\b", "Prices rising over time, so a dollar buys less. CPI is the government’s usual measure of it."], ["bmi", "Big Mac index", "Big Mac [Ii]ndex", "The Economist’s light-hearted yardstick: compare what the same burger costs in different countries to see where money buys more or less."]], "bigs-backyard": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["corr", "Correlation", "(?<![Rr]ank )\\bcorrelat(?:e[sd]?|ions?)\\b", "How closely two things move together. A link like this does not show that one causes the other."], ["yard", "Yard (one loop)", "\\byards?\\b", "In this race a “yard” is one 4.167-mile (6.7 km) loop. A new one starts every hour, and runners continue until only one is left."]], "census-century": [["wavg", "Weighted", "\\bweighted\\b", "Some items are deliberately counted more than others, usually in proportion to their size."], ["logs", "Stretched scale (log scale)", "\\blog(?:arithmic)?[ -]scales?\\b|\\(log\\)|; logarithmic scale", "Equal steps mean multiplying, not adding: the distance from 1 to 10 is the same as from 10 to 100. It lets tiny and huge values share one chart."], ["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."], ["bump", "Bump chart", "bump chart", "A chart of rankings over time: each line rises or falls as something changes place."]], "cfb-budgets": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["pctl", "Percentile", "\\bpercentiles?\\b|\\bP90\\b", "A position in line. The 90th percentile (P90) is the value that 90 out of 100 cases fall at or below."], ["corr", "Correlation", "(?<![Rr]ank )\\bcorrelat(?:e[sd]?|ions?)\\b", "How closely two things move together. A link like this does not show that one causes the other."], ["trend", "Trend line", "\\btrend[ -]?lines?\\b|\\bsmooth trend\\b|\\bfitted (?:line|exponent)\\b", "A line drawn through the dots to show the overall direction."], ["slope", "Slope", "\\bslope of\\b", "How steep the line is: how much one measure changes when the other goes up."], ["fbs", "FBS", "\\bFBS\\b", "The top level of U.S. college football."]], "data-centers": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["pctl", "Percentile", "\\bpercentiles?\\b|\\bP90\\b", "A position in line. The 90th percentile (P90) is the value that 90 out of 100 cases fall at or below."], ["logs", "Stretched scale (log scale)", "\\blog(?:arithmic)?[ -]scales?\\b|\\(log\\)|; logarithmic scale", "Equal steps mean multiplying, not adding: the distance from 1 to 10 is the same as from 10 to 100. It lets tiny and huge values share one chart."], ["mw", "MW (megawatt)", "\\bMW\\b", "A measure of electric power: one million watts. Here it is the size of a data center by how much electricity it can draw."]], "deadliest-animals": [["logs", "Stretched scale (log scale)", "\\blog(?:arithmic)?[ -]scales?\\b|\\(log\\)|; logarithmic scale", "Equal steps mean multiplying, not adding: the distance from 1 to 10 is the same as from 10 to 100. It lets tiny and huge values share one chart."]], "fastest-cars": [["corr", "Correlation", "(?<![Rr]ank )\\bcorrelat(?:e[sd]?|ions?)\\b", "How closely two things move together. A link like this does not show that one causes the other."], ["trend", "Trend line", "\\btrend[ -]?lines?\\b|\\bsmooth trend\\b|\\bfitted (?:line|exponent)\\b", "A line drawn through the dots to show the overall direction."], ["hp", "Horsepower", "\\b[Hh]orsepower\\b|\\(hp\\)", "A measure of engine power. More horsepower means the engine can do more work each second."]], "gen-z-betting": [["wavg", "Weighted", "\\bweighted\\b", "Some items are deliberately counted more than others, usually in proportion to their size."], ["pp", "Percentage points", "percentage points?", "The plain difference between two percentages. Going from 10% to 15% is a rise of 5 percentage points."], ["cohort", "Cohort", "\\bcohorts?\\b", "A group of people born around the same time, followed as they get older."]], "global-gdp-ranks": [["gdp", "GDP", "\\bGDP\\b", "Gross domestic product: the value of everything a country produces and sells in a year. It is the usual measure of the size of an economy."], ["nominal", "Nominal (current dollars)", "\\bnominal\\b", "Money counted as it was at the time, converted to U.S. dollars, with no adjustment for what things cost in each place or for inflation."], ["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["pctl", "Percentile", "\\bpercentiles?\\b|\\bP90\\b", "A position in line. The 90th percentile (P90) is the value that 90 out of 100 cases fall at or below."], ["logs", "Stretched scale (log scale)", "\\blog(?:arithmic)?[ -]scales?\\b|\\(log\\)|; logarithmic scale", "Equal steps mean multiplying, not adding: the distance from 1 to 10 is the same as from 10 to 100. It lets tiny and huge values share one chart."], ["corr", "Correlation", "(?<![Rr]ank )\\bcorrelat(?:e[sd]?|ions?)\\b", "How closely two things move together. A link like this does not show that one causes the other."], ["slope", "Slope", "\\bslope of\\b", "How steep the line is: how much one measure changes when the other goes up."], ["sd", "Standard deviation", "standard deviations?", "A measure of how spread out values are around the average. Small means bunched together."], ["cum", "Cumulative share", "cumulative share", "A running total: each step adds the next item to all the ones before it, up to 100%."], ["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."]], "himalayan-climbing": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["trip", "Climber-trip", "climber-trips?", "One person on one expedition. A climber who goes three times counts three times, so peaks can be compared fairly."], ["rate", "Deaths per 1,000", "per 1,000", "Out of every 1,000 climber-trips, how many ended in death. A rate lets busy and quiet mountains be compared."]], "hot-air-balloons": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["pctl", "Percentile", "\\bpercentiles?\\b|\\bP90\\b", "A position in line. The 90th percentile (P90) is the value that 90 out of 100 cases fall at or below."], ["logs", "Stretched scale (log scale)", "\\blog(?:arithmic)?[ -]scales?\\b|\\(log\\)|; logarithmic scale", "Equal steps mean multiplying, not adding: the distance from 1 to 10 is the same as from 10 to 100. It lets tiny and huge values share one chart."], ["env", "Envelope", "\\b[Ee]nvelope\\b", "The big fabric bag that holds the hot air. Its volume in cubic feet is the balloon’s size."]], "likely-phrases": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["pctl", "Percentile", "\\bpercentiles?\\b|\\bP90\\b", "A position in line. The 90th percentile (P90) is the value that 90 out of 100 cases fall at or below."], ["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."], ["sd", "Standard deviation", "standard deviations?", "A measure of how spread out values are around the average. Small means bunched together."], ["bt", "Strength score (Bradley–Terry)", "Bradley[–-]Terry|[Ss]trength score", "A way of turning many this-or-that picks into one score per phrase, like a league table built from match results. Higher means people read it as more likely."]], "living-planet-index": [["lpi", "Living Planet Index", "Living Planet Index|\\bthe index\\b", "The average change in the size of monitored wild animal populations since 1970. 1 means the same as 1970; 0.5 means half, on average. It does not mean half of all animals are gone."]], "mario-pipes": [["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."], ["infl", "Inflation", "\\binflation\\b|\\bCPI(?:-U)?\\b", "Prices rising over time, so a dollar buys less. CPI is the government’s usual measure of it."]], "measles-comeback": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["mmr", "MMR", "\\bMMR\\b", "The combined vaccine against measles, mumps and rubella."], ["cdc", "CDC", "\\bCDC\\b", "The Centers for Disease Control and Prevention, the U.S. public health agency."], ["cov", "Coverage", "\\b[Cc]overage\\b", "The share of children who have had the vaccine."]], "mn-turkey": [["pctl", "Percentile", "\\bpercentiles?\\b|\\bP90\\b", "A position in line. The 90th percentile (P90) is the value that 90 out of 100 cases fall at or below."], ["tar", "Tariff", "\\b[Tt]ariffs?\\b", "A tax a country charges on goods coming in from abroad."]], "more-cowbell": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."]], "new-years-resolutions": [["pp", "Percentage points", "percentage points?", "The plain difference between two percentages. Going from 10% to 15% is a rise of 5 percentage points."], ["logs", "Stretched scale (log scale)", "\\blog(?:arithmic)?[ -]scales?\\b|\\(log\\)|; logarithmic scale", "Equal steps mean multiplying, not adding: the distance from 1 to 10 is the same as from 10 to 100. It lets tiny and huge values share one chart."], ["cum", "Cumulative share", "cumulative share", "A running total: each step adds the next item to all the ones before it, up to 100%."]], "oil-production": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["twh", "TWh (terawatt-hour)", "\\bTWh\\b|terawatt[- ]hours?", "A very large unit of energy: a billion kilowatt-hours. Here oil is counted by the energy in it, not by the barrel."]], "park-amenities": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["logs", "Stretched scale (log scale)", "\\blog(?:arithmic)?[ -]scales?\\b|\\(log\\)|; logarithmic scale", "Equal steps mean multiplying, not adding: the distance from 1 to 10 is the same as from 10 to 100. It lets tiny and huge values share one chart."], ["corr", "Correlation", "(?<![Rr]ank )\\bcorrelat(?:e[sd]?|ions?)\\b", "How closely two things move together. A link like this does not show that one causes the other."], ["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."], ["pc", "Per 100,000 residents", "per 100,000", "The count divided by population, so big and small cities can be compared fairly."]], "periodic-table-ai": [["corr", "Correlation", "(?<![Rr]ank )\\bcorrelat(?:e[sd]?|ions?)\\b", "How closely two things move together. A link like this does not show that one causes the other."], ["llm", "LLM", "\\bLLMs?\\b", "Large language model: the kind of AI behind chat assistants."], ["voro", "Voronoi", "\\bVoronoi\\b", "Here, the name of the publication whose design and data this page builds on."]], "pisa-2025": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["corr", "Correlation", "(?<![Rr]ank )\\bcorrelat(?:e[sd]?|ions?)\\b", "How closely two things move together. A link like this does not show that one causes the other."], ["pisa", "PISA", "\\bPISA\\b", "An international test of 15-year-olds in math, reading and science, run by the OECD."], ["oecd", "OECD", "\\bOECD\\b", "A club of mostly wealthy countries that studies economies and schools."], ["serr", "Statistically significant", "statistically significant|standard errors?", "A change too big to be explained easily by the luck of which students were tested."]], "services-trade": [["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."], ["sur", "Surplus and deficit", "\\bsurplus\\b|\\bdeficit\\b", "A surplus means the U.S. sells a partner more than it buys from them. A deficit means it buys more than it sells."], ["serv", "Services", "services (?:surplus|balance|trade)", "Things sold that you can’t drop on your foot: travel, banking, software, consulting and the like."]], "space-launches": [["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."], ["pay", "Payload", "\\bpayloads?\\b", "The cargo a rocket carries, such as a satellite. One launch can carry many."], ["lat", "Latitude", "\\blatitude\\b", "How far north or south of the equator a place is, from 0° to 90°."]], "squirrel-census": [["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."]], "taylor-swift-tours": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."]], "tourism-nights": [["logs", "Stretched scale (log scale)", "\\blog(?:arithmic)?[ -]scales?\\b|\\(log\\)|; logarithmic scale", "Equal steps mean multiplying, not adding: the distance from 1 to 10 is the same as from 10 to 100. It lets tiny and huge values share one chart."], ["pn", "Platform night", "[Pp]latform [Nn]ights?", "One guest staying one night in a short-stay rental booked through a site such as Airbnb, Booking or Expedia."]], "tropical-cyclones": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["pctl", "Percentile", "\\bpercentiles?\\b|\\bP90\\b", "A position in line. The 90th percentile (P90) is the value that 90 out of 100 cases fall at or below."], ["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."], ["kt", "Knots", "\\bknots\\b|\\bkt\\b", "A speed unit used at sea and in weather: 1 knot is about 1.15 mph (1.85 km/h)."]], "twelve-days-christmas": [["infl", "Inflation", "\\binflation\\b|\\bCPI(?:-U)?\\b", "Prices rising over time, so a dollar buys less. CPI is the government’s usual measure of it."], ["cpi", "Christmas Price Index", "Christmas Price Index", "PNC bank’s playful yearly total of what it would cost to buy every gift in the song “The Twelve Days of Christmas”."]], "ufo-sightings": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["logs", "Stretched scale (log scale)", "\\blog(?:arithmic)?[ -]scales?\\b|\\(log\\)|; logarithmic scale", "Equal steps mean multiplying, not adding: the distance from 1 to 10 is the same as from 10 to 100. It lets tiny and huge values share one chart."], ["wavg", "Weighted", "\\bweighted\\b", "Some items are deliberately counted more than others, usually in proportion to their size."], ["pm", "Per million residents", "per million", "Reports divided by population, so big and small states can be compared fairly."]], "uk-temperatures": [["trend", "Trend line", "\\btrend[ -]?lines?\\b|\\bsmooth trend\\b|\\bfitted (?:line|exponent)\\b", "A line drawn through the dots to show the overall direction."], ["slope", "Slope", "\\bslope of\\b", "How steep the line is: how much one measure changes when the other goes up."], ["norm", "Baseline (the “normal”)", "1961[–-]1990 (?:average|normal)|\\bbaseline\\b", "The average for a fixed past period, used as the yardstick for “warmer” or “colder” than usual."]], "world-population": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."], ["outlier", "Outlier", "\\boutliers?\\b", "The odd one out: a value far from the rest of the group."], ["cum", "Cumulative share", "cumulative share", "A running total: each step adds the next item to all the ones before it, up to 100%."], ["carto", "Cartogram", "cartogram", "A map that resizes places to match a number, here population, instead of land area."]], "women-conductors": [["median", "Median (the middle one)", "\\bmedians?\\b", "Line all the values up from smallest to largest and take the one in the middle: half are above it, half below. A few extreme values can’t drag it around."]]};
  var slug = (location.pathname.match(/([\w-]+)\/(?:human\/)?(?:index\.html)?$/) || [])[1];
  var words = /[?&]potd=bt-/.test(location.search) ? [] : (WORDS[slug] || []).map(function (w) {
    TIPS["w_" + w[0]] = { t: w[1], s: [["In plain words", w[3]]] };
    return { k: "w_" + w[0], name: w[1], re: new RegExp(w[2], /^(mw|twh|cdc|mmr|gdp|oecd|pisa|fbs|llm|kt)$/.test(w[0]) ? "" : "i") };
  });
  if (window.STAT_TIPS) for (var k in window.STAT_TIPS) TIPS[k] = window.STAT_TIPS[k];

  // longest alternatives first, so "Williams t-test" wins over "t-test" and "Spearman rank correlation" over "Spearman"
  var RE = new RegExp("(" + [
    "Fisher[’']s exact test", "Fisher exact test",
    "Mann[–-]Whitney(?: U| AUC)?", "\\bAUC\\b",
    "Wilcoxon(?: signed-rank)?",
    "(?:Two-proportion )?z-test", "Williams t-test", "\\bt-test",
    "Poisson(?: test| intervals?| limits)?",
    "Spearman(?: rank)?(?: correlation| test| ρ)?", "rank correlations?",
    "rank-shuffling(?: test)?", "permutation tests?",
    "bootstrap\\w*(?: intervals?| ranges?)?",
    "logistic regression", "odds ratios?",
    "(?:Holm-)?adjusted p(?![-\\w])",
    "Holm(?![a-z])(?:-corrected)?(?: correction)?",
    "least-squares",
    "confidence intervals?", "95% (?:interval|range)s?",
    "prediction (?:bands?|intervals?)",
    "\\bp\\s*[=<>≤≈~](?:\\s*[0-9][0-9.]*[0-9]|\\s*$)",
    "\\bp-values?", "\\bR²", "\\br²"
  ].join("|") + ")", "gi");

  function keyFor(s) {
    s = s.toLowerCase();
    if (/^fisher/.test(s)) return "fisher";
    if (/^mann|^auc/.test(s)) return "mw";
    if (/^wilcoxon/.test(s)) return "wilcoxon";
    if (/z-test$/.test(s)) return "ztest";
    if (/^williams/.test(s)) return "williams";
    if (/^t-test/.test(s)) return "ttest";
    if (/^poisson/.test(s)) return "poisson";
    if (/^spearman|^rank correlation/.test(s)) return "spearman";
    if (/^rank-shuffl|^permutation/.test(s)) return "perm";
    if (/^bootstrap/.test(s)) return "boot";
    if (/^logistic/.test(s)) return "logit";
    if (/^odds/.test(s)) return "or";
    if (/adjusted p/.test(s) || /^p\s*[=<>≤≈~]/.test(s)) return "pval";
    if (/^holm/.test(s)) return "holm";
    if (/^least/.test(s)) return "ols";
    if (/^confidence|^95%/.test(s)) return "ci";
    if (/^prediction/.test(s)) return "pi";
    if (/^p-value/.test(s)) return "pval";
    if (/^r²/.test(s)) return "r2";
    return null;
  }

  var css = document.createElement("style");
  css.textContent =
    ".ii.ii{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;margin:0 1px 0 4px;border:1.5px solid currentColor;border-radius:50%;font:italic 700 11px/1 Georgia,'Times New Roman',serif;font-style:italic;color:inherit;opacity:.62;cursor:help;vertical-align:1px;text-transform:none;letter-spacing:0;-webkit-tap-highlight-color:transparent}" +
    ".ii.ii:hover,.ii.ii[aria-expanded=true]{opacity:1;box-shadow:0 0 0 3px color-mix(in srgb,currentColor 20%,transparent)}" +
    ".ii.ii:focus-visible{opacity:1;outline:3px solid #D98E04;outline-offset:2px}" +
    "#stat-pop{position:fixed;z-index:2147483000;box-sizing:border-box;width:min(380px,calc(100vw - 16px));max-height:calc(100vh - 16px);overflow:auto;background:#2a211b;color:#f6eee3;border-radius:10px;padding:13px 15px;font:13.5px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:left;text-transform:none;letter-spacing:0;box-shadow:0 8px 28px rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.12)}" +
    "#stat-pop[hidden]{display:none}#stat-pop .sp-t{display:block;font-weight:700;font-size:14.5px;margin:0 0 6px}#stat-pop b{display:block;margin-top:9px;font-weight:600;color:#e2c59b}#stat-pop span.sp-b{display:block}";
  document.head.appendChild(css);

  var pop = document.createElement("div");
  pop.id = "stat-pop"; pop.setAttribute("role", "tooltip"); pop.setAttribute("data-noinfo", ""); pop.hidden = true;
  document.body.appendChild(pop);

  var cur = null, pinned = false, tIn = 0, tOut = 0;

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function render(key) {
    var d = TIPS[key]; if (!d) return false;
    pop.innerHTML = '<span class="sp-t">' + esc(d.t) + "</span>" + d.s.map(function (x) { return "<b>" + esc(x[0]) + '</b><span class="sp-b">' + esc(x[1]) + "</span>"; }).join("");
    return true;
  }
  function place() {
    if (!cur) return;
    var r = cur.getBoundingClientRect(), vw = document.documentElement.clientWidth || innerWidth, vh = innerHeight, w = pop.offsetWidth, h = pop.offsetHeight;
    var left = Math.max(8, Math.min(r.left - 12, vw - w - 8)), top = r.bottom + 8;
    if (top + h > vh - 8) { var up = r.top - h - 8; top = up >= 8 ? up : Math.max(8, vh - h - 8); }
    pop.style.left = left + "px"; pop.style.top = top + "px";
  }
  function show(btn) {
    clearTimeout(tOut);
    if (cur && cur !== btn) cur.setAttribute("aria-expanded", "false");
    cur = btn;
    if (!render(btn.getAttribute("data-k"))) return;
    pop.hidden = false; btn.setAttribute("aria-expanded", "true"); btn.setAttribute("aria-describedby", "stat-pop"); place();
  }
  function hide() {
    clearTimeout(tIn); clearTimeout(tOut);
    pop.hidden = true; pinned = false;
    if (cur) { cur.setAttribute("aria-expanded", "false"); cur.removeAttribute("aria-describedby"); }
    cur = null;
  }
  function later(btn) { clearTimeout(tIn); tIn = setTimeout(function () { show(btn); }, 90); }
  function soon() { clearTimeout(tIn); clearTimeout(tOut); if (!pinned) tOut = setTimeout(hide, 160); }

  document.addEventListener("mouseover", function (e) {
    var b = e.target.closest && e.target.closest(".ii");
    if (b) { later(b); } else if (e.target.closest && e.target.closest("#stat-pop")) { clearTimeout(tOut); }
  });
  document.addEventListener("mouseout", function (e) {
    var from = e.target.closest && (e.target.closest(".ii") || e.target.closest("#stat-pop"));
    if (!from) return;
    var to = e.relatedTarget && e.relatedTarget.closest && (e.relatedTarget.closest(".ii") || e.relatedTarget.closest("#stat-pop"));
    if (!to) soon();
  });
  document.addEventListener("focusin", function (e) { var b = e.target.closest && e.target.closest(".ii"); if (b) show(b); });
  document.addEventListener("focusout", function (e) { if (e.target.closest && e.target.closest(".ii") && !pinned) soon(); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".ii");
    if (b) { e.preventDefault(); e.stopPropagation(); if (pinned && cur === b) { hide(); } else { show(b); pinned = true; } return; }
    if (pinned && !(e.target.closest && e.target.closest("#stat-pop"))) hide();
  }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur) { var b = cur; hide(); if (b && b.focus) try { b.focus({ preventScroll: true }); } catch (x) {} } });
  addEventListener("resize", place);
  addEventListener("scroll", function (e) { if (!cur || e.target === pop) return; if (pinned) place(); else hide(); }, true);

  var SKIP = "a,button,summary,svg,script,style,noscript,textarea,select,option,[data-noinfo],[contenteditable='true']";
  var done = new WeakSet();

  // a table header or cell that is just "p" (or "adj. p")
  function isPHead(n) { var p = n.parentElement; return !!p && /^T[HD]$/.test(p.tagName) && /^(?:adj\.? )?p$/i.test(n.nodeValue.trim()); }
  function mkBtn(key) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "ii"; b.setAttribute("data-k", key); b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-label", "What is " + TIPS[key].t + "? Explain in plain language"); b.textContent = "i";
    return b;
  }
  function scan(root) {
    if (!root || root.nodeType === 8) return;
    if (root.nodeType === 3) root = root.parentNode;
    if (!root || root.closest && root.closest(SKIP)) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = w.nextNode())) {
      if (done.has(n)) continue;
      var p = n.parentElement;
      if (!p || p.closest(SKIP)) continue;
      RE.lastIndex = 0;
      if (RE.test(n.nodeValue) || isPHead(n)) nodes.push(n);
    }
    nodes.forEach(function (t) {
      var s = t.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      if (isPHead(t)) { done.add(t); t.parentNode.appendChild(mkBtn("pval")); return; }
      RE.lastIndex = 0;
      while ((m = RE.exec(s))) {
        var key = keyFor(m[0]); if (!key || !TIPS[key]) continue;
        var end = m.index + m[0].length;
        var a = document.createTextNode(s.slice(last, end)); done.add(a); frag.appendChild(a);
        var b = document.createElement("button");
        b.type = "button"; b.className = "ii"; b.setAttribute("data-k", key); b.setAttribute("aria-expanded", "false");
        b.setAttribute("aria-label", "What is " + TIPS[key].t + "? Explain in plain language"); b.textContent = "i";
        frag.appendChild(b); last = end;
      }
      if (last === 0) { done.add(t); return; }
      var rest = document.createTextNode(s.slice(last)); done.add(rest); frag.appendChild(rest);
      var host = t.parentNode, kids = frag.childNodes, lb = kids[kids.length - 2], mv = false;
      // "p ≈ " followed by the number in its own element: put the icon after the number
      if (lb && lb.className === "ii" && lb.previousSibling && /[=<>≤≈~]\s*$/.test(lb.previousSibling.nodeValue) && !/\S/.test(rest.nodeValue) && t.nextSibling && t.nextSibling.nodeType === 1) mv = true;
      if (host) host.replaceChild(frag, t);
      if (mv && host) host.insertBefore(lb, rest.nextSibling.nextSibling);
      if (host && /^T[HD]$/.test(host.tagName) && /^\s*p\s*$/i.test(s.slice(last))) host.appendChild(mkBtn("pval"));
    });
  }

  var BOX = "section,article,.card,.sec,figure,.panel,.entry,main>div";
  var NOWORD = SKIP + ",h1,nav,footer,td,.pug-hdr,#stat-pop";
  function boxOf(el) { return el.closest(BOX) || el.closest("main") || document.body; }
  function glossary() {
    if (!words.length) return;
    words.forEach(function (wd) {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, hits = [], seen = [];
      while ((n = w.nextNode())) {
        var p = n.parentElement;
        if (!p || !wd.re.test(n.nodeValue) || p.closest(NOWORD) || !p.getClientRects().length) continue;
        var box = boxOf(p);
        if (seen.indexOf(box) > -1 || box.querySelector('.ii[data-k="' + wd.k + '"]')) continue;
        if (hits.length + document.querySelectorAll('.ii[data-k="' + wd.k + '"]').length >= 4) continue;
        seen.push(box); hits.push(n);
      }
      hits.forEach(function (t) {
        var m = wd.re.exec(t.nodeValue), end = m.index + m[0].length, g = document.createElement("pug-g");
        var rest = t.nodeValue.slice(end), tail = /^[’'\w-]*[.,;:)%]?/.exec(rest)[0];
        var head = document.createElement("span"); head.style.whiteSpace = "nowrap"; head.setAttribute("data-noinfo", "");
        var cut = t.nodeValue.lastIndexOf(" ", m.index) + 1;
        head.appendChild(document.createTextNode(t.nodeValue.slice(cut, end) + tail)); head.appendChild(mkBtn(wd.k));
        g.appendChild(document.createTextNode(t.nodeValue.slice(0, cut))); g.appendChild(head);
        g.appendChild(document.createTextNode(rest.slice(tail.length)));
        t.parentNode.replaceChild(g, t);
      });
    });
    // words that only appear inside a chart (axis titles, labels) get a short row under that chart's section
    var boxes = [];
    Array.prototype.forEach.call(document.querySelectorAll("svg text"), function (x) {
      var svg = x.ownerSVGElement; if (!svg || !svg.getClientRects().length) return;
      var box = boxOf(svg);
      words.forEach(function (wd) {
        if (!wd.re.test(x.textContent) || box === document.body || box.querySelector('.ii[data-k="' + wd.k + '"]')) return;
        var row = box.querySelector(":scope > .pug-words");
        if (!row) {
          row = document.createElement("p"); row.className = "pug-words"; row.setAttribute("data-noinfo", "");
          row.appendChild(document.createTextNode("Words on this chart: ")); box.appendChild(row);
        }
        var s = document.createElement("span"); s.appendChild(document.createTextNode(wd.name)); s.appendChild(mkBtn(wd.k)); row.appendChild(s);
      });
    });
  }
  css.textContent += "pug-g{display:inline}.pug-words{font-size:12px;line-height:1.5;margin:8px 0 0;opacity:.85;grid-column:1/-1;flex-basis:100%}.pug-words>span{display:inline-block;white-space:nowrap;margin:3px 0 3px 10px}";
  var q = [], raf = 0;
  function flush() { raf = 0; var l = q; q = []; l.forEach(scan); glossary(); }
  function queue(x) { q.push(x); if (!raf) raf = setTimeout(flush, 60); }

  function start() {
    scan(document.body);
    glossary(); setTimeout(glossary, 1800); document.addEventListener("click", function () { setTimeout(glossary, 250); });
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        var t = m.target, host = t.nodeType === 1 ? t : t.parentElement;
        if (host && host.closest && host.closest("svg,#stat-pop")) return;
        if (m.type === "characterData") { done.delete(t); queue(t); return; }
        m.addedNodes.forEach(function (a) {
          if (a.nodeType === 3) { if (!done.has(a)) queue(a); }
          else if (a.nodeType === 1 && !(a.classList && a.classList.contains("ii")) && a.id !== "stat-pop" && !(a.closest && a.closest("svg"))) queue(a);
        });
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  window.StatInfo = { scan: scan };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
