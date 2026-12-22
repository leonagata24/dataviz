# per page: (src_default, [(id, key-suffix == id, short, title, sub, src_override)], edges)
T={}
def P(d,src,nodes,edges): T[d]=dict(src=src,nodes=nodes,edges=edges)

P("bears-will-be-boys","Source: Kids book animals (MakeoverMonday dataset), compiled by The Pudding for “Bears Will Be Boys.”",[
 ("c1","Animals","Bears lead the cast, and most of them are boys","37 animals appear five or more times and cover 82% of all characters.",None),
 ("c1b","Ghost girls","Frogs have 1 girl where the genre’s split would give 5","About 1 in 3 characters with a he/him or she/her pronoun is a girl (265 of 824).",None),
 ("c1c","Luck line","5 of 19 animals stray past the luck line, where chance predicts about one","None is a sure outlier.",None),
 ("c2","Decades","The gap narrowed in the 1980s and 90s, then widened again","Female characters went from 24% in the 1950s to a high of 40% in the 1980s, then fell back to 27% in the 2010s.",None),
 ("c3","Goodreads","Goodreads rating and popularity, one dot per book","Readers do not seem to mind either way.","Source: Kids book animals (MakeoverMonday dataset), compiled by The Pudding for “Bears Will Be Boys.” Ratings and rating counts: Goodreads, as collected by The Pudding."),
],[("c1","c1b",.85,"the cast, then the gender split"),("c1b","c1c",.85,"is the split real, or luck?"),("c1","c1c",.6,"which animals beat chance?"),("c2","c3",.7,"does it change the rating?"),("c1","c2",.4,"the gap, decade by decade")])

P("bigs-backyard","Source: Big’s Backyard Ultramarathon World Team Championships (MakeoverMonday dataset), race results from the World Team Championships.",[
 ("attrition","Still running","Who's still running?","Dashed lines mark every 24 yards, which is 100 miles and one full day.",None),
 ("yarddots","Stop dots","Where runners stopped, one dot per runner","",None),
 ("yardhaz","Stop odds","Among runners still going, how likely is a stop here?","",None),
 ("hazard","Night shift","Chance of stopping, by local hour","Most nations started in the afternoon, so the 14:00 spike is mostly runners stopping at 24 yards.",None),
 ("lap","Lap time","Lap time against each runner's own typical lap","",None),
 ("stops","How it ends","How 2026 runners stopped, by how far they got","Share of non-winners in each band of final yards.",None),
 ("depth","Stars or depth","Stars or depth?","A team's score is the total yards of all 15 runners.",None),
 ("rest","Rest","The minutes between loops","Minutes left in the hour after each lap, counted back from the runner's last completed yard.",None),
],[("attrition","yarddots",.9,"from the crowd to each runner"),("attrition","yardhaz",.9,"the dropout as a chance"),("yarddots","yardhaz",.8,"where each stop lands"),("attrition","stops",.6,"and how the race ends"),("hazard","lap",.8,"the clock and the pace"),("hazard","yarddots",.45,"stops by hour of day"),("stops","rest",.6,"rest before the end"),("depth","attrition",.35,"from runners to teams of 15"),("rest","lap",.6,"pace buys rest time")])

P("census-century","Source: U.S. Census Bureau decennial counts, 1790–1900, via the MakeoverMonday dataset.",[
 ("rank","Rank","Rank, redrawn","Every state’s rank from 1790 to 1900, colored by region.","Source: U.S. Census Bureau decennial counts, 1790–1900, via the MakeoverMonday dataset. Original chart: Hewes and Gannett, Scribner’s Statistical Atlas of the United States, Plate 18 (1883)."),
 ("map","Dots","How the country filled in, and where its middle went","Each dot is 100,000 people, colored by region.","Source: U.S. Census Bureau decennial counts, 1790–1900, via the MakeoverMonday dataset. Map outlines: U.S. Census Bureau cartographic boundaries, via us-atlas. Center of population: state-centroid estimate from these counts."),
 ("share","Balance","The balance shifts","By 1900 the Midwest, which had no counted people in 1790, is the largest region at 34.7%.",None),
 ("growth","Frontier","Frontier waves","Growth over each decade, one row per state: darker means faster growth.",None),
],[("rank","map",.6,"ranks, then the map"),("map","share",.8,"from dots to regional shares"),("share","growth",.6,"the frontier moves west"),("rank","share",.5,"states rise, regions follow"),("map","growth",.5,"where each wave landed")])

P("cfb-budgets","Source: CFB roster spending 2026 (MakeoverMonday dataset): estimated 2026 roster budgets and AP Top 25 rankings.",[
 ("kf","Budget vs rank","Ranked teams spend about $13M more than everyone else","Each football is a program: further right means a bigger budget, higher up means a better AP rank.",None),
 ("fl","Spend vs poll","Twenty-five teams spend the most. Seven of them are not in the poll","Of the 25 biggest spenders, 18 are ranked and 7 are not.",None),
 ("pr","Odds","A $10M bigger budget goes with about 5.5 times the odds of being ranked","This curve uses all 68 teams.",None),
 ("gp","Gaps","Georgia, Indiana and BYU ranked far above their budgets. Oregon ranked far below.","Georgia is the 15th-biggest spender of the 25 and ranks 2nd.",None),
 ("cf","Conferences","Of the four conferences, the SEC spends the most and puts the most teams in the poll","Nine of 16 SEC teams are ranked, against 7 of 18 in the Big Ten.",None),
 ("pt","Nicknames","Dog, cat or neither: no sign that a nickname matters for making the poll","The pugs sorted the 68 teams by nickname: 4 dog-family, 13 cat-family and 51 neither.","Source: CFB roster spending 2026 (MakeoverMonday dataset). Nicknames: Wikipedia, List of NCAA Division I FBS football programs, grouped by the pugs."),
],[("kf","fl",.85,"the biggest spenders up close"),("kf","pr",.85,"a bigger budget, better odds"),("fl","gp",.7,"who beat or missed their budget"),("kf","gp",.55,"the stars of the scatter"),("kf","cf",.55,"budgets by conference"),("cf","pt",.4,"does a dog nickname help?"),("fl","pr",.45,"spending vs. getting in")])

P("deadliest-animals","Source: Our World in Data, “What are the world’s deadliest animals” (Mar 9, 2026) and its technical page; via MakeoverMonday Week 37. Estimates for 2023, about three years old.",[
 ("c1","Most wanted","Which animal should a pug actually be afraid of?","A “>” marks a lower bound: OWID says the true number is likely higher.",None),
 ("c2","100 skulls","If the case file had only 100 victims, whose paw prints are at the scene?","","Source: Our World in Data (2023 estimates, about three years old); skulls assigned by the largest-remainder method so the total is exactly 100."),
 ("c3","Groups","Wait, the human is on the list? And what do the dogs have to say?","","Source: Our World in Data (2023 estimates, about three years old); grouping by the pugs."),
 ("c4","Precision","Do the pugs trust numbers that look this precise?","Only the eight animals whose deaths come from one clearly named cause are shown, so the estimates compare like with like.","Source: Our World in Data technical page, “Deadliest animals” (figures read Dec 12, 2026); IHME Global Burden of Disease; WHO; CDC. Data about three to five years old."),
],[("c1","c2",.9,"from rankings to 100 victims"),("c1","c3",.8,"the human makes the list"),("c2","c3",.6,"paw prints, and the human"),("c1","c4",.5,"how precise are the numbers?")])

P("himalayan-climbing","Source: The Himalayan Database via TidyTuesday (2020-09-22); records through spring 2019, about seven years old.",[
 ("c1","Peaks","Does the tallest peak bite the hardest?","Everest has the biggest crowd by far: 15,083 climber-trips.",None),
 ("c2a","Hired staff","Who carries the bag?","Hired staff are 120 of Everest’s 306 deaths (39%), against 29% across all peaks in the file.",None),
 ("c3","After the top","Wait, they made it to the top first?","74 of 5,126 summit climber-trips (1.4%) ended in a death.",None),
 ("c4","Safer?","Safer, or just better equipped?","About 30 climber deaths for every 100 summit trips in the 1980s against about 2 in the 2010s.",None),
 ("c5","Heights","Where on the mountain did Everest’s deaths happen?","Each dot is one death, placed by expedition year and recorded height.",None),
],[("c1","c2a",.6,"Everest’s crowd and its staff"),("c2a","c3",.5,"who carries, who summits"),("c1","c4",.55,"peak risk over the decades"),("c4","c5",.8,"safer, but where are the deaths?"),("c3","c5",.7,"summit deaths by height"),("c2a","c5",.6,"who died, and where")])

P("hot-air-balloons","Source: The Hot Air Balloon Database, via the Hot Air Balloon dataset on Kaggle (MakeoverMonday 2026 Week 45).",[
 ("surv","Survival","How long before a toy ends up in the closet?","Share of balloons still listed as in service, by year built.",None),
 ("mk","Makers","Who makes the giant balls now?","Who built the US-based balloons, by decade built.",None),
 ("size","Size","Is the bed getting bigger?","Balloon size by decade built: the standard settles in, then the big end grows.",None),
 ("ani","Animal names","Are there any dogs up there? And do rescues keep their name?","Animal words in balloon names.",None),
 ("seen","Sightings","Has anyone actually sniffed these?","Balloons seen in person, by year of sighting.",None),
],[("surv","mk",.6,"who built the survivors"),("mk","size",.6,"builders and size by decade"),("surv","size",.5,"do bigger balloons last?"),("ani","mk",.4,"the names behind the makers"),("seen","surv",.5,"sightings of the survivors"),("seen","ani",.3,"sighted, and named")])

P("likely-phrases","Source: pairwise comparisons file (Zenodo 18750055, article by Adam Kucharski).",[
 ("c1","Likely vs rest","Is “likely” just “probable” in a nicer collar?","The chart pits “Likely” against each of the other 18 phrases.","Source: pairwise comparisons file (Zenodo 18750055, article by Adam Kucharski). Share of respondents choosing “Likely” as the higher probability, per matchup, with 95% Wilson ranges."),
 ("c2","Coin flips","When the crowd splits 53 to 47, is everyone flipping coins?","Each of 5,174 respondents saw their first pair again as their tenth.","Source: pairwise comparisons file. Each of 5,174 respondents saw their first pair again as their tenth, with the phrases swapped."),
 ("c3","Ladder","How many different things can a pug actually say?","Strength scores are fitted to all 51,740 answers.","Source: pairwise comparisons file. Bradley–Terry strength scores fitted to all 51,740 answers; ranges are from 1,000 resamples of respondents."),
 ("c4","Matrix","Can the pugs draw a clean line from “almost no chance” to “will happen”?","Each cell shows how often the row phrase was picked over the column phrase.","Source: pairwise comparisons file. Cell = share of people who picked the row phrase as higher than the column phrase."),
],[("c1","c3",.7,"pairs become a strength score"),("c3","c4",.85,"scores line up the phrases"),("c1","c4",.6,"head to head, phrase by phrase"),("c2","c3",.5,"do the scores agree?"),("c1","c2",.5,"when a pair splits 53 to 47")])

P("mn-turkey","Source: Minnesota Department of Agriculture, Minnesota Turkey Fact Sheet (2023). The year of the shares is not labeled, so the data is about three years old.",[
 ("waffle","Poultry","What fraction of Minnesota's poultry is turkey?","Each square is 1% of Minnesota's poultry production.",None),
 ("states","States","Minnesota leads, by a nose and a half","Share of U.S. turkeys raised, by state: Minnesota 18%.",None),
 ("markets","Markets","One customer is doing most of the shopping","Mexico takes 71% of Minnesota's turkey export value.",None),
 ("flow","Stress test","The Mexico stress test: how far would the turkeys have to go?","Streams run in a straight line from Minnesota, and their width is proportional to estimated dollars.",None),
],[("waffle","states",.6,"the sector, then the state"),("states","markets",.5,"raised here, sold abroad"),("markets","flow",.9,"follow the dollars to Mexico"),("waffle","markets",.4,"turkey’s export story")])

P("more-cowbell","Source: Cowbell Songs, “The List”, via the MakeoverMonday dataset.",[
 ("rank","Artists","Who reaches for the cowbell most","Artists with four or more cowbell songs on the list.",None),
 ("trend","Years","When the cowbell had rizz","Each year is a channel, and every lit light is one song.","Source: Cowbell Songs, “The List”, via the MakeoverMonday dataset. Release years: MusicBrainz (CC0)."),
],[("rank","trend",.85,"who reaches, and when")])

P("pisa-2025","Source: OECD (2026), PISA 2025 Results (Volume I), Tables I.1 and I.6 (CC BY 4.0), via the MakeoverMonday dataset.",[
 ("ai","AI vs math","Did the chatbot do the homework?","Across countries, weekly AI use shows no detectable link with math scores (−0.05).",None),
 ("bd","Bans, focus","Do phone bans actually work?","Bans go with less reported distraction (+0.41).",None),
 ("bm","Bans, math","Phone bans against math score","No detectable link with math scores (−0.15).",None),
 ("cor","Six measures","So does anything digital line up with scores?","Only schools’ capacity to use digital devices tracks math scores (+0.67).",None),
 ("aa","Doubt the robot","Are schools teaching kids to doubt the robot?","In all 85 countries, more students were taught to assess AI output than use AI weekly: a median 66% against 48%.",None),
],[("ai","aa",.8,"using AI vs. doubting it"),("bd","bm",.9,"bans: distraction, then scores"),("ai","cor",.6,"does AI line up with math?"),("bm","cor",.6,"bans, math, and the one signal"),("bd","cor",.4,"what digital does track"),("ai","bm",.4,"two tech habits, one score")])

P("tourism-nights","Source: Eurostat, tourism nights booked through online platforms (Airbnb, Booking, Expedia), 2025, via the MakeoverMonday dataset.",[
 ("map","Map","Q4 put Andalucía on top. Pick another month and the map moves","Each EU region is shaded by the nights guests spent in rentals booked through Airbnb, Booking.com and Expedia.",None),
 ("monthly","Months","August is four times January","December (58.7M) is 41% above November (41.6M).",None),
 ("slope","Q4 rank","The Q4 ranking is not the year's ranking","Rank of each region for the full year (left) and for Q4 alone (right).",None),
 ("heat","Seasons","Every region has its own high season","Darker cells are busier months; the outlined cell is the peak.",None),
 ("scatter","Off-season","Cities stay busy after summer. A few Christmas regions jump in December","Each bubble is a region, sized by its 2025 nights.",None),
 ("perres","Per resident","Big totals, small footprints: islands carry the heaviest load","EU average: 2.1 nights per resident.","Source: Eurostat, tourism nights booked through online platforms (Airbnb, Booking, Expedia), 2025, via the MakeoverMonday dataset. Population: Eurostat, 1 January 2025."),
],[("map","monthly",.6,"the map, month by month"),("map","slope",.7,"Q4 rank vs. the full year"),("monthly","heat",.7,"the peaks, region by region"),("heat","scatter",.7,"high seasons, cities, Christmas"),("slope","heat",.4,"ranks shift with the season"),("map","perres",.5,"big totals, small footprints"),("scatter","monthly",.5,"December’s jump")])

P("ufo-sightings","Source: NUFORC reports with images, via the MakeoverMonday 2026 Week 25 dataset.",[
 ("map","Map","Location of UFO sightings","1,317 reports in the United States.","Source: NUFORC reports with images, via the MakeoverMonday 2026 Week 25 dataset. Map outlines: U.S. Census Bureau cartographic boundaries, via us-atlas."),
 ("fun","Luck funnel","19 of 51 states fall outside the luck funnel, where a coin would flag about 3.5","",None),
 ("rate","Per million","The same 51 states, ranked by reports per million residents","New Mexico, Oregon, Arizona, Utah and Washington all sit clearly above the national rate of 4.0 per million.","Source: NUFORC reports with images, via the MakeoverMonday 2026 Week 25 dataset. State populations: U.S. Census Bureau, 2020 Census."),
 ("hour","Hour","Time of day","Peak hour: 7 pm.",None),
 ("shape","Shapes","Reported shape","NUFORC’s 22 shape labels grouped into 7.",None),
 ("dur","Duration","How long it lasted","",None),
],[("map","rate",.8,"dots become rates per million"),("map","fun",.6,"is it more than luck?"),("fun","rate",.9,"outside the funnel, ranked"),("hour","shape",.6,"when, and what shape"),("shape","dur",.6,"shape, and how long"),("hour","dur",.6,"the hour and the duration"),("map","hour",.35,"where, then when")])

P("world-population","Source: World Bank, SP.POP.TOTL, 1960 to 2025 (2025 estimated).",[
 ("c0","Dog park","The dog park, resized","Each circle is one of the 217 economies: first its area, then its 2025 population.","Source: population from World Bank, SP.POP.TOTL, 2025 (estimate). Area and map position: mledoze/countries; country borders: Natural Earth."),
 ("c1","Half the park","How many countries does it take to fill half the dog park?","Seven countries hold 51.2% of the 8.2 billion people in the 2025 estimate.","Source: World Bank, World Development Indicators, SP.POP.TOTL, 2025 midyear estimate (a modeled estimate, not a count)."),
 ("c2b","Ranks","Who took the leash?","Rank among all 217 economies, 1960 against 2025.","Source: World Bank, SP.POP.TOTL, 1960 and 2025. West Bank and Gaza has no values before 1990 and is not ranked in 1960."),
 ("c3a","Growth","The pack’s growth rate more than halved, so why do we still add 74.5 million a year?","",None),
 ("c4","Regions","Where are the puppies, and who is shrinking?","By World Bank region, as a percent of the world total.",None),
],[("c0","c1",.9,"from circles to half the park"),("c0","c2b",.6,"who moved up since 1960"),("c2b","c4",.5,"the ranks, by region"),("c3a","c4",.6,"slower growth, still adding"),("c0","c4",.5,"economies by region"),("c1","c3a",.5,"the half, then the growth")])

P("space-launches","Source: launch table of the MakeoverMonday Week 26 file (Voronoi), October 4, 1957 to June 26, 2026.",[
 ("map","Launch map","Cape Canaveral leads 2016–26 with 509 of 1,809 launches; Plesetsk led 1957–91 with 1,383 of 3,683","Bubble area is the launches from a site in the period, on the same scale for every period.",None),
 ("cad","Busy sky","330 launches in 2025, 2.4 times the Cold War peak of 139 in 1967","Without the file’s Starlink-flagged flights, 2025 still has 208.",None),
 ("lat","Latitude","Plesetsk (63°N) logged 1,686 launches, the most of any site, while launches within 30° of the equator rose from 15% to 48%","The file has no mission or orbit columns, so it cannot say why.",None),
 ("fail","Failures","5% of 2016–26 launches failed, down from 9% in 1957–91; Falcon 9 has 3 failures in 656","The small country groups have wide ranges, so this is not a ranking.",None),
],[("map","lat",.9,"where, and how far north"),("map","cad",.6,"sites, then the surge"),("cad","fail",.6,"busier, but safer?"),("lat","cad",.4,"south, and busier"),("map","fail",.3,"which sites fail")])

P("gen-z-betting","Source: Betterment 2026 Retail Investor Survey (MakeoverMonday dataset); online, Mar 27 to Apr 3, 2026, 250 U.S. retail investors per generation.",[
 ("c1","Half of Gen Z","Did half of Gen Z investors really move investing money to a bet?","Yes, at least once: 52% of Gen Z against 31% of Millennials, 10% of Gen X and 4% of Boomers.",None),
 ("c2","Age or era","Is it the generation, or just being young?","The steps down are 21, 21 and 6 points and all are clear, but one survey cannot separate age from generation.",None),
 ("c3","Plan or detour","Plan or detour?","At least 26 of Gen Z’s 52 points cannot be people who call betting part of their plan.",None),
 ("c4","The bowl","How much does the “24% overall” depend on who is in the bowl?","The overall figure runs from 15% with no Gen Z to 52% with only Gen Z.",None),
],[("c1","c2",.9,"the levels, then the steps"),("c1","c3",.8,"how many call it a plan?"),("c1","c4",.7,"from groups to the average"),("c2","c3",.45,"age, era and intent"),("c3","c4",.4,"two questions, one average")])
P("services-trade","Source: U.S. Bureau of Economic Analysis, via Voronoi (MakeoverMonday 2026 Week 31 file). The file states no year; read as 2024, about two years old and since revised.",[
 ("c1","Ranking","Four partners hold 90% of the U.S. services surpluses: Canada, Singapore, Australia and South Korea","Canada (+$34.9B) and Singapore (+$27.2B) alone hold 63%.",None),
 ("c2","Offset","Services cover 49% of the goods deficit with Canada, 16% with South Korea and 1% with Mexico","Across the three, services cover 15% ($48.1B of $318.3B).",None),
 ("c3","Singapore","Singapore’s $30.2B surplus is 90% services, while Panama’s and Morocco’s are almost all goods","Eight partners with a surplus in both goods and services.",None),
 ("c4","Sum","Across the 15 rows the net deficit is −$184.5B; without Mexico it is −$5.5B","Services trim the goods deficit by a third overall and by 94% without Mexico.",None),
 ("c5","Yard","Mexico’s goods deficit is about 182 containers; services cancel 2.5 of them","Three yards hold about 318 containers of $1B each, and services cancel about 48 (15%).",None),
],[("c1","c2",.8,"from big customers to the kibble bill"),("c1","c3",.7,"services, partner by partner"),("c2","c4",.8,"from offsets to the grand total"),("c3","c4",.4,"who leans on services"),("c1","c4",.5,"the ranking, summed up"),("c5","c2",.9,"the same three partners, as containers"),("c5","c4",.5,"Mexico moves the needle"),("c2","c3",.4,"services against goods")])

P("ai-workslop","Source: BetterUp Labs and Stanford Social Media Lab survey, Harvard Business Review, January 2026, via MakeoverMonday 2026 Week 13. Self-reported.",[
 ('all', 'The table', '200 cups: who fills the workslop can', 'Each cup is 0.5% of respondents, filled to the share of AI work they call slop.', None),
 ('clean', 'Clean cups', '30% say none of their AI work is slop', 'That is 36% of AI users, by their own grading.', None),
 ('send', 'Who spills', '53% of everyone admits to sending some', 'The most common amount above zero is the smallest: 10%.', None),
 ('users', 'AI users only', 'Lids off: 63% of AI users admit to it', 'The 53% includes the 17% who did not use AI.', None),
 ('heavy', 'Heavy pourers', 'One AI user in eight says half or more is slop', '10.4% of everyone.', None),
 ('pour', 'One big can', 'Pooled, about 18% of AI work sent is slop', 'A pug estimate assuming equal amounts of AI work; the heaviest 1 in 8 pour about 47%.', None)
],[('all', 'clean', 0.6, 'the green cups'), ('all', 'send', 0.8, 'everyone who spills'), ('send', 'users', 0.8, 'same people, new base'), ('send', 'heavy', 0.7, 'the fullest cups'), ('heavy', 'pour', 0.7, 'what they add up to'), ('clean', 'users', 0.4, 'two sides of AI users')])
