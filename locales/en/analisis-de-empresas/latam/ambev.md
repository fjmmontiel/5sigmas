---
title: Ambev · Two beers, one average and two energy bills
seo_title: Ambev · Two beers, one average and two energy bills
description: Ambev’s supplier reports a 4% fall in energy use. A comparison per litre shows what else a brewery needs to know to assess the saving.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Supplier iSystems says its AI adjusts 77 machines in Ambev’s brewing process.
- It reports a 76% fall in the standard deviation of process temperature.
- What changes when the brewery makes the same volume with the same recipe?
---

# Ambev · Two beers, one average and two energy bills

{{ include_html("snippets/analisis-de-empresas/latam/ambev/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

Across four readings, one thermometer shows 19, 21, 19 and 21 degrees. Another shows 16, 24, 16 and 24. Both average 20 degrees. If the shift manager sees only the average, the tanks look identical.

This is an arithmetic example. Real temperatures depend on the brewing stage and recipe. At Ambev, a desire to reduce energy use led the group to work with automation company iSystems. The supplier chose to tell the story through the stability of process temperature. [iSystems industrial case study](https://isystems.ai/case/ambev/).

{{ include_html("snippets/analisis-de-empresas/latam/ambev/media.html", anim_shell="on") }}

## How much Ambev sells

The Brazilian company produces and sells beer and non-alcoholic drinks. It sold about 175.83 million hectolitres across its markets in 2025, down from 181.92 million in 2024. A hectolitre is a hundred litres. That puts group sales at around 17.58 billion litres for the year. [2025 Form 20-F, sales volumes](https://www.sec.gov/Archives/edgar/data/1565025/000129281426000640/abevform20f_2025.htm).

Net sales fell 1.4%, from R&#36;89,452.7 million to R&#36;88,242.5 million. Volume shrank 3.3% while net revenue per hectolitre rose 2.1% to R&#36;501.9. The difference between the two rates helps explain why revenue held up better than litres sold. [Annual results](https://www.sec.gov/Archives/edgar/data/1565025/000129281426000640/abevform20f_2025.htm) and [Ambev historical figures](https://ri.ambev.com.br/visao-geral/destaques-financeiros/).

{{ include_html("snippets/analisis-de-empresas/latam/ambev/volumen.html", anim_shell="on") }}

Beer sold in Brazil accounted for R&#36;40,230.6 million. Even this figure, closer to the plants in the case study, covers the entire Brazilian beer business. To assess one compressor, we would have to identify the precise lines it cools. [Brazil sales breakdown](https://www.sec.gov/Archives/edgar/data/1565025/000129281426000640/abevform20f_2025.htm).

### Investment rose in Brazil and fell elsewhere in the group

In [its 2024 accounts](https://www.sec.gov/Archives/edgar/data/1565025/000129281425000831/abevform20f_2024.htm), Ambev reported expenditure on property, plant and equipment and intangible assets of 4.7491 billion reais. Brazil accounted for 2.838 billion. In [the 2025 financial year](https://www.sec.gov/Archives/edgar/data/1565025/000129281426000640/abevform20f_2025.htm) the consolidated amount fell to 4.5905 billion and the Brazilian figure rose to 3.0452 billion. For a company selling a control system to a Brazilian brewery the group trend could send the wrong signal.

{{ include_html("snippets/analisis-de-empresas/latam/ambev/capital-publicado.html", anim_shell="on") }}

By subtraction, other markets received 1.9111 billion in 2024 and 1.5453 billion in 2025. A decline of 365.8 million outside Brazil more than absorbed the domestic increase of 207.2 million. Brazil’s share rose from about 60% to just over 66%. A reduction in consolidated spending can coincide with substantial replacement of equipment relevant to the supplier.

It is worth reading to the end of the investment list. Ambev includes automation, quality control and information technology alongside replacement bottles and crates, packaging lines, warehouses, coolers and a new glass plant in Paraná. Management could spend more automating packaging manufacture while leaving boiler settings in its breweries untouched.

To find Leaf expenditure I would start with the site name and system acceptance date. I would look for the cost of new sensors and connections to plant controllers. Then I would add invoices for model maintenance and the time contributed by process staff. The financial documents cited do not provide a separate amount attributable to the vendor’s AI.

## From the thermometer to the equipment

According to iSystems, its Leaf software uses AI to control process variables across 77 machines including boilers, evaporators and refrigeration compressors. It analyses hundreds of data points every second and sends commands to the equipment in real time under predefined rules. [Supplier description](https://isystems.ai/case/ambev/).

<figure>
  <img src="/assets/images/ambev/contexto.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="Drinks chilled in a São Paulo supermarket refrigerator">
  <figcaption>Context photograph. Drinks chilled in a São Paulo supermarket refrigerator. Display temperature and equipment performance determine whether products reach the point of sale cold.<br><small><a href="https://commons.wikimedia.org/wiki/File:Drinks%20in%20a%20supermarket%20fridge.jpg">Wilfredo Rodríguez (Wilfredor)</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a></small></figcaption>
</figure>

Consider a line that suddenly receives more hot liquid. A controller that reacts late may overcool it just as the flow drops again. To check whether the system anticipates the change, we would want three traces on a shared clock. One for the incoming flow, one for the command sent to the equipment and one for the resulting temperature.

{{ include_html("snippets/analisis-de-empresas/latam/ambev/control.html", anim_shell="on") }}

### Steam at Cachoeiras de Macacu

A clue to what might change alongside the software appears in [Ambev’s account of steam at its plants](https://www.ambev.com.br/sites/g/files/wnfebl5836/files/2023-05/Annual%20and%20ESG%20Report%202023.pdf#page=64). Installation of biomass boilers in Brazil dates back to the turn of the century. In the period covered by the report, fourteen operations produced steam from renewable fuels such as biomass or vegetable oil. Work on changing the source of heat had been under way for years.

In 2022 the company inaugurated its first Brazilian brewery using landfill biomethane at Cachoeiras de Macacu in Rio de Janeiro state. Ambev already used the fuel from other sources. It explains that the change came alongside efforts to reduce steam consumption and that both vegetable oil use and residual emissions fell.

To distinguish the effects I would request the mass of steam delivered to the process per accepted hectolitre and the fuel used per tonne of steam at equivalent pressure and temperature. If the first ratio falls I would look for a change in brewing. If the second improves I would start with steam generation. A different fuel source can change emissions with both ratios stable.

The Rio brewery illustrates what belongs in a brewery change log. The iSystems case identifies equipment types and leaves their locations unspecified. Attributing Leaf results to Cachoeiras would first require confirmation that the site was in the sample.

### Two sets of twenty-two plants

In [the 2023 update](https://www.ambev.com.br/sites/g/files/wnfebl10941/files/2024-06/Relato%CC%81rio-Anual.pdf#page=67), Ambev put the number of Brazilian operations producing steam with renewable fuel at about twenty-two. The Colorado brewery in Ribeirão Preto joined Cachoeiras de Macacu in using landfill biomethane. The fuel list covered biomass, vegetable oil and biomethane.

The next paragraph of the same report features another count of twenty-two plants. These use biogas recovered at effluent treatment facilities to generate steam. One further plant uses it to produce electricity. The second count organises the information by the use of fuel recovered on site. The first uses the renewable origin of fuel used in Brazil.

Before adding the lists I would request a code for each site along with country, months active and the fuel feeding each boiler. A plant can use the gas it recovers on site and buy fuel to cover peak days. The last unit of steam saved might displace the most expensive fuel of the month.

In talks with the control supplier I would bring two shifts with equal steam savings and different prices for the fuel displaced. One avoided an outside purchase. The other freed gas the plant had already produced. To value that second shift I would look for where the surplus could be used and what expenditure it displaced there.

## What fell by 76%?

The supplier reports a 76% reduction in the standard deviation of process temperature and a 4% drop in energy use. A starting standard deviation of two degrees would fall to 0.48 degrees at that rate. The average could stay exactly where it was. [Results reported by iSystems](https://isystems.ai/case/ambev/).

{{ include_html("snippets/analisis-de-empresas/latam/ambev/dispersion.html", anim_shell="on") }}

The public case study leaves questions about which plants and dates were compared, the mix of recipes and the litres produced. Applying 4% to Ambev’s entire annual energy bill would be risky. Output from the equipment studied and group sales cover different populations.

Ambev already reports another resource per unit of output. [Its account of water use](https://www.ambev.com.br/sites/g/files/wnfebl10941/files/2024-06/Relato%CC%81rio-Anual.pdf#page=68) puts the 2023 average at 2.37 litres per litre of beverage. The measure spans more production than the batches studied by the control supplier. I would use it as an example of how to publish a comparable series without using the average to estimate consumption on one line.

For a plant decision I would ask maintenance to reconcile cleaning cycles and quality staff to identify released batches. A schedule grouping similar recipes may require fewer washes. I would repeat the comparison holding production sequence fixed. If the saving disappears, plant scheduling deserves some of the budget earmarked for the controller.

### The question left after the 76% figure

I would ask the vendor for the distance between mean temperature and the temperature the brewer requests at each point. A signal that settles one degree above target can have a standard deviation close to zero. Whoever releases the batch will want to know how long it spent outside the limits defined for that recipe.

Even the four values at the beginning admit two readings. If the first thermometer moves from 19 to 21 twice in four minutes, the response required of the system will differ from what is expected if readings are an hour apart. In the latter case much of the time remains unobserved. I would keep the original sampling frequency when repeating the comparison.

Another check separates start-up from steady operation. A manufacturer may decide that measurement begins once operating temperature is reached. If the new controller takes longer to get there, the interval missing from the statistic consumes part of the shift. To calculate line capacity I would include the time from the first charge to handover to the next process.

## The finished-litre test

Start with a line using a hundred units of energy to make a hundred litres. If energy falls to 96 and production holds steady, each litre takes 4% less energy. If output also falls to 96 litres, energy intensity is unchanged. At just 90 litres, it rises by about 6.7%.

{{ include_html("snippets/analisis-de-empresas/latam/ambev/litros.html", anim_shell="on") }}

I would compare batches of the same recipe and size at a similar inlet temperature. Count litres that pass quality control and include the cost of reprocessing a batch. Once the temperature settles, how many more litres make it into bottles on the same energy budget?

### The alternative that fits inside a heat exchanger

In [its 2022 report](https://www.ab-inbev.com/assets/pressreleases/2023/AB%20InBev_2022%20ESG%20Report_FINAL.pdf#page=39), AB InBev explains how wort passes through a cooler before yeast is added. According to the group, increasing the size of the cooler can reduce the energy used at that stage by about 6%. It is a hardware option that an investment manager can examine alongside an advanced control proposal.

If wort cooling accounted for a tenth of plant consumption, cutting that stage by 6% would move the main meter by 0.6% with all else equal. One tenth is an assumption for the calculation. It would have to be measured at each brewery before comparing the result with the 4% reported by iSystems.

If both investments are approved, I would measure a production run after the first and before the second whenever the shutdown schedule allows it. A larger exchanger could leave the controller less room for improvement or let it work at a temperature previously beyond reach. A joint proposal should commit to one figure at the line outlet.

## When brewing coincides with cleaning

The chilled-water circuit documented by [TSMC](https://esg.tsmc.com/en-US/articles/265) isolates a particular use. At a brewery the main meter may also cover cleaning between recipes. If batching production reduces cleaning cycles, part of the saving comes from order sequence. I would compare production, changeover and standby energy before crediting the controller.

The [TSMC team describes collecting half a million operational records](https://esg.tsmc.com/en-US/articles/265) and combining them with machine performance curves. The installation includes a chiller, pumps and a cooling tower. The program calculates how much the system would consume at different operating temperatures and adjusts the selection as load or outside conditions change.

{{ include_html("snippets/analisis-de-empresas/latam/ambev/decision.html", anim_shell="on") }}

Moving from medium to high flow saves five kWh at the compressor in the example and costs twelve more at the pump. A manager receiving only the compressor reading has good reason to choose the option that ultimately costs the factory seven extra kWh. At a site supplying two lines I would also check which one was calling for cooling at the time.

### What Manchester lets us compare

In the UK, [Heineken announced a £25 million investment](https://www.heineken.co.uk/media/a-city---united) in a heat pump network to recover and distribute heat between brewing and packaging in Manchester. In [the update published in September 2026](https://www.heineken.co.uk/media/heineken-uk-cuts-manchester-brewery-carbon-emissions-intensity-by-42), it put the investment at £28.2 million and reported a combination of capital expenditure and a government grant. The calculation for the plant owner depends on the share it ultimately financed.

The release offers one particularly useful detail for Ambev. Heineken compares July to December 2025 with the same months of 2024. It puts the fall in natural gas consumption at the site at 33% and the decline in CO₂ emissions intensity at 42%. The latter uses kilograms per hectolitre. A plant could cut gas use by buying more electricity while also changing the volume packaged.

To compare the UK investment with improved process control in Brazil I would request the full bills for both sources of energy, production and the emissions intensity of each energy source. The percentages available let us compare the quality of public reporting. We still need matching units and boundaries to decide which project contributes more to earnings.

## The part of the bill driven by use

The supplier can observe steadier temperatures without seeing the plant’s contract. I would distinguish minimum-purchase agreements from contracts billing every MWh. This example assumes the entire reduction translates into purchases avoided.

{{ include_html("snippets/analisis-de-empresas/latam/ambev/contraste-economico.html", anim_shell="on") }}

At 150 MWh the surplus is 15,000 reais. If forty fall within a minimum the plant still pays, the remaining 110 recover just 55,000. Contract renewal timing could decide which brewery goes first.

### When to renegotiate

At those prices the plant needs 120 MWh of savings to reduce the bill to cover the cost. If it eliminates 150, thirty can be caught in the minimum without producing a loss. In the case involving forty, recovering the value of ten would balance the account. That figure can inform the guaranteed volume offered to the energy supplier at renewal.

Suppose the utility allows a lower minimum in return for five extra reais on every MWh still purchased. Recovering all forty MWh would be worth another 20,000 reais before the price increase. With 4,000 MWh of remaining purchases, the new price would consume that entire benefit. The same proposal might work on a small line and prove expensive for the plant signing the contract.

## Tasting after the change

Quality would retain batches from both settings with matching recipe and age. I would compare rejections, rework and filling yield. If foam reduces usable litres, the relevant measure is energy per litre shipped. A tank finishing earlier may transfer volume recovery costs to packaging.

Alongside the tasting I would review the decisions the operator made at the end of each shift. A manual correction to a setpoint might have protected the batch and produced impeccable beer. A record containing only the quality result could make the run look entirely autonomous to the supplier. I would keep the controller version, time of intervention and reason recorded by the person in charge.

To decide whether the configuration travels to another plant I would review exceptions with the receiving team. A correction that takes someone with years on this line a few minutes might require a call to the manufacturer elsewhere. The cost of handling that call in the middle of the night belongs in the expansion proposal.

## Who handles the next adjustment

iSystems presents Ambev’s case with Leaf, an AI controller applied to an industrial process to keep variables within operating conditions. [The provider’s case study](https://isystems.ai/case/ambev/) publishes no energy series, baseline or count of adjustments local teams resolved without support. Before extending the control to another plant, the brewery needs to know whether operators can sustain it when a recipe or equipment deviation appears.

{{ include_html("snippets/analisis-de-empresas/latam/ambev/umbral-operativo.html", anim_shell="on") }}

During a production run, a setpoint may change because of input temperature, cleaning or recipe. A local operator must decide whether the recommendation still applies and reverse it if the product approaches a quality limit. If every deviation requires a provider call, the line may stay stable during commissioning and lose that stability once support ends. Dependence also carries a response cost and risks delaying the next batch.

The chart is hypothetical and compares one hundred adjustments outside the expected range. In the first stage, assume 48 are resolved by the plant team and 52 escalated to the provider. With training on temperature, cleaning and recipe limits, 76 are resolved locally and 24 need outside support. After a documented handover and a night-shift rehearsal, 89 are resolved at the plant and 11 escalated. These are adjustments, not Ambev data or energy savings published by iSystems.

The threshold for starting a replication without continuous support would be no more than fifteen escalations per hundred adjustments. The first state requires keeping the provider available and avoiding a rollout commitment to another factory. The second improves autonomy, but nine cases remain above the gate; check whether they cluster around one recipe or cleaning process. The third supports a supervised local trial, provided all eleven cases are classified and no quality correction is left without an owner.

In the real operation, I would retain controller version, recipe, input condition, recommended adjustment, operator response, resulting product and support calls. Recipe changes should be separated from sensor faults because they need different responses. For each cohort I would measure energy per saleable hectolitre, held batches and provider hours. The control story matters only if beer quality holds and operators handle deviations without disproportionate recurring cost. The test would change direction if the system saves energy but needs outside support at every product transition.

## Check the cold-chain temperature at the point of sale

The operating question is whether a point-of-sale cooler keeps the product within its required range and whether the shopkeeper can act in time. Ambev’s FAQ lists main production facilities and the distribution of operations by country, but it does not provide store temperature readings. [Ambev production sites and operating footprint](https://ri.ambev.com.br/perguntas-frequentes/)

The English FAQ describes a business that manufactures, distributes and sells beverages in several countries. That scale explains why a pilot should separate results by store and route instead of extrapolating one cooler alert to the whole network. [manufacturing and distribution across markets](https://ri.ambev.com.br/en/faqs/)

Ambev’s annual and sustainability reports page is a catalogue of corporate publications. A cold-chain alert should be evaluated against sensor readings, calibration status, spoilage and service visits for the specific asset. [annual and sustainability report catalogue](https://ri.ambev.com.br/relatorios-publicacoes/relatorios-anuais-e-sustentabilidade/)

Ambev’s corporate history summarizes how its manufacturing and distribution network developed across the Americas. It gives context on the range of operations, but cannot establish cold conditions at a specific shop. [the development of Ambev’s distribution network](https://ri.ambev.com.br/visao-geral/historico/)

For 2025, Ambev reports net revenue of BRL 88.242 billion and capital expenditure of BRL 4.590 billion. Those are company-wide figures, not cold-chain measures; the pilot decision should use spoilage and service visits per cooler. [2025 financial indicators and units](https://ri.ambev.com.br/en/overview/financial-highlights/)

Ambev’s filing index separates financial statements, results releases and presentations. That matters because cooler savings should be checked against operating costs and service data rather than inferred from consolidated sales. [CVM and SEC filings index](https://ri.ambev.com.br/relatorios-publicacoes/publicacoes-cvm-sec/)

The English history page describes Ambev’s production, bottling and distribution across regions. At the point of sale the decision remains local: confirm the reading, identify an owner and record whether an intervention avoided spoilage without adding unnecessary visits. [Ambev manufacturing and distribution in the Americas](https://ri.ambev.com.br/en/overview/history/)

A useful test begins with one route and a small set of participating shops. Record cooler identifier, product, setpoint, sensor calibration date, temperature readings, alert time, response owner and outcome. A temperature excursion should be counted only when the reading persists beyond the agreed operating window and the sensor is online. If a sensor has stopped reporting, the dashboard must show missing data rather than a normal temperature.

Compare matched coolers on similar routes and weeks. One group can use the alert workflow while another follows the existing manual check. Track time from the first confirmed excursion to an inspection, repeat service visits, spoiled cases and days when product was unavailable. Keep promotions, delivery timing and ambient conditions visible because each can change stock turnover or equipment load.

The decision is whether the alert helps a shopkeeper protect stock sooner without adding unnecessary technician visits or moving the cost to the retailer. A lower average temperature alone is not success if the product remains unavailable or the system generates false alarms. If a manual thermometer and a clear escalation path achieve the same result, that simpler process is the relevant alternative. Ambev’s public production and finance figures describe company scale, but they cannot substitute for these store-level observations.

## The first month without the supplier

I would repeat measurement once local staff take over adjustments. Intervention logs would show whether ongoing support is needed to preserve stability reached at commissioning.

I would seek the first replication at a plant with the same refrigeration equipment and a different recipe mix. If stability holds and consumption per litre falls again, I would have a reason to try a second compressor make. If the result disappears on days with frequent product changes, I would spend the next budget on understanding what happens between the end of one beer and the start of the next.
