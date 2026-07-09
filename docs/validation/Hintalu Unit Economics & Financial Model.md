# Hintalu Unit Economics & Financial Model

> **Purpose:** Define the financial model, unit economics, revenue streams, cost structure, scenario analysis, and investor-facing economic logic for Hintalu AgriTech.
> **Primary Use:** Founder Institute application, investor data room, pilot planning, financial validation, and internal decision-making.
> **Related Documents:** `Hintalu Pilot Validation Protocol.md`, `Hintalu Data Room & Metrics Dictionary.md`, `itik-protein-research.md`, `maggot-bsf-deep-dive.md`, `Hintalu 2nd Brain.md`

---

## 1. FINANCIAL MODEL PRINCIPLE

Hintalu must not be evaluated only as a duck egg farm.

Hintalu should be evaluated as a staged agritech venture:

```text id="5ij2vj"
Stage 1: Premium duck egg production
Stage 2: Controlled circular feed system
Stage 3: Farm-feed-market intelligence platform
```

The first financial model should prove:

```text id="5grxs0"
Can we reduce feed cost per egg?
Can we maintain egg productivity?
Can the Circular Protein Loop and biomass be produced at reasonable cost?
Can the pilot generate measurable margin improvement?
Can this system scale beyond one farm?
```

### 1.1 Core Financial Thesis

> If Hintalu can reduce feed cost per egg while maintaining egg output, animal welfare, and product quality, the business becomes economically defensible.

### 1.2 Most Important Financial Metric

The most important metric is not:

```text id="4yc8vc"
feed cost per kg
```

The most important metric is:

```text id="qmsnqf"
feed cost per egg
```

Because feed that is cheaper per kg is useless if egg output drops.

---

## 2. BUSINESS MODEL OVERVIEW

### 2.1 Stage 1 — Premium Duck Egg Sales

**Product:**

```text id="hkk3dd"
Telur Itik Hintalu
premium duck eggs from controlled circular feed environment
```

**Revenue source:**

```text id="i81eba"
egg sales to local consumers
restaurants
retailers
markets
specialty food buyers
```

**Why Stage 1 matters:**

```text id="jhdp25"
creates immediate revenue
controls feed and production data
validates product quality
builds brand credibility
produces real unit economics
```

---

### 2.2 Stage 2 — Circular Feed System / Farm Implementation

After the internal system is validated, Hintalu can offer implementation to partner farms.

Possible revenue:

```text id="b2aozm"
protein loop mini-unit setup
sensor kit installation
feed calculator setup
dashboard setup
training and SOP package
monthly monitoring fee
```

**Why Stage 2 matters:**

```text id="sif8ip"
allows scaling without owning every duck farm
turns Hintalu from producer into system provider
creates B2B revenue
```

---

### 2.3 Stage 3 — Farm-Feed-Market Intelligence Platform

After enough data is collected, Hintalu can become a data and intelligence layer.

Possible revenue:

```text id="o8ven9"
dashboard subscription
feed optimization and market price recommendation
farm benchmarking
early-warning monitoring
data-driven advisory
premium analytics for partner farms
```

**Important:**
Do not pitch Stage 3 as current revenue before Stage 1 and 2 are validated.

Investor-safe framing:

> “We start with egg production to control the environment and prove unit economics. Over time, the data layer becomes the basis for a farm-feed-market intelligence platform.”

---

## 3. REVENUE STREAMS

### 3.1 Primary Revenue — Duck Egg Sales

**Formula:**

```text id="r9c1ci"
Daily Egg Revenue =
eggs sold per day × selling price per egg
```

**Monthly Egg Revenue:**

```text id="vsx6hy"
Monthly Egg Revenue =
daily egg revenue × 30
```

**Annual Egg Revenue:**

```text id="rcgidm"
Annual Egg Revenue =
daily egg revenue × 365
```

---

### 3.2 Secondary Revenue — Frass / Fertilizer

protein loop frass may become a secondary revenue stream or internal fertilizer input.

**Formula if sold:**

```text id="n9w1oh"
Frass Revenue =
frass sold in kg × frass selling price per kg
```

**Formula if used internally:**

```text id="ibysj4"
Frass Value =
fertilizer cost replaced by frass
```

**Investor note:**
Frass revenue should be treated as upside, not core revenue, until there is buyer validation or internal replacement value.

---

### 3.3 Secondary Revenue — Protein Loop Meal

Protein loop meal can be used internally or sold.

**Internal value:**

```text id="13o0ad"
Protein Loop Internal Value =
commercial protein ingredient cost replaced
```

**External sales value:**

```text id="kkihyb"
Protein Loop Revenue =
Protein loop meal sold in kg × selling price per kg
```

**Important:**
For early Hintalu, protein loop production should prioritize internal feed validation before external sales.

---

### 3.4 Future Revenue — System Installation

Potential package:

```text id="ehqrf1"
protein loop unit setup
sensor kit setup
feed calculator
dashboard
training
SOP
maintenance
```

Revenue model:

```text id="nqno8h"
one-time setup fee
+ monthly monitoring fee
+ optional feed optimization advisory
```

---

### 3.5 Future Revenue — Dashboard Subscription

Potential model:

```text id="5h29j0"
Basic dashboard: monitoring only
Pro dashboard: monitoring + feed economics
Premium dashboard: monitoring + early warning + optimization
```

Important:

> Dashboard should not be treated as the first revenue stream. It becomes valuable after the feed and productivity ROI is proven.

---

## 4. COST STRUCTURE

Hintalu costs should be separated into:

```text id="ae2vqv"
CAPEX
OPEX
COGS
R&D cost
pilot validation cost
```

---

## 5. CAPEX — CAPITAL EXPENDITURE

CAPEX is the upfront investment needed to build the system.

### 5.1 Pilot CAPEX

| Category          | Item                                       | Purpose                             | Notes                             |
| ----------------- | ------------------------------------------ | ----------------------------------- | --------------------------------- |
| Barn / pilot site | small setup or partner adaptation          | duck housing or pilot compatibility | may be reduced via partner farmer |
| protein loop system | mini unit, trays, mesh, starter colony     | protein loop                        | start small                       |
| Biomass system    | pond/tub, Azolla, Duckweed, Kangkung setup | biomass loop                        | low-cost prototype                |
| Sensor kit        | ESP32, DHT22, MQ-135, DS18B20, load cell   | data collection                     | MVP hardware                      |
| Camera            | ESP32-CAM / IP camera                      | CV support                          | optional early                    |
| Feed processing   | dryer, grinder, scale, mixer               | feed preparation                    | can start manual                  |
| Dashboard         | hosting/domain/backend                     | data display                        | low-cost MVP                      |
| Lab testing       | egg quality/Omega-3 later                  | claim validation                    | not mandatory day one             |

### 5.2 CAPEX Template

```text id="me9fjz"
Total Pilot CAPEX =
barn setup
+ protein loop unit setup
+ biomass pond setup
+ sensor hardware
+ camera hardware
+ feed processing equipment
+ software/dashboard setup
+ lab testing setup
+ contingency
```

### 5.3 CAPEX Classification

| CAPEX Type           | Must-Have?         | Notes                      |
| -------------------- | ------------------ | -------------------------- |
| protein loop mini unit | Yes                | core protein validation    |
| Azolla/Duckweed pond | Yes                | biomass validation         |
| ESP32 sensor kit     | Yes                | data proof                 |
| Feed scale           | Yes                | feed metrics               |
| Dryer/grinder        | Medium             | can outsource/manual first |
| Camera               | Medium             | useful, not core           |
| Lab testing          | Later              | needed for Omega-3 claim   |
| Large barn           | No for early pilot | avoid overbuilding         |

---

## 6. OPEX — OPERATING EXPENSES

OPEX is the recurring cost to run the operation.

### 6.1 Main OPEX Categories

```text id="2rgv18"
feed ingredients
duck care
labor
electricity
water
protein loop substrate handling
biomass maintenance
sensor/internet cost
packaging
transport
cleaning/disinfection
maintenance
mortality/loss allocation
```

### 6.2 Monthly OPEX Template

```text id="otn0ss"
Monthly OPEX =
monthly feed cost
+ labor cost
+ electricity
+ water
+ packaging
+ transportation
+ protein loop operating cost
+ biomass operating cost
+ maintenance
+ internet/software
+ miscellaneous
```

### 6.3 OPEX Priority

The most important OPEX to control:

```text id="dkwnux"
1. feed cost
2. labor cost
3. mortality/losses
4. energy/water cost
5. packaging and transport
```

---

## 7. COST OF GOODS SOLD — COGS PER EGG

COGS per egg is the direct cost to produce one egg.

### 7.1 COGS Components

```text id="xfodq7"
feed cost per egg
labor cost per egg
utility cost per egg
packaging cost per egg
transport cost per egg
mortality/loss allocation per egg
protein loop/biomass production cost allocation
```

### 7.2 COGS Formula

```text id="0f9g8q"
COGS per Egg =
feed cost per egg
+ labor cost per egg
+ utility cost per egg
+ packaging cost per egg
+ transport cost per egg
+ loss allocation per egg
```

### 7.3 Direct Cost vs Overhead

**Direct cost:**

```text id="7dbh4a"
feed
labor directly related to production
packaging
transport per egg
utilities used in production
```

**Overhead:**

```text id="fjm3vc"
admin
software hosting
R&D
founder salary
marketing
office cost
```

Investor note:

> Keep COGS and overhead separate. Investors need to see whether the egg itself is profitable before overhead.

---

## 8. UNIT ECONOMICS — EGG PRODUCTION

### 8.1 Egg Production Formula

```text id="a1eurx"
Daily Egg Count =
active laying ducks × eggs per duck per day
```

Example:

```text id="0yjr82"
Active ducks = 100
Eggs/duck/day = 0.65

Daily eggs =
100 × 0.65
= 65 eggs/day
```

### 8.2 Daily Revenue Formula

```text id="sodtvy"
Daily Revenue =
daily egg count × selling price per egg
```

Example:

```text id="n30wyc"
Daily eggs = 65
Selling price = IDR 3,500

Daily revenue =
65 × 3,500
= IDR 227,500/day
```

### 8.3 Feed Cost per Day

```text id="osv32f"
Daily Feed Cost =
duck count × feed intake per duck per day × feed cost per kg
```

Example:

```text id="go0pyn"
Duck count = 100
Feed intake = 0.13 kg/duck/day
Feed cost = IDR 10,000/kg

Daily feed cost =
100 × 0.13 × 10,000
= IDR 130,000/day
```

### 8.4 Feed Cost per Egg

```text id="6yy5cd"
Feed Cost per Egg =
daily feed cost / daily egg count
```

Example:

```text id="3azdpw"
Daily feed cost = IDR 130,000
Daily eggs = 65

Feed cost per egg =
130,000 / 65
= IDR 2,000/egg
```

### 8.5 Gross Margin per Egg

```text id="n8pjdr"
Gross Margin per Egg =
selling price per egg - COGS per egg
```

Example:

```text id="ogc121"
Selling price = IDR 3,500
COGS = IDR 2,400

Gross margin =
3,500 - 2,400
= IDR 1,100/egg
```

### 8.6 Gross Margin Percentage

```text id="0y2pbj"
Gross Margin % =
gross margin per egg / selling price per egg × 100
```

Example:

```text id="g3b168"
Gross margin = IDR 1,100
Selling price = IDR 3,500

Gross margin % =
1,100 / 3,500 × 100
= 31.4%
```

### 8.7 5,000-Duck Gross Revenue Scenario

**Flock Profile:**
- Total Population: 5,000 ducks
- Laying Rate: 80%
- Daily Production: 4,000 eggs/day

**Pricing and Gross Revenue Estimates:**
- Selling Price: Rp2,000 per egg
- Daily Gross Revenue: Rp8,000,000 (4,000 eggs × Rp2,000)
- Monthly Gross Revenue: Rp240,000,000 (Rp8,000,000 × 30 days)
- Annual Gross Revenue: Rp2,880,000,000 (Rp240,000,000 × 12 months)
- 2-Year Cumulative Gross Revenue: Rp5,760,000,000

**CRITICAL OPERATIONAL CAVEATS:**
*These numbers represent gross revenues, not net profit. Actual profitability depends heavily on:*
1. **Commercial Feed Base Cost:** The cost of external feed ingredients that make up the remainder of the diet.
2. **Protein Loop & Biomass Production Costs:** Substrate costs, electricity, water, unit maintenance, and drying equipment depreciation.
3. **Labor Costs:** Staff required to feed 5,000 ducks, harvest biomass, manage protein loop units, collect eggs, and pack them.
4. **Mortality & Welfare Losses:** Flock mortality events directly reduce laying population and gross capacity.
5. **Utilities & Housing:** Infrastructure depreciation, electricity for ventilation, lighting, and water supply.

---

## 9. FEED ECONOMICS MODEL

### 9.1 Conventional Feed Model

```text id="9v57sv"
Conventional Feed Cost =
commercial feed price per kg × feed intake per duck per day × duck count
```

### 9.2 Hintalu Feed Model

```text id="h0pd4g"
Hintalu Feed Cost =
internal ingredient cost
+ transitional ingredient cost
+ protein loop production cost allocation
+ biomass production cost allocation
+ processing cost
```

### 9.3 Internal Feed Cost

Internal feed is not free.

Even if ingredients are produced internally, they still have cost:

```text id="2t8mh0"
labor
water
electricity
drying
grinding
rack/pond depreciation
starter culture
failure rate
storage loss
```

### 9.4 Correct Feed Cost Logic

Wrong:

```text id="e65z7x"
Azolla is free.
BSFL is free.
Internal feed is free.
```

Correct:

```text id="wjz5vw"
Internal feed has lower external dependency, but still has production cost.
```

### 9.5 Feed Cost Reduction Formula

```text id="jxcegm"
Feed Cost Reduction % =
(conventional feed cost per egg - Hintalu feed cost per egg)
/
conventional feed cost per egg
× 100
```

### 9.6 Feed Cost Sensitivity

Key variables:

```text id="1ko9sy"
commercial feed price
feed intake
egg output
protein loop production cost
biomass production cost
drying cost
labor
internal feed ratio
```

Investor note:

> Feed cost reduction must be shown per egg, not only per kg feed.

---

## 10. CIRCULAR PROTEIN LOOP ECONOMICS MODEL

### 10.1 Protein Loop Batch Cost

```text id="60qdfa"
Protein Loop Batch Cost =
substrate cost
+ labor
+ electricity
+ water
+ drying
+ unit depreciation
+ starter colony allocation
+ failed batch allocation
```

### 10.2 Cost per kg Fresh Protein Loop Output

```text id="v0c2l7"
Cost per kg Fresh Protein Loop Output =
protein batch cost / fresh larvae output
```

### 10.3 Cost per kg Dried Protein Loop Meal

```text id="59yadk"
Cost per kg Dried Protein Loop Meal =
protein batch cost / dried protein loop meal output
```

### 10.4 Cost per kg Protein Loop Protein

```text id="az8t9z"
Cost per kg Protein Loop Protein =
cost per kg dried protein loop meal / crude protein percentage
```

Example:

```text id="c40lae"
Cost per kg dried protein loop meal = IDR 12,000
Protein = 55%

Cost per kg Protein Loop protein =
12,000 / 0.55
= IDR 21,818/kg protein
```

### 10.5 Protein Loop Economic Success Criteria

BSFL becomes economically attractive if:

```text id="i0f9p8"
cost per kg protein loop protein is lower than comparable commercial protein
batch success rate is stable
drying loss is manageable
labor is not excessive
contamination risk is controlled
feed-grade output ratio is high
```

### 10.6 Protein Loop Economic Risks

```text id="kw5z4n"
larvae yield lower than expected
drying cost too high
batch contamination
substrate inconsistency
labor too high
storage/rancidity loss
feed-grade output lower than total protein loop output
```

---

## 11. BIOMASS ECONOMICS MODEL

### 11.1 Biomass Cost

Biomass is not automatically free.

Cost components:

```text id="7xbdve"
starter culture
pond/tub setup
water
labor
fertility input
harvest labor
drying
milling
loss/crash rate
```

### 11.2 Cost per kg Fresh Biomass

```text id="5r5ecs"
Cost per kg Fresh Biomass =
total biomass system cost / fresh biomass output
```

### 11.3 Cost per kg Dried Biomass

```text id="b9xssy"
Cost per kg Dried Biomass =
total biomass system cost / dried biomass output
```

### 11.4 Biomass Economic Success Criteria

```text id="tv17at"
survives 30+ days
harvestable weekly
low labor burden
low contamination
usable as feed or BSFL substrate
does not reduce duck feed intake when included
```

### 11.5 Biomass Economic Risks

```text id="5svjvf"
pond crash
contamination
low dry matter yield
high drying cost
excess fiber in feed
unstable supply
```

### 11.6 Biomass Use Destination

When using biomass, it is mapped as:

```text id="3hnp0u"
duck feed ingredient
feed-grade protein loop substrate
manure-grade carbon support
compost
discarded
```

---

## 12. SCENARIO MODEL

Hintalu should model three scenarios:

```text id="o4cclp"
Conservative Case
Base Case
Upside Case
```

---

### 12.1 Conservative Case

Assumptions:

```text id="dnln54"
egg output remains moderate
feed substitution small
protein loop cost higher than expected
biomass production unstable
sensor data incomplete
premium price not yet achieved
```

Financial interpretation:

```text id="khtalm"
Hintalu proves learning but not strong economics yet.
Need more pilot iteration.
```

### 12.2 Base Case

Assumptions:

```text id="2000m4"
egg output remains stable
feed cost per egg decreases moderately
BSFL batch success improves
biomass survives
sensor uptime acceptable
premium egg price partially achieved
```

Financial interpretation:

```text id="lbtos2"
Hintalu has enough evidence for FI/investor continuation.
```

### 12.3 Upside Case

Assumptions:

```text id="bfsylk"
egg output stable or improves
feed cost per egg decreases meaningfully
protein loop cost per kg protein is competitive
biomass production stable
premium price achieved
farmer partner wants to continue
buyer demand appears
```

Financial interpretation:

```text id="2ojjk1"
Hintalu has strong early signal for expansion pilot.
```

---

## 13. SCENARIO INPUT TABLE

Use this as the model input template.

| Variable                  | Conservative |  Base | Upside |
| ------------------------- | -----------: | ----: | -----: |
| Duck count                |        input | input |  input |
| Eggs/duck/day             |        input | input |  input |
| Selling price/egg         |        input | input |  input |
| Feed intake/duck/day      |        input | input |  input |
| Conventional feed cost/kg |        input | input |  input |
| Hintalu feed cost/kg      |        input | input |  input |
| Internal feed ratio       |        input | input |  input |
| Mortality rate            |        input | input |  input |
| Egg rejection rate        |        input | input |  input |
| Labor cost/month          |        input | input |  input |
| Utility cost/month        |        input | input |  input |
| Packaging cost/egg        |        input | input |  input |

---

## 14. SCENARIO OUTPUT TABLE

| Output               | Conservative |       Base |     Upside |
| -------------------- | -----------: | ---------: | ---------: |
| Daily eggs           |   calculated | calculated | calculated |
| Monthly eggs         |   calculated | calculated | calculated |
| Monthly revenue      |   calculated | calculated | calculated |
| Monthly feed cost    |   calculated | calculated | calculated |
| Feed cost per egg    |   calculated | calculated | calculated |
| COGS per egg         |   calculated | calculated | calculated |
| Gross margin per egg |   calculated | calculated | calculated |
| Gross margin %       |   calculated | calculated | calculated |
| Monthly gross profit |   calculated | calculated | calculated |
| Payback period       |   calculated | calculated | calculated |

---

## 15. SENSITIVITY ANALYSIS

Sensitivity analysis shows which variables affect profitability most.

### 15.1 Variables to Test

```text id="ygkyx5"
egg selling price
egg/duck/day
feed cost per kg
feed intake per duck
internal feed ratio
protein loop production cost
labor cost
mortality rate
egg rejection rate
premium price adoption
```

### 15.2 Most Important Sensitivities

Ranked by likely impact:

```text id="nh7qbe"
1. egg/duck/day
2. selling price per egg
3. feed cost per egg
4. feed intake
5. mortality
6. labor cost
7. protein loop production cost
8. biomass stability
```

### 15.3 Sensitivity Rule

If a small drop in egg output destroys margin, the feed formula is too risky.

If a small increase in feed cost destroys margin, external dependency is still too high.

If premium pricing is required for profitability, buyer validation becomes critical.

---

## 16. BREAK-EVEN ANALYSIS

### 16.1 Break-Even Egg Price

```text id="647xts"
Break-Even Egg Price =
total direct cost per egg
```

If:

```text id="a3j3ro"
selling price > break-even egg price
```

then each egg contributes positive gross margin.

### 16.2 Break-Even Egg Volume

```text id="5rblpb"
Break-Even Egg Volume =
monthly fixed cost / gross margin per egg
```

Example:

```text id="d5bkii"
Monthly fixed cost = IDR 3,000,000
Gross margin per egg = IDR 1,000

Break-even egg volume =
3,000,000 / 1,000
= 3,000 eggs/month
```

### 16.3 Break-Even Duck Count

```text id="v4g8bs"
Break-Even Duck Count =
break-even egg volume / (eggs per duck per day × 30)
```

Example:

```text id="po5xe8"
Break-even eggs = 3,000/month
Eggs/duck/day = 0.65

Break-even ducks =
3,000 / (0.65 × 30)
= 154 ducks
```

---

## 17. PAYBACK MODEL

### 17.1 Payback Period

```text id="q33t62"
Payback Period =
initial CAPEX / monthly net profit
```

### 17.2 Pilot Payback Warning

Do not over-focus on payback during micro-pilot.

The pilot is designed for validation, not maximum profit.

Use:

```text id="j2tvet"
Pilot payback model
Commercial payback model
```

separately.

### 17.3 Payback Categories

| Payback Period | Interpretation                          |
| -------------: | --------------------------------------- |
|     <12 months | very strong, verify assumptions         |
|   12–24 months | attractive for small agribusiness       |
|   24–36 months | acceptable if scalable                  |
|     >36 months | needs redesign or higher-margin revenue |
|       negative | not viable under current assumptions    |

---

## 18. PREMIUM PRICING MODEL

### 18.1 Product Tiers

| Tier     | Product                    | Claim Level                                        |
| -------- | -------------------------- | -------------------------------------------------- |
| Standard | Telur Itik Hintalu         | controlled circular feed environment               |
| Premium  | Telur Itik Hintalu Premium | better yolk color, traceable feed, better handling |
| Future   | Telur Itik Omega Hintalu   | Omega-3 enriched, lab-validated                    |

### 18.2 Pricing Rule

Do not depend entirely on premium pricing for the model to work.

A strong model should work in this order:

```text id="oaj39c"
1. Survive at normal egg price
2. Improve at premium egg price
3. Scale with feed system revenue
```

### 18.3 Premium Price Validation

Validate through:

```text id="85slma"
restaurant interviews
retailer interviews
consumer willingness-to-pay tests
small batch sales
repeat purchase tracking
quality feedback
```

---

## 19. PILOT FINANCIAL DASHBOARD

### 19.1 Core Dashboard Cards

```text id="knjyqg"
daily revenue
daily feed cost
feed cost per egg
egg/duck/day
gross margin per egg
internal feed ratio
external dependency ratio
protein loop cost per kg protein
biomass cost per kg
sensor uptime
```

### 19.2 Financial Charts

```text id="ki96tl"
Feed Cost per Egg over time
Egg Revenue over time
Gross Margin per Egg over time
Internal Feed Ratio vs Feed Cost per Egg
Egg/duck/day vs Feed Formula
Protein Loop Cost per kg Protein by Batch
Scenario Comparison: Conservative/Base/Upside
Break-Even Duck Count
```

### 19.3 Investor Dashboard Rule

Never show fake financial performance as real data.

Label each chart as:

```text id="lnoy6r"
modeled
pilot measured
projected
scenario
```

---

## 20. FINANCIAL MODEL DATA INPUT TEMPLATE

### 20.1 Flock Input

```text id="m3rcxd"
duck_count
active_laying_ducks
duck_age
breed
mortality_rate
egg_rejection_rate
```

### 20.2 Production Input

```text id="z4wmvh"
eggs_per_duck_per_day
average_egg_weight
egg_selling_price
egg_premium_price
monthly_sales_volume
```

### 20.3 Feed Input

```text id="n8n7ti"
feed_intake_per_duck_per_day
conventional_feed_cost_per_kg
hintalu_feed_cost_per_kg
internal_feed_ratio
external_dependency_ratio
feed_formula_id
```

### 20.4 Circular Protein Loop Input

```text id="4uaeg5"
protein_batch_cost
fresh_larvae_output
dried_meal_output
protein_percentage
frass_output
batch_success_rate
```

### 20.5 Biomass Input

```text id="4z2szc"
Azolla_output
Duckweed_output
Kangkung_output
Moringa_output
energy_crop_output
biomass_cost
biomass_failure_rate
```

### 20.6 Cost Input

```text id="8zx2lq"
labor_cost
electricity_cost
water_cost
packaging_cost
transport_cost
maintenance_cost
software_hosting_cost
lab_testing_cost
```

---

## 21. FINANCIAL MODEL OUTPUT TEMPLATE

```text id="d0kjkk"
daily_egg_output
monthly_egg_output
daily_revenue
monthly_revenue
daily_feed_cost
monthly_feed_cost
feed_cost_per_egg
COGS_per_egg
gross_margin_per_egg
gross_margin_percentage
monthly_gross_profit
monthly_net_profit
break_even_egg_price
break_even_egg_volume
break_even_duck_count
payback_period
```

---

## 22. INVESTOR Q&A — FINANCIALS

### Q1. How much does Hintalu reduce feed cost?

Answer:

> We separate modeled estimates from measured pilot results. The key metric is feed cost per egg, not only feed cost per kg. Our pilot will compare baseline feed cost per egg against Treatment A and B.

---

### Q2. What if cheaper feed reduces egg output?

Answer:

> Then the formula fails. Hintalu’s financial model only counts a feed improvement as valid if feed cost per egg decreases while egg/duck/day, mortality, and welfare indicators remain acceptable.

---

### Q3. Is the Circular Protein Loop really cheaper?

Answer:

> Not automatically. The protein loop has production costs: substrate, labor, drying, unit depreciation, and batch failure risk. We will measure cost per kg dried protein loop meal and cost per kg protein loop protein across repeated batches.

---

### Q4. Can the farm be profitable without premium pricing?

Answer:

> The model should first be tested at normal egg price. Premium pricing improves upside, but the core economic thesis is reducing feed cost per egg while maintaining productivity.

---

### Q5. What is the long-term business model?

Answer:

> Stage 1 is premium duck egg production. Stage 2 is circular feed-system implementation for partner farms. Stage 3 is a farm-feed-market intelligence platform based on proprietary tropical duck-farm data.

---

### Q6. What is the biggest cost risk?

Answer:

> Feed remains the biggest cost risk. The second risk is productivity drop. That is why the pilot focuses on feed cost per egg, not just ingredient replacement.

---

### Q7. What is the biggest upside?

Answer:

> If internal feed production reduces external dependency while productivity remains stable, Hintalu can improve farm margins and later monetize the feed system and data layer across partner farms.

---

## 23. FINANCIAL VALIDATION ROADMAP

### Phase 0 — Model Only

```text id="ecffgy"
literature assumptions
feed formulation model
scenario table
no measured data yet
```

### Phase 1 — Farmer Data

```text id="agv0vz"
feed price from farmers
egg output from farmers
egg selling price
estimated feed cost per egg
```

### Phase 2 — Micro Prototype Data

```text id="q3gn76"
BSFL batch cost
biomass cost
sensor cost
dashboard cost
```

### Phase 3 — Baseline Farm Data

```text id="vgbuxw"
actual feed intake
actual egg output
actual feed cost per egg
mortality
egg rejection
```

### Phase 4 — Treatment Data

```text id="fpx98f"
Treatment A feed cost per egg
Treatment B feed cost per egg
productivity comparison
gross margin comparison
```

### Phase 5 — Scale Model

```text id="3kj9m7"
100 ducks
500 ducks
2,000 ducks
10,000 ducks
partner farm model
system installation model
```

---

## 24. DECISION RULES

### 24.1 Continue

Continue if:

```text id="hg945s"
feed cost per egg decreases
egg output remains stable
mortality does not increase
protein loop production cost is reasonable
biomass production is manageable
farmer is willing to continue
```

### 24.2 Redesign

Redesign if:

```text id="c8os69"
feed cost decreases but egg output drops
protein loop production cost is too high
biomass supply is unstable
labor cost is too high
premium price is required for survival
```

### 24.3 Pivot

Pivot if:

```text id="9t1qbi"
egg production margin remains weak
feed system is valuable but egg brand is not
farmers want the system but not partnership
protein loop module is more commercially attractive than eggs
dashboard has more demand than production
```

Possible pivots:

```text id="rw2uw1"
protein loop feed ingredient business
circular feed system provider
farm monitoring dashboard
premium egg brand only
feed-cost calculator/advisory
```

---

## 25. FINAL FINANCIAL POSITIONING

Hintalu’s financial story should be:

> We are not simply trying to sell duck eggs. We are validating whether controlled internal feed production can reduce feed cost per egg while maintaining productivity. If proven, the same system can scale from owned production into circular feed-system implementation and farm-feed-market intelligence software for tropical poultry farms.

The strongest investor-facing economic claim is:

> “Hintalu improves poultry economics by targeting the largest cost driver: feed cost per egg.”

---

## 26. ONE-LINE SUMMARY

> Hintalu’s unit economics model measures whether internal protein loop, biomass, and precision feed formulation can reduce feed cost per egg without sacrificing duck productivity, product quality, or animal welfare.

---

*Version: 2.0*
*Document type: Unit economics and financial model*
*Primary use: Investor data room, FI application, pilot validation, financial planning, dashboard design*
