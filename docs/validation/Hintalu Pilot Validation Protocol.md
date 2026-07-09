# Hintalu Pilot Validation Protocol

> **Purpose:** Field validation protocol for proving Hintalu’s Controlled Circular Feed Environment through farmer discovery, micro-prototype development, baseline data collection, conservative feed trials, protein loop batch validation, sensor deployment, and investor-ready metrics.
> **Status:** Pre-pilot to pilot execution document
> **Primary Use:** Internal team execution, Founder Institute validation, pilot partner alignment, investor data room
> **Related Documents:** `Hintalu Protocol.pdf`, `Hintalu 2nd Brain.md`, `itik-protein-research.md`, `maggot-bsf-deep-dive.md`, `research.md`

---

## 1. PILOT OBJECTIVE

The main objective of the Hintalu pilot is to validate whether a controlled circular feed environment can reduce external feed dependency while maintaining duck productivity, animal welfare, and feed safety.

The pilot does not attempt to prove the full industrial-scale vision immediately.

The pilot aims to prove five early-stage assumptions:

```text id="m56ixf"
1. Duck farmers experience feed cost as a major pain point.
2. Internal feed components such as protein loop biomass, Azolla, Duckweed, and leaf biomass can be produced in a controlled micro-system.
3. Conservative feed substitution can reduce feed dependency without damaging egg production.
4. Sensor and manual data can create reliable feed, barn, and productivity records.
5. The system can produce investor-ready evidence within 8–12 weeks.
```

### 1.1 What This Pilot Is

```text id="cew3yn"
A validation sprint
A controlled learning process
A small-scale proof of execution
A way to collect real data
A way to reduce technical and business uncertainty
```

### 1.2 What This Pilot Is Not

```text id="sniwca"
It is not a full commercial farm.
It is not a claim of 100% closed-loop feed.
It is not proof of final feed formula.
It is not a veterinary disease diagnosis or prediction system.
It is not a commercial Omega-3 egg claim.
```

### 1.3 Investor-Safe Framing

> “The first Hintalu pilot is designed to validate feed-cost reduction potential, productivity stability, internal feed production, and data collection discipline before scaling into a larger controlled circular feed environment.”

---

## 2. PILOT HYPOTHESES

### 2.1 Business Hypotheses

| Code     | Hypothesis                                                                | Validation Method         | Pass Signal                                   |
| -------- | ------------------------------------------------------------------------- | ------------------------- | --------------------------------------------- |
| H-BIZ-01 | Feed cost is a major pain point for duck farmers                          | 10–15 farmer interviews   | Majority mention feed as top 1–2 cost problem |
| H-BIZ-02 | Farmers are willing to test safer alternative feed components             | Interview + pilot consent | 1–3 pilot partner candidates                  |
| H-BIZ-03 | Premium duck eggs have local demand potential                             | Buyer/market interview    | Restaurants/retailers show willingness to buy |
| H-BIZ-04 | Feed-cost-per-egg is a better metric than feed-cost-per-kg                | Pilot financial model     | Cost per egg can be calculated daily          |
| H-BIZ-05 | The business can start as egg production and scale into farm-feed-market intelligence | Mentor/investor feedback  | Narrative is understood and accepted          |

---

### 2.2 Feed and Biology Hypotheses

| Code      | Hypothesis                                                              | Validation Method                  | Pass Signal                                           |
| --------- | ----------------------------------------------------------------------- | ---------------------------------- | ----------------------------------------------------- |
| H-FEED-01 | Conservative protein loop inclusion can be tested without productivity collapse | Treatment A feed trial             | Egg/duck/day remains within acceptable range          |
| H-FEED-02 | Azolla/Duckweed can be introduced safely at low inclusion               | Treatment A/B feed trial           | Feed intake remains stable                            |
| H-FEED-03 | High fiber is a real constraint in biomass-heavy feed                   | Feed intake + formulation tracking | Intake or productivity drops when biomass is too high |
| H-FEED-04 | Energy support is needed for circular feed stability                    | Feed formula calculation           | Energy warning appears in formula model               |
| H-FEED-05 | Feed-grade protein loop must be separated from manure-grade protein loop | BSFL SOP validation                | No cross-contamination event                          |

---

### 2.3 Technology Hypotheses

| Code      | Hypothesis                                                             | Validation Method        | Pass Signal                                      |
| --------- | ---------------------------------------------------------------------- | ------------------------ | ------------------------------------------------ |
| H-TECH-01 | Low-cost ESP32 sensors can collect useful barn data                    | Sensor deployment        | 80%+ sensor uptime during baseline               |
| H-TECH-02 | Sensor data + manual logs are enough for early productivity monitoring | Dashboard                | Feed, egg, temp, humidity, ammonia visible daily |
| H-TECH-03 | CV is useful but not required for MVP                                  | Manual + sensor fallback | Pilot still runs without camera                  |
| H-TECH-04 | Rule-based alerts are enough for first early-warning system            | Simple alert rules       | Heat/ammonia/feed alerts generated               |
| H-TECH-05 | Dashboard improves investor and team understanding                     | Demo review              | Team can explain pilot status from dashboard     |

---

## 3. PILOT DESIGN OVERVIEW

### 3.1 Pilot Type

```text id="ys2nof"
Stage: Pre-pilot / micro-pilot
Design: Baseline + conservative treatment comparison
Duration: 8–12 weeks minimum
Method: Farmer discovery + micro prototype + baseline data + staged feed trial
```

### 3.2 Pilot Location Options

| Option               | Description                                                            | Pros              | Cons                              |
| -------------------- | ---------------------------------------------------------------------- | ----------------- | --------------------------------- |
| Own micro flock      | Small flock controlled by Hintalu team                                 | Highest control   | Requires setup, ducks, daily care |
| Partner farmer flock | Existing farmer agrees to pilot                                        | Faster field data | Lower control                     |
| Hybrid               | Team builds feed/BSFL/sensor prototype while farmer provides duck data | Balanced          | Needs clear coordination          |

### 3.3 Recommended First Pilot

The first pilot should use a **hybrid model**:

```text id="ddnqo9"
Hintalu team:
  builds protein loop mini unit
  builds Azolla/Duckweed pond
  builds sensor kit
  builds feed calculator
  builds dashboard

Partner farmer:
  provides baseline duck production data
  allows sensor installation if possible
  tests conservative feed treatment only after trust is built
```

### 3.4 Minimum Flock Size

|    Flock Size | Use Case                  | Recommendation                        |
| ------------: | ------------------------- | ------------------------------------- |
|   10–20 ducks | Very early internal trial | Good for learning, weak investor data |
|   20–50 ducks | Micro-pilot               | Recommended minimum                   |
|  50–100 ducks | Stronger pilot            | Good if partner farmer available      |
| 100–500 ducks | Serious pilot             | Only after process is stable          |

Recommended first pilot:

```text id="4j3y9j"
20–50 ducks minimum for early validation.
100+ ducks only if farmer partner and operational discipline are ready.
```

### 3.5 Pilot Duration

```text id="f2orqr"
Week 1–2: Farmer discovery and prototype setup
Week 3–4: Baseline data collection
Week 5–8: Treatment A feed trial
Week 9–12: Treatment B feed trial or extended validation
```

Minimum valid pilot:

```text id="d7dnqy"
2 weeks baseline
4 weeks treatment
8 weeks total
```

Ideal pilot:

```text id="dj6qbm"
2 weeks setup/discovery
2 weeks baseline
4 weeks Treatment A
4 weeks Treatment B
12 weeks total
```

---

## 4. FARMER DISCOVERY PHASE

### 4.1 Objective

Validate the real market pain before building too much infrastructure.

### 4.2 Target Respondents

```text id="4laayt"
10–15 duck farmers
preferably Alabio or local duck farmers in Kalimantan
include small, medium, and larger operators if possible
```

### 4.3 Interview Questions

#### A. Farm Profile

```text id="c2656a"
1. Berapa jumlah itik yang dipelihara?
2. Jenis itik apa yang digunakan?
3. Sudah berapa lama beternak itik?
4. Sistem kandang seperti apa yang digunakan?
5. Apakah produksi telur dicatat setiap hari?
```

#### B. Feed Cost

```text id="pddq6j"
6. Pakan apa yang digunakan sehari-hari?
7. Berapa harga pakan per kg?
8. Berapa kg pakan habis per hari?
9. Berapa persen biaya pakan dari total biaya operasional?
10. Apakah harga pakan sering berubah?
11. Kapan harga pakan paling mahal?
12. Apakah pernah kesulitan mendapatkan pakan?
```

#### C. Productivity

```text id="aetndi"
13. Berapa telur yang dihasilkan per hari?
14. Berapa perkiraan telur per itik per hari?
15. Apakah produksi turun saat musim tertentu?
16. Apa penyebab produksi turun menurut Bapak/Ibu?
17. Apakah suhu panas memengaruhi produksi?
18. Apakah kualitas cangkang atau kuning telur sering menjadi masalah?
```

#### D. Alternative Feed

```text id="uwc90o"
19. Apakah pernah mencoba pakan alternatif protein (maggot/cacing/lainnya)?
20. Apakah pernah mencoba Azolla atau pakan hijauan?
21. Apa kekhawatiran terbesar terhadap pakan alternatif?
22. Apakah bersedia mencoba pakan alternatif secara bertahap?
23. Apa syarat agar Bapak/Ibu mau ikut pilot?
```

#### E. Buyer and Market

```text id="dyz5b7"
24. Telur dijual ke siapa?
25. Berapa harga jual per butir?
26. Apakah pembeli peduli ukuran, warna kuning telur, atau kualitas cangkang?
27. Apakah ada musim permintaan tinggi?
28. Apakah telur premium bisa dijual lebih mahal?
```

### 4.4 Farmer Interview Output Format

```text id="p2mep5"
Farmer ID:
Location:
Duck count:
Breed:
Feed type:
Feed price/kg:
Feed/day:
Egg/day:
Egg price:
Feed cost share:
Main pain point:
Alternative feed experience:
Pilot willingness:
Notes:
```

### 4.5 Farmer Discovery Success Criteria

| Criteria                         | Minimum Target | Strong Target |
| -------------------------------- | -------------: | ------------: |
| Farmers interviewed              |             10 |           15+ |
| Farmers saying feed is top pain  |            60% |          80%+ |
| Farmers open to alternative feed |              3 |            5+ |
| Pilot partner candidates         |              1 |             3 |
| Valid feed price data points     |              5 |           10+ |
| Valid egg output data points     |              5 |           10+ |

---

## 5. MICRO PROTOTYPE PHASE

### 5.1 Objective

Build visible proof that Hintalu can execute the biological and technical system.

The micro prototype should show:

```text id="cqkp80"
BSFL can be produced in a controlled mini rack.
Azolla/Duckweed can be cultivated.
Sensors can collect barn or rack data.
Feed cost can be calculated.
Dashboard can show core metrics.
```

### 5.2 Required Micro Prototypes

#### Prototype A — Feed-Grade Protein Loop Mini Unit

Minimum components:

```text id="1138j7"
1 unit or tray system
clean biomass substrate
unit label
larvae batch log
temperature/humidity sensor
manual harvest log
```

Metrics:

```text id="672tnc"
substrate input weight
fresh larvae output
dried meal output if dried
frass output
days to harvest
temperature range
humidity range
failure notes
```

---

#### Prototype B — Manure-Grade / Frass Protein Loop Mini Unit

Purpose:

```text id="3q62n0"
validate nutrient recovery pathway
separate from feed-grade protein pathway
produce frass for biomass support
```

Important:

```text id="wvl1el"
Do not mix manure-grade output into feed-grade storage.
Do not use manure-grade protein loop biomass for premium feed in early pilot.
```

---

#### Prototype C — Azolla/Duckweed Mini Pond

Minimum components:

```text id="a8yj0i"
small pond/tub
Azolla starter
Duckweed starter if available
pH check
water temperature check
harvest weight log
```

Metrics:

```text id="no6pp6"
starting biomass
daily visual condition
harvest weight
growth failure
water pH
water temperature
```

---

#### Prototype D — ESP32 Sensor Kit

Minimum components:

```text id="t3930e"
ESP32
DHT22
MQ-135
DS18B20 optional
HX711 + load cell optional
MQTT or HTTP endpoint
basic dashboard or spreadsheet output
```

Minimum output:

```text id="3004du"
timestamp
temperature
humidity
ammonia proxy
device status
```

---

#### Prototype E — Feed Cost Calculator

Minimum fields:

```text id="d2g9s1"
ingredient name
source: internal / external / transitional
cost per kg
inclusion percentage
estimated crude protein
estimated energy
estimated fiber
estimated fat
estimated calcium
feed cost per kg
feed cost per egg
internal feed ratio
external dependency ratio
```

---

## 6. BASELINE DATA COLLECTION

### 6.1 Objective

Collect normal production data before changing feed.

Without baseline data, the team cannot know whether feed treatment improves or damages performance.

### 6.2 Baseline Duration

```text id="pg48rs"
Minimum: 14 days
Ideal: 21–30 days
```

### 6.3 Baseline Conditions

During baseline:

```text id="8b0t7o"
Use existing farmer feed.
Do not introduce new BSFL/Azolla feed yet.
Record feed intake and egg output daily.
Record temperature and humidity.
Record mortality and abnormal behavior.
Record any major environmental or management changes.
```

### 6.4 Daily Baseline Metrics

| Metric            | Unit         | Method             |
| ----------------- | ------------ | ------------------ |
| Duck count        | head         | manual             |
| Feed offered      | kg/day       | scale              |
| Feed leftover     | kg/day       | scale              |
| Feed intake       | kg/day       | offered - leftover |
| Egg count         | eggs/day     | manual             |
| Egg weight sample | grams        | sample weighing    |
| Mortality         | head/day     | manual             |
| Abnormal behavior | notes        | observation        |
| Temperature       | °C           | sensor             |
| Humidity          | %RH          | sensor             |
| Ammonia proxy     | sensor value | MQ-135             |
| Feed cost         | IDR/kg       | input              |
| Egg selling price | IDR/egg      | input              |

### 6.5 Baseline Output

At the end of baseline, calculate:

```text id="ixg7n6"
average feed intake per duck per day
average egg/duck/day
average feed cost per duck per day
average feed cost per egg
mortality rate
temperature range
humidity range
ammonia risk days
```

---

## 7. FEED TRIAL TREATMENT DESIGN

### 7.1 Core Principle

The feed trial should start conservatively.

The goal is not to maximize internal feed ratio immediately. The goal is to prove that partial substitution can be introduced without harming productivity.

### 7.2 Treatment Groups

#### Control Group

```text id="d374n2"
Existing farmer feed
```

Purpose:

```text id="79l97k"
maintain comparison baseline
avoid misleading improvement claims
```

---

#### Treatment A — Conservative Protein Loop Output + Azolla

```text id="h6c88t"
Existing feed base: 75–85%
Feed-grade protein loop meal: 10–15%
Dried Azolla equivalent: 5–10%
Mineral/calcium adjustment: as needed
```

Purpose:

```text id="c34h27"
test first substitution safely
observe feed intake
observe egg output
observe shell quality
```

---

#### Treatment B — Protein Loop Output + Aquatic Biomass Diversity

```text id="bt4h6e"
Existing feed base: 65–75%
Feed-grade protein loop meal: 10–15%
Azolla: 5–10%
Duckweed/Lemna: 5–10%
Kangkung/leaf biomass: 3–5%
Mineral/calcium adjustment: as needed
```

Purpose:

```text id="qq83fo"
test Azolla redundancy
test Duckweed/Lemna as biomass support
observe fiber and palatability impact
```

---

#### Treatment C — Higher Internal Feed Prototype

```text id="f4lo9d"
Existing feed or energy base: 45–60%
Feed-grade protein loop meal: 15–18%
Azolla/Duckweed mix: 10–15%
Leaf protein: 3–7%
Processed energy crop: 10–20%
Mineral/calcium/premix: as needed
```

Purpose:

```text id="ucro0x"
test long-term circular direction
only after Treatment A and B are stable
```

Warning:

```text id="2stvom"
Treatment C is not recommended for first trial unless nutrition review and baseline stability are strong.
```

### 7.3 Feed Trial Duration

| Treatment   |  Minimum Duration |   Ideal Duration |
| ----------- | ----------------: | ---------------: |
| Treatment A |           14 days |          28 days |
| Treatment B |           14 days |          28 days |
| Treatment C | experimental only | after A/B stable |

### 7.4 Feed Trial Success Criteria

A treatment can be considered promising if:

```text id="mg6qbl"
egg/duck/day remains within 90–95% of baseline or improves
feed intake does not drop sharply
mortality does not increase
shell quality does not decline
abnormal behavior does not increase
feed cost per egg decreases
farmer reports acceptable handling and palatability
```

### 7.5 Failure / Rollback Criteria

Immediately stop or rollback treatment if:

```text id="g5ap6s"
feed intake drops >10–15% for 3 consecutive days
egg production drops >10–15% for 5 consecutive days
mortality increases unexpectedly
ducks show abnormal lethargy or feed refusal
shell quality worsens significantly
diarrhea or serious health signs appear
feed shows mold or rancid smell
protein batch contamination is suspected
```

Rollback action:

```text id="vzm977"
Return to previous stable feed.
Record the event.
Inspect feed batch.
Inspect barn temperature/humidity/ammonia.
Check water availability.
Review ingredient inclusion levels.
```

---

## 8. CIRCULAR PROTEIN LOOP PILOT VALIDATION

### 8.1 Objective

Validate whether Hintalu can produce feed-grade protein loop output safely, consistently, and measurably.

### 8.2 Protein Loop Batch Types

| Batch Type   | Substrate                          | Output Use               |
| ------------ | ---------------------------------- | ------------------------ |
| Feed-grade   | clean biomass                      | possible feed ingredient |
| Manure-grade | manure/bedding/lower-grade residue | frass/fertilizer pathway |
| Breeder      | selected larvae/pre-pupae          | colony maintenance       |
| Discarded    | contaminated or failed batch       | not used                 |

### 8.3 Protein Loop Batch Metrics

```text id="r7a4xz"
batch_id
unit_id
unit_type
substrate_type
input_weight
start_date
harvest_date
fresh_larvae_weight
dried_larvae_weight
frass_weight
temperature_avg
humidity_avg
ammonia_alerts
pH if measured
contamination_flag
operator_notes
use_destination
```

### 8.4 Protein Loop Success Criteria

Minimum success:

```text id="jh4i4c"
3 completed batches
clear substrate records
no cross-contamination event
fresh larvae output recorded
frass output recorded
cost per kg dried meal estimated
```

Strong success:

```text id="2s1uj2"
5+ batches
stable harvest timing
measured drying yield
sensor logs available
cost per kg protein calculated
feed-grade batch used in controlled feed trial
```

---

## 9. BIOMASS PILOT VALIDATION

### 9.1 Objective

Validate whether Azolla, Duckweed, Kangkung, and selected leaf/energy crops can provide consistent internal biomass.

### 9.2 Biomass Systems

| Biomass        | Role                                       | Pilot Method                  |
| -------------- | ------------------------------------------ | ----------------------------- |
| Azolla         | protein, carotenoid, enrichment hypothesis | pond/tub cultivation          |
| Duckweed/Lemna | backup aquatic biomass                     | pond/tub cultivation          |
| Kangkung air   | fiber/mineral support                      | water bed cultivation         |
| Moringa/Kelor  | functional leaf protein                    | small planted plot            |
| Sweet potato   | leaf + energy crop                         | planted bed or partner source |
| Cassava/Taro   | future energy support                      | optional later                |

### 9.3 Biomass Metrics

```text id="9sfn89"
biomass_type
starting_weight
harvest_weight
harvest_date
growth_days
water_pH
water_temperature
visual_quality
contamination_flag
use_destination: feed / protein loop substrate / compost
```

### 9.4 Biomass Success Criteria

```text id="4xexgj"
Azolla or Duckweed survives for 30 days
at least 3 harvest records collected
biomass can be weighed consistently
no contaminated biomass enters feed-grade pathway
```

---

## 10. SENSOR AND DASHBOARD VALIDATION

### 10.1 Objective

Prove that Hintalu can collect and display useful operational data.

### 10.2 Minimum Sensor Stack

```text id="kd0l13"
ESP32
DHT22 temperature/humidity
MQ-135 ammonia proxy
DS18B20 substrate temperature optional
HX711 load cell optional
```

### 10.3 Minimum Dashboard Pages

```text id="n6lpuq"
Live Barn
Protein Loop Units
Feed Lab
Output
Economics
Early Warning
```

### 10.4 Sensor Metrics

| Metric            |       Target |
| ----------------- | -----------: |
| Sensor uptime     | >80% for MVP |
| Missing data      |   documented |
| Manual override   |     recorded |
| Alert count       |     recorded |
| Last reading time |      visible |
| Device failure    |       logged |

### 10.5 Dashboard Success Criteria

Minimum dashboard success:

```text id="8anefc"
shows temperature and humidity
shows ammonia proxy
shows daily egg count
shows feed intake
shows feed cost per egg
shows protein batch status
```

Strong dashboard success:

```text id="w2ltdf"
real sensor data
feed trial comparison
protein loop growth curve
internal feed ratio
external dependency ratio
risk alerts
investor-ready screenshots
```

---

## 11. DAILY METRICS TEMPLATE

### 11.1 Daily Farm Log

```text id="px9roc"
Date:
Duck group:
Duck count:
Feed formula:
Feed offered:
Feed leftover:
Estimated feed intake:
Egg count:
Egg weight sample:
Mortality:
Abnormal behavior:
Water issue:
Barn temperature avg:
Barn humidity avg:
Ammonia proxy:
Operator notes:
```

### 11.2 Daily Feed Batch Log

```text id="nhplog"
Date:
Feed batch ID:
Formula:
Ingredient list:
Ingredient weight:
Total feed weight:
Estimated crude protein:
Estimated energy:
Estimated fiber:
Estimated fat:
Estimated calcium:
Feed cost/kg:
Internal feed ratio:
External dependency ratio:
Safety warning:
Operator:
```

### 11.3 Daily Protein Loop Log

```text id="c7zr2j"
Date:
Protein batch ID:
Unit ID:
Unit type:
Substrate added:
Substrate weight:
Temperature:
Humidity:
Ammonia proxy:
Visual condition:
Harvested larvae:
Frass collected:
Contamination flag:
Notes:
```

---

## 12. WEEKLY REVIEW TEMPLATE

Every week, the team should review:

```text id="wt8cvo"
1. Did feed intake change?
2. Did egg output change?
3. Did feed cost per egg change?
4. Did mortality or abnormal behavior change?
5. Did protein loop batches grow as expected?
6. Did biomass survive and produce harvestable output?
7. Did sensors work reliably?
8. Did dashboard reveal useful insight?
9. Did any assumption fail?
10. What should be changed next week?
```

### Weekly Summary Format

```text id="xzfunp"
Week:
Main objective:
What was built:
What was measured:
What improved:
What failed:
What data is missing:
Decision:
Next action:
```

---

## 13. SUCCESS CRITERIA

### 13.1 Minimum Pilot Success

The pilot is considered minimally successful if:

```text id="csg4xb"
10+ farmer interviews are completed
1 pilot partner candidate is identified
1 feed-grade protein batch is completed
1 Azolla/Duckweed system survives 30 days
14 days of baseline feed and egg data are collected
Treatment A is tested without major productivity or welfare collapse
feed cost per egg can be calculated
sensor data is collected and displayed
```

### 13.2 Strong Pilot Success

The pilot is considered strong if:

```text id="1b5qpo"
15+ farmer interviews are completed
3 pilot partner candidates are identified
3+ protein batches are completed
30 days of baseline data are collected
Treatment A and B are tested
feed cost per egg decreases without major egg output decline
sensor uptime is above 80%
dashboard shows real data
farmer gives positive feedback
investor data room is ready
```

### 13.3 Excellent Pilot Success

The pilot is considered excellent if:

```text id="75d4au"
feed cost per egg decreases meaningfully
egg/duck/day remains stable or improves
mortality remains normal
protein loop cost per kg protein is measured
internal feed ratio reaches 20–30%
external dependency ratio decreases
pilot partner is willing to continue
buyer interest for premium eggs is validated
lab testing plan is prepared
```

---

## 14. FAILURE CRITERIA

The pilot is considered failed or must be redesigned if:

```text id="o1gsyr"
farmers do not see feed cost as a meaningful problem
no pilot partner is willing to test
protein batches repeatedly fail
biomass repeatedly crashes
feed treatment reduces egg output significantly
feed intake drops sharply
mortality increases
sensor data cannot be collected reliably
team cannot maintain daily logs
feed cost per egg cannot be calculated
```

Important:

> A failed pilot is not a failed startup if the failure is measured clearly and leads to a better design.

---

## 15. PILOT TIMELINE

### 15.1 12-Week Timeline

| Week | Focus                                     | Deliverable                             |
| ---: | ----------------------------------------- | --------------------------------------- |
|    1 | Farmer discovery setup                    | Interview form, farmer list             |
|    2 | Farmer interviews + prototype sourcing    | 3–5 interviews, sensor/protein loop materials    |
|    3 | Micro prototype build                     | protein loop unit, pond, sensor kit             |
|    4 | Baseline data start                       | daily feed/egg/sensor log               |
|    5 | Baseline data continuation                | baseline dashboard                      |
|    6 | Treatment A preparation                   | feed formula, safety check              |
|    7 | Treatment A trial                         | daily trial data                        |
|    8 | Treatment A review                        | performance comparison                  |
|    9 | Treatment A extended or Treatment B setup | decision based on data                  |
|   10 | Treatment B trial if safe                 | daily trial data                        |
|   11 | Pilot analysis                            | cost per egg, productivity, BSFL output |
|   12 | Investor data room                        | dashboard, summary, pitch evidence      |

### 15.2 8-Week Compressed Timeline

| Week | Focus                         |
| ---: | ----------------------------- |
|    1 | Farmer interviews + sourcing  |
|    2 | Build BSFL rack, pond, sensor |
|  3–4 | Baseline data                 |
|  5–7 | Treatment A                   |
|    8 | Analysis and investor demo    |

---

## 16. PILOT TEAM ROLES

### 16.1 Required Roles

| Role                           | Responsibility                                      |
| ------------------------------ | --------------------------------------------------- |
| Pilot Lead                     | Coordinates timeline, farmer partner, and decisions |
| Feed & Nutrition Lead          | Prepares formulas, guardrails, and rollback rules   |
| Circular Protein Loop Operations Lead | Manages units, substrate, harvest, and safety       |
| IoT/Data Lead                  | Handles sensors, data collection, dashboard         |
| Farm Operator / Partner Farmer | Daily feeding, egg collection, observations         |
| Documentation Lead             | Photos, logs, interviews, investor data room        |

### 16.2 Role Discipline

Every role should produce evidence:

```text id="y6d1fa"
Pilot Lead: weekly decision log
Feed Lead: formula sheet
BSFL Lead: batch log
IoT Lead: sensor screenshot/data export
Farmer: daily operational notes
Documentation Lead: photos, summary, data room files
```

---

## 17. INVESTOR DATA ROOM OUTPUT

At the end of the pilot, prepare:

```text id="uq9i90"
1. Farmer interview summary
2. Pilot design document
3. Baseline data spreadsheet
4. Feed trial comparison
5. Feed cost per egg calculation
6. protein batch report
7. Biomass harvest report
8. Sensor uptime report
9. Dashboard screenshots
10. Risk and failure log
11. Farmer testimonial or pilot note
12. Updated pitch deck
```

### 17.1 Investor Summary Format

```text id="7ptavh"
Problem validated:
Pilot setup:
Number of ducks:
Baseline period:
Treatment tested:
Key result:
Feed cost per egg:
Egg/duck/day:
Mortality:
protein loop output:
Sensor uptime:
Farmer feedback:
Next step:
```

---

## 18. DECISION RULES AFTER PILOT

### 18.1 Continue

Continue to larger pilot if:

```text id="7m2eo6"
feed cost per egg decreases
productivity remains stable
farmer wants to continue
protein loop and biomass systems are manageable
daily logging is reliable
```

### 18.2 Redesign

Redesign if:

```text id="6kpxij"
feed cost decreases but productivity drops
protein loop production is inconsistent
biomass supply is unstable
sensors are unreliable
farmers are interested but operational burden is too high
```

### 18.3 Stop / Pivot

Stop or pivot if:

```text id="fli6rq"
farmers do not care about feed cost
alternative feed is rejected strongly
productivity risk is too high
unit economics remain weak after correction
team cannot execute daily operations
```

Possible pivots:

```text id="hp3nri"
protein loop feed ingredient supplier
farm monitoring dashboard
premium egg brand only
feed-cost calculator for farmers
circular feed consulting/system installation
```

---

## 19. FINAL PILOT POSITIONING

The pilot should be summarized as:

> Hintalu is validating a controlled circular feed environment for tropical duck farms by combining farmer discovery, feed-grade protein loop production, aquatic biomass cultivation, conservative feed substitution, sensor monitoring, and feed-cost-per-egg analysis.

Avoid:

```text id="7wldhg"
We already solved duck feed costs.
We are already 100% closed-loop.
Our AI can diagnose or predict duck diseases.
Our eggs are already Omega-3 certified.
```

Use:

```text id="bju6xr"
We are validating the economics, biology, and data layer step by step.
```

---

## 20. ONE-LINE SUMMARY

> The Hintalu pilot is designed to prove, with real field data, whether internal feed production and productivity monitoring can reduce duck egg production risk before scaling into a full controlled circular farm-feed-market intelligence platform.

---

*Version: 2.0*
*Document type: Pilot execution and validation protocol*
*Primary use: Field execution, FI validation, investor data room, internal team alignment*
