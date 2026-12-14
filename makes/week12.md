# Week 12 – AI & Ecology

## The Artifact

**The "Cloud" Is Thirsty:** an interactive data piece on the water AI data centers use, counted in Olympic swimming pools, from Microsoft in West Des Moines, Iowa, to Google in The Dalles, Oregon, to every data center in the US. A slider turns your own daily AI prompts into liters of water per year.

<iframe title="Interactive chart: AI data center water use shown as Olympic swimming pools, with a calculator for your own prompts" src="makes/week12-water.html" width="100%" height="1150" frameborder="0"></iframe>

[Open it full screen](makes/week12-water.html)

## Process Notes

I researched water use figures from four sources: the Associated Press on Microsoft's data centers in West Des Moines, The Oregonian on Google in The Dalles, a Lawrence Berkeley National Laboratory report on all US data centers, and a UC Riverside study on how much water AI responses use. I gave these figures to ChatGPT, which built the interactive page. I chose Olympic swimming pools as the unit because huge numbers like 17 billion gallons are hard to picture, and I added the prompt slider so visitors could connect the big numbers to their own AI use.

## Reflection

Research Documentation: 
For my interactive graphic I used four different sources. An Associated Press article from 2023 on Microsoft's West Des Moines data centers and a 2024 report from The Oregonian on Google in The Dalles, gave me water use figures in both cities. Additionally, The Lawrence Berkeley National Laboratory's 2024 report on US data center energy use provided the national estimate of about 17 billion gallons of direct water use in 2023. I used the "Making AI Less Thirsty" study by researchers at UC Riverside to find the estimate of roughly 500 ml of water per 10 to 50 AI responses. The hardest data to find is how much water is used at a specific data center. Companies publish sustainability reports but they typically include global statistics and rarely the numbers for singular data centers. The Dalles figure was only reported because of The Oregonian’s relentless effort even though the city tried to hide it. Finding these metrics are not a research problem, the information is hard to find because those in power want them hidden. They know the research will not depict that they are destroying the environment. Yet, they don’t care because they are making so much money off of it. Several uncertainties exist within the numbers represented in the graphic. The concept of withdrawing water versus consuming it must be understood. Withdrawal is the total amount of water taken from a source, like a river, aquifer, or city supply. Consumption is water that doesn't return to the local watershed, mostly because it evaporates. Sources don’t always specify which they mean when reporting about water usage in cities and towns. Also, the national figure I used factored in only cooling water at the data center, not the water used to generate its electricity, so the true total would be even higher. The per-prompt estimates vary across studies and come from models that are a couple years old, so the sliders and visualization are rough guides not measurements. Finally, converting gallons to Olympic pools is a rounded comparison to provide a visual, not a precise unit. 

Artist Statement: 

The environmental cost that concerned me most was obviously the volume of water. It’s scary to think that data centers are using our water at such an alarming rate. But, what’s honestly even more scary than the environmental cost is how hard cities and towns are having to fight to find out how much of their own water a company is using. We can picture all of these gallons of water as Olympic swimming pools and be afraid, but secrecy is even worse. Communities have no way of knowing whether the trade off benefits them or not, they just have to trust the companies. And, AI could be sustainable, but not the way it’s being built right now. Water and energy use need to be reported for every individual site, data centers have to be kept out of drought-stricken regions, and we need cooling systems that recycle water instead of evaporating it. These decisions must be made by companies and regulators, we need to rely on regulations and not users’ guilt. That doesn’t remove mine or any other users’ responsibility. We can all use AI more deliberately and stop constantly reaching for it as a crutch. Furthermore, we can stay informed and fight for transparency and force the state to rethink how it allocates water because we can’t allocate it ourselves. 

## Attribution & AI Use

- Tools used: ChatGPT (built the interactive HTML page)
- AI prompts (summary): Asked ChatGPT to turn my water-use figures into an interactive page showing each location in Olympic swimming pools, with a slider for daily AI prompts.
- What AI generated: The HTML, CSS, and JavaScript code for the page and its layout.
- What you changed or decided: I found and chose the sources and figures, picked the three locations, chose the swimming-pool comparison and the prompt slider, and decided how the page should explain uncertainty in the numbers.
