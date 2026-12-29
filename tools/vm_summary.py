"""Adds/refreshes the 'About this study' summary in every <page>/visual/index.html (window.VMAP.summary).
Edit SUM below, then run: python3 tools/vm_summary.py   (idempotent; safe to rerun after regenerating pages)"""
import json,re,os
SUM={
"ai-workslop":"Workslop is AI work that looks done and isn’t. The pugs follow it from the sender to the recipient: who serves it, who gets it, and what it does to the sender’s reputation.",
"mario-pipes":"The pugs run 441.8 million copies of Super Mario platform games through a set of pipes, one per adventure, and separate the first release from every later port, remake and collection: which adventure sold the most, which was sold again the most, and which reruns beat the original.",
"gpu-price-performance":"The pugs check 51 AI and graphics chips from 2008 to 2023 for speed per dollar: who set the records, how gaming cards compare with data center chips, what a bigger price buys, and what changes when the math switches to the kind AI uses.",
"big-mac":"The pugs take US$20 on a world tour and count how many Big Macs it buys in 54 places, then look at which burgers have vanished since April 2000, who is stingier than the United States, and what inflation changes.",
"airline-grounding":"The pugs follow one week of U.S. flight cancellations and delays after a failure reported near Chicago: which days and airports took the hit, which airlines flinched, and whether the rest of the world noticed.",
"bears-will-be-boys":"The pugs count the cast of children’s books: which animals appear most, how often the characters are boys or girls, whether luck alone explains the gap, how it changed by decade, and whether readers rate the books differently.",
"bigs-backyard":"A last-one-standing endurance race, run in yards on the clock. The pugs look at who is still running, where and when runners stopped, how lap times and rest changed, and which nations had depth rather than stars.",
"census-century":"Every U.S. census from 1790 to 1900 as a ranking and a map: how states changed rank, how the country filled in dot by dot, which region held the most people, and where growth surged decade by decade.",
"cfb-budgets":"Does money buy a spot in the college football poll? The pugs compare the budgets of 68 teams with their AP rank, spot who ranks above or below their budget, and test conferences and dog-versus-cat nicknames.",
"deadliest-animals":"Which animal should a pug actually fear? The pugs rank animals by human deaths, picture 100 victims, notice that humans are on the list too, and ask whether such precise-looking numbers deserve trust.",
"himalayan-climbing":"Climbing deaths in the Himalaya, centered on Everest: where the crowds are, how hired staff are affected, the risk at the summit, how risk changed over the decades, and where on the mountain deaths happened.",
"hot-air-balloons":"Hot-air balloons in the data: how long they stay in service, who builds them, how big they are, which carry animal names (any dogs?), and how often they are seen in person.",
"likely-phrases":"How do people rank words like “likely” and “almost no chance”? The pugs pit 19 phrases against each other, check whether split votes are coin flips, score each phrase and draw the line from “almost no chance” to “will happen”.",
"mn-turkey":"Minnesota’s turkey business: how much of its poultry is turkey, how it ranks among states, how much of its export value goes to Mexico, and a stress test of how far the turkeys would travel if Mexico said no.",
"more-cowbell":"The pugs chart which artists reached for the cowbell most often, and when the cowbell songs lit up, year by year.",
"new-years-resolutions":"The pugs read 4,950 New Year’s resolution tweets from 2014–15: what people resolved, who did the joking, what a pug would resolve to, and whether a good resolution goes viral.",
"twelve-days-christmas":"The pugs put the 12 gifts of the 2026 PNC Christmas Price Index on one receipt, with 43 years of restated prices: what the flat swans hide, who costs most, what got pricier in 2026, where online shopping differs, and what a pug would send back.",
  "living-planet-index":"The Living Planet Index is the average change in size of monitored wildlife populations, with 1970 set to 1.00. The pugs line up nine series, global, five regions and three habitats, on one shared scale from 1970 to 2020: how big the drop is, when the index halved, where it hurts most, whether the slide is slowing, how sure anyone can be, and whether anywhere rose before it fell.",
"oil-production":"The pugs line up seven oil producers on one relay track, 1900 to 2024: who led each year, who sprinted from the first barrel, where the cliffs are, who is past their peak, and whether the US really came back.",
"periodic-table-ai":"The pugs sort 14 categories of AI startups into a periodic table: where the $137.5B raised by 305 startups sits, where the growth is, whether money chases momentum, and which headline claim the table does not support.",
"measles-comeback":"The pugs climb a fire lookout over US measles: how far reported cases fell after the vaccine, how fast they returned after the dataset ends, and in how many states kindergarten coverage is under the 95% target.",
"pisa-2025":"Across countries in the PISA data, the pugs ask whether AI use or phone bans line up with math scores, which digital factor does, and whether schools teach kids to doubt the robot.",
"services-trade":"The pugs split America’s trade balances with its free trade partners into goods and services: who buys the most services, how much of each goods deficit services cover, which partner is almost all services, and what the total looks like with and without Mexico.",
"squirrel-census":"A squirrel census of New York City parks: where sightings were logged, which parks logged the most, and how squirrel behavior and color differ from park to park.",
"tourism-nights":"How EU regions fill up with nights booked through Airbnb, Booking.com and Expedia: the top regions by month, each region’s high season, how Q4 ranks differ from the year, and which islands carry the heaviest load per resident.",
"uk-temperatures":"The Met Office’s UK mean temperature since 1884: every month, season and year as an animated time series, then how much warmer recent years are, which month warmed fastest, what happened to freezing months, and when normal stopped being normal.",
"ufo-sightings":"A map of 1,317 U.S. UFO reports: which states stand out per million residents once chance is accounted for, what time of day, what shape, and how long sightings lasted.",
"women-conductors":"The pugs read the Maestra timeline of women and nonbinary conductors and music directors on Broadway as one score, one line per woman: who gets a lead title, how recent the substitute bench is, how long the climb takes, who stays for a career, and what is on record in the 14 running shows.",
"world-population":"The world’s 217 economies as circles in a dog park: how few countries make up half of the 8.2 billion people, who moved up since 1960, why growth slows yet still adds millions, and which regions grow or shrink.",
}
for d,s in SUM.items():
    f=f"{d}/visual/index.html"
    if not os.path.exists(f): print("missing",f); continue
    t=open(f).read()
    t=re.sub(r'\n  summary: "[^\n]*",(?=\n)','',t)
    assert t.count('window.VMAP = {\n')==1,d
    t=t.replace('window.VMAP = {\n','window.VMAP = {\n  summary: '+json.dumps(s,ensure_ascii=False)+',\n',1)
    open(f,'w').write(t)
print(len(SUM),"pages")
