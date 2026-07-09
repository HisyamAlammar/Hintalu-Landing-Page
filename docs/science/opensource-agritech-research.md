# Open-Source AgriTech GitHub Repository Research

> **Purpose:** Competitive landscape analysis of open-source agritech projects relevant to Hintalu's integrated duck + Circular Protein Loop + IoT + ML platform.
> **Research Date:** June 22, 2026
> **Updated Direction:** Repository comparison and implementation reference for Hintalu’s Controlled Circular Feed Environment.

---

## KEY FINDING: The Gap

**No open-source project combines poultry management + protein loop production + IoT sensors + computer vision + feed optimization.**

This remains Hintalu’s biggest technical opportunity.

However, Hintalu should not interpret this as “build everything from zero.” The better strategy is:

```text id="7ravsz"
Study existing partial repositories
→ identify what can be reused or adapted
→ combine the strongest patterns
→ build the missing integration layer
```

The gap is not in one single technology. The gap is in the integration of:

```text id="w8m7vi"
duck/egg production records
+ protein production (Circular Protein Loop)
+ aquatic biomass and circular feed logic
+ IoT barn and unit monitoring
+ computer vision support
+ feed formulation and cost optimization
+ productivity and welfare risk early warning
```

**Updated key takeaway:**
Hintalu can use existing GitHub repositories as implementation references, but the integrated controlled circular farm-feed-market intelligence stack still needs to be built by Hintalu.

---

## 1. POULTRY / CHICKEN FARM MANAGEMENT SOFTWARE

### Top Projects

### 1. sparrowkkz/poultry-management-suite

* **URL:** https://github.com/sparrowkkz/poultry-management-suite
* **Tech:** Python, Tkinter, SQLite
* **License:** MIT
* **Original Research Snapshot:** 8 stars
* **Features:** 17 tools — weight tracking, FCR, egg production, vaccination, health, incubation, environment, expenses, inventory, reports, dashboard, suppliers, tasks, sustainability.

**Relevance to Hintalu:**
This remains the strongest reference for the farm-management layer. It can help Hintalu design basic operational modules before advanced IoT or ML.

**What Hintalu Can Learn:**

```text id="6wfcxu"
duck batch data model
egg production logging
feed intake records
FCR tracking
vaccination and health records
expense tracking
inventory management
supplier records
basic reports
```

**Gap vs Hintalu:**

```text id="g2k2rs"
desktop-first
not duck-specific
no IoT integration
no protein loop module
no computer vision
no feed optimization
no controlled circular feed logic
```

**Implementation Action:**
Study the data model and feature coverage. Do not directly adopt the Tkinter UI as the main product. Rebuild the useful farm-record concepts in a web dashboard stack.

**Priority:** HIGH
Best reference for Hintalu’s farm-record management module.

---

### 2. Musanza/Poultry-farming-management-system

* **URL:** https://github.com/Musanza/Poultry-farming-management-system
* **Tech:** PHP, web-based
* **Original Research Snapshot:** 26 stars

**Relevance to Hintalu:**
Useful as a reference for simple web-based poultry management UX.

**What Hintalu Can Learn:**

```text id="kg7aqr"
simple farm dashboard layout
basic CRUD patterns
farm record page structure
farmer-facing interface flow
```

**Gap vs Hintalu:**

```text id="u841gp"
PHP-based
limited fit with IoT pipeline
no protein loop integration
no CV
no farm-feed-market intelligence
```

**Implementation Action:**
Use only as UX and feature reference. Avoid making it the core architecture unless code quality and license are verified.

**Priority:** MEDIUM

---

### 3. alain-kubwayo/epms

* **URL:** https://github.com/alain-kubwayo/epms
* **Tech:** PHP
* **Original Research Snapshot:** 17 stars
* **Features:** Feeding, stock, sales, payroll management.

**Relevance to Hintalu:**
Useful for ERP-style poultry management and financial module design.

**What Hintalu Can Learn:**

```text id="2b8b4e"
feeding records
stock management
sales tracking
payroll and labor records
farm finance structure
```

**Gap vs Hintalu:**

```text id="1ppyl5"
no circular feed system
no protein loop batch tracking
no sensor integration
no productivity intelligence
```

**Implementation Action:**
Study the stock, sales, and labor modules. Adapt the concepts into Hintalu’s Economics page.

**Priority:** MEDIUM

---

### 4. ngbede/poultry

* **URL:** https://github.com/ngbede/poultry
* **Tech:** Dart / Flutter
* **Original Research Snapshot:** 16 stars
* **Features:** Mobile app for poultry farmers.

**Relevance to Hintalu:**
Useful for mobile-first farmer UX.

**What Hintalu Can Learn:**

```text id="06tf9g"
mobile navigation
farmer-friendly input forms
low-friction daily logging
field usability
```

**Gap vs Hintalu:**

```text id="rmm6zx"
not IoT-oriented
no protein loop
no feed optimizer
no dashboard-grade analytics
```

**Implementation Action:**
Use as a mobile UX reference for later. Build web dashboard first, then farmer mobile companion later.

**Priority:** LOW to MEDIUM

---

### 5. kngeno/telelbirds

* **URL:** https://github.com/kngeno/telelbirds
* **Tech:** HTML/Web
* **License:** MIT
* **Original Research Snapshot:** 8 stars
* **Features:** Hatchery management, batch chick tracking, immunization notifications, breed records.

**Relevance to Hintalu:**
Useful for lifecycle and batch tracking.

**What Hintalu Can Learn:**

```text id="x1y8a2"
batch lifecycle model
breed record system
immunization schedule
notification concept
hatchery-style tracking
```

**Gap vs Hintalu:**

```text id="sckfnw"
chick/hatchery focused
not layer-duck production focused
no feed economics
no protein loop
no IoT
```

**Implementation Action:**
Adapt lifecycle tracking concept into duck group, laying phase, and treatment group tracking.

**Priority:** MEDIUM

---

### 6. dig-software/KILIMOPRO

* **URL:** https://github.com/dig-software/KILIMOPRO
* **Features:** Smart farm management for poultry — feedings, production, expenses, planned AI disease detection and IoT sensor integration.

**Relevance to Hintalu:**
Closest vision-level reference in poultry software because it mentions AI and IoT.

**What Hintalu Can Learn:**

```text id="sp3yia"
positioning language
planned AI/IoT roadmap
poultry management feature grouping
```

**Gap vs Hintalu:**

```text id="kq55rr"
unclear maturity
no protein loop module
no controlled circular feed environment
no duck-specific dataset
no precision feed formulation
```

**Implementation Action:**
Monitor the repository. Use as a competitor/reference, not as core implementation.

**Priority:** MEDIUM

---

### Category 1 Conclusion

Existing poultry management repositories can help Hintalu with:

```text id="fbi7zr"
farm record system
egg production log
feed intake log
mortality log
inventory
sales
expenses
batch lifecycle
```

But none solve Hintalu’s unique stack:

```text id="ucy8jl"
duck-specific production
+ protein loop
+ controlled circular feed
+ IoT/CV integration
+ feed cost per egg optimization
```

---

## 2. SMART POULTRY IoT / SENSOR-BASED SYSTEMS

### Top Projects

### 1. cepdnaclk/e21-3yp-CluckNet

* **URL:** https://github.com/cepdnaclk/e21-3yp-CluckNet
* **Tech:** Java, ESP32, sensors
* **Original Research Snapshot:** 0 stars, 4 forks
* **University:** University of Peradeniya, Sri Lanka
* **Features:** Temperature, humidity, harmful gas monitoring, auto climate control, real-time dashboard.

**Relevance to Hintalu:**
One of the closest references for Hintalu’s barn monitoring vision.

**What Hintalu Can Learn:**

```text id="fxce2f"
ESP32-based poultry monitoring
sensor integration flow
harmful gas monitoring
real-time dashboard logic
basic climate control
```

**Gap vs Hintalu:**

```text id="sw64lf"
chicken-focused
no duck egg production records
no protein loop unit monitoring
no feed formulation
no circularity metrics
```

**Implementation Action:**
Study sensor integration architecture and climate-control logic. Adapt it for duck barn + BSFL rack monitoring.

**Priority:** HIGH

---

### 2. AlwinTitus/Smart-Poultry-Health-Monitoring-System-using-IoT-and-machine-learning

* **Tech:** ESP8266 / NodeMCU, DHT11, MQ-135, Random Forest, SVM
* **Original Research Snapshot:** 0 stars
* **Features:** Environmental data, ML anomaly detection, early disease-identification claim.

**Relevance to Hintalu:**
Useful as a reference for environmental monitoring and baseline ML pipeline.

**What Hintalu Can Learn:**

```text id="r5sl1z"
DHT sensor ingestion
MQ-135 gas monitoring
tabular ML pipeline
Random Forest / SVM baseline
environment-risk classification
```

**Gap vs Hintalu:**

```text id="6yrdmc"
not duck-specific
no feed intake data
no egg productivity data
no protein loop
may overclaim disease detection or outbreaks
```

**Implementation Action:**
Adapt the ML concept carefully. Reframe disease detection into productivity and welfare-risk early warning.

**Priority:** MEDIUM to HIGH

---

### 3. HammadGhani887/Feather-Track--AI-Powered-IoT-Ecosystem-for-Smart-Farming

* **Tech:** Dart, sensors, predictive engine
* **Original Research Snapshot:** 1 star
* **Features:** End-to-end IoT ecosystem, production forecasting claim.

**Relevance to Hintalu:**
Useful for product vision and prediction architecture reference.

**What Hintalu Can Learn:**

```text id="43yks2"
IoT ecosystem framing
production prediction UX
mobile/app structure
```

**Gap vs Hintalu:**

```text id="3bwabm"
unclear validation
not protein loop specific
not feed-cost specific
not duck-specific
```

**Implementation Action:**
Use as architectural and UX inspiration only.

**Priority:** MEDIUM

---

### 4. Mehedi-Hasan-soft-web-support/Poultry-Farm-Environment-Monitoring-System-using-ESP32-and-ThingSpeak

* **Tech:** C++, ESP32, DHT22, MQ7, MQ135, ThingSpeak
* **License:** MIT
* **Original Research Snapshot:** 0 stars

**Relevance to Hintalu:**
This is one of the most directly reusable references for the first Hintalu sensor prototype.

**What Hintalu Can Learn:**

```text id="5yc8tg"
ESP32 firmware structure
DHT22 integration
MQ gas sensor integration
ThingSpeak data upload
basic poultry environment monitoring
```

**Gap vs Hintalu:**

```text id="jpv7wt"
ThingSpeak is limited for full product
no PostgreSQL/TimescaleDB pipeline
no protein loop unit integration
no feed-cost dashboard
no ML/CV
```

**Implementation Action:**
Study and adapt firmware logic. Replace ThingSpeak later with MQTT → TimescaleDB/InfluxDB → dashboard.

**Priority:** HIGH

---

### 5. aBDULLATEEF1247/Smart_Poultry_Farm

* **Tech:** C, DHT11
* **Features:** Fan, heater, and humidifier automation.

**Relevance to Hintalu:**
Simple climate-control reference.

**What Hintalu Can Learn:**

```text id="rxoiof"
basic actuator control
fan/heater/humidifier rules
simple threshold-based automation
```

**Gap vs Hintalu:**

```text id="yaztr0"
simple sensor stack
no data storage
no web dashboard
no protein loop
no feed economics
```

**Implementation Action:**
Use only as simple actuator logic reference.

**Priority:** LOW to MEDIUM

---

### 6. daveeeyyyyyy/Object-Detection-of-Broiler-Chicken-using-YOLOv5

* **Tech:** TypeScript, YOLOv5
* **Original Research Snapshot:** 1 star
* **Features:** Real-time object detection and counting of broiler chickens via image/video upload.

**Relevance to Hintalu:**
Directly useful for CV prototype thinking.

**What Hintalu Can Learn:**

```text id="h2mje8"
YOLO object detection pipeline
animal counting logic
image/video inference flow
basic CV dashboard integration
```

**Gap vs Hintalu:**

```text id="4tf5dz"
broiler chicken, not duck
image/video upload style may not match live barn use
no health validation
no multi-sensor fusion
```

**Implementation Action:**
Adapt the pipeline for duck detection, activity trend, crowding, egg/nest count support, and protein loop activity. Do not claim disease diagnosis.

**Priority:** HIGH for CV prototype reference

---

### Category 2 Conclusion

Smart poultry IoT repositories are useful for:

```text id="z25iua"
sensor wiring
firmware patterns
climate monitoring
gas monitoring
simple automation
baseline ML pipeline
CV detection pattern
```

Hintalu’s adaptation must connect those signals to:

```text id="y1mm0g"
feed intake
egg output
protein loop growth
feed-cost per egg
productivity and welfare-risk early warning
```

---

## 3. PROTEIN ENGINE / CIRCULAR PROTEIN LOOP SOFTWARE

### CRITICAL FINDING: This space is virtually empty on GitHub.

Only a few repositories were found, mostly with very low activity and mostly documentation or placeholder-level implementation.

This remains Hintalu’s biggest open-source and product opportunity.

### Found Projects

| Project                                                                            | URL                                                                                                   | What It Has                           | Relevance to Hintalu                                                |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------- |
| welmanriaan-MozBSF/mozbsf-papa-pesca                                               | https://github.com/welmanriaan-MozBSF/mozbsf-papa-pesca                                               | Mobile app for BSF farming management | Best available BSF software reference, but maturity must be checked |
| jitalsolution/Black-Soldier-Fly-Larvae-BSFL-Uses-Life-Cycle-Farming-Jital-Solution | https://github.com/jitalsolution/Black-Soldier-Fly-Larvae-BSFL-Uses-Life-Cycle-Farming-Jital-Solution | Documentation / informational         | Useful only as background reference                                 |
| Theneste1986/bsf-Theoneste                                                         | https://github.com/Theneste1986/bsf-Theoneste                                                         | Basic BSF farming info                | Educational only                                                    |
| william4369/NEX-EcoVentures-Climate-Circular-System                                | https://github.com/william4369/NEX-EcoVentures-Climate-Circular-System                                | Climate circular economy project      | Circular narrative inspiration only                                 |

### What Existing protein loop / BSF Repos Lack

```text id="dyu9zz"
feed-grade vs manure-grade pathway
substrate safety tracking
protein batch management
unit sensor integration
larval growth curve
harvest timing alert
frass yield tracking
cost per kg protein meal
cost per kg protein
poultry feed integration
```

### Updated Hintalu Opportunity

Create `hintalu-bsf` as a serious Circular Protein Loop operations module.

Core features:

```text id="kjimjr"
protein batch tracker
feed-grade vs manure-grade unit labeling
substrate batch log
substrate safety checklist
larvae growth monitoring
harvest reminder
frass output tracking
cost per kg fresh larvae
cost per kg dried protein meal
cost per kg protein
sensor integration
operator notes
```

### Implementation Action

Do not wait for a perfect BSFL repo. Use existing repositories only as background reference, then build Hintalu’s own protein loop module from the internal protein loop protocol.

**Priority:** VERY HIGH
This is the biggest greenfield module.

---

## 4. SMART FARM IoT PLATFORMS (General — Adaptable)

### 1. Deshan555/IOT-Smart_Farming

* **URL:** https://github.com/Deshan555/IOT-Smart_Farming
* **Tech:** Java, Arduino, NodeMCU
* **License:** Apache 2.0
* **Original Research Snapshot:** 106 stars

**Relevance to Hintalu:**
Strong general smart-farming IoT reference. Crop/greenhouse focused, but the sensor-to-dashboard pattern can transfer to poultry and BSFL.

**What Hintalu Can Learn:**

```text id="gjy5gq"
sensor-to-dashboard architecture
Arduino/NodeMCU patterns
farm monitoring logic
data flow structure
```

**Gap vs Hintalu:**

```text id="qa85cw"
crop-focused
not poultry-specific
no egg output
no protein loop
no feed formulation
```

**Implementation Action:**
Study architecture patterns, not domain logic.

**Priority:** MEDIUM to HIGH

---

### 2. agungferdi/Smart_Farming

* **URL:** https://github.com/agungferdi/Smart_Farming
* **Tech:** Next.js, TypeScript, PostgreSQL, Hono, MQTT, C++, ESP32
* **License:** MIT
* **Original Research Snapshot:** 38 stars

**Relevance to Hintalu:**
Best modern architecture fit for Hintalu’s dashboard and sensor backend.

**What Hintalu Can Learn:**

```text id="d760rz"
Next.js dashboard architecture
MQTT ingestion
PostgreSQL data model
ESP32 integration
TypeScript full-stack patterns
```

**Gap vs Hintalu:**

```text id="kc62xa"
general smart farming
no poultry records
no protein loop
no feed optimizer
no CV
```

**Implementation Action:**
Study repository structure and potentially fork for architecture reference. Adapt into Hintalu Dashboard MVP.

**Priority:** HIGH

---

### 3. SaiJeevanPuchakayala/FarmWiser

* **URL:** https://github.com/SaiJeevanPuchakayala/FarmWiser
* **Tech:** Jupyter, TinyML, Flask, Docker
* **License:** MIT
* **Original Research Snapshot:** 9 stars

**Relevance to Hintalu:**
Useful for future TinyML and low-connectivity farm intelligence.

**What Hintalu Can Learn:**

```text id="jba9uj"
notebook experimentation
TinyML thinking
Flask backend patterns
Docker packaging
edge ML workflow
```

**Gap vs Hintalu:**

```text id="3ilmmo"
not poultry-specific
not protein loop specific
not feed-economics focused
```

**Implementation Action:**
Use for future edge inference reference, not MVP core.

**Priority:** MEDIUM

---

### 4. jideoyelayo1/ES410_III

* **URL:** https://github.com/jideoyelayo1/ES410_III
* **Tech:** C, ESP32, IoT, ML
* **Original Research Snapshot:** 4 stars
* **Relevance:** Small-holder farm context similar to developing regions.

**What Hintalu Can Learn:**

```text id="ye0ik3"
low-cost IoT design
small-holder constraints
ESP32 implementation pattern
```

**Gap vs Hintalu:**

```text id="sz2822"
not poultry-specific
no controlled circular feed
no protein loop
no egg economics
```

**Implementation Action:**
Study as low-cost smallholder IoT reference.

**Priority:** MEDIUM

---

### 5. abdul2k10023/agriFW

* **URL:** https://github.com/abdul2k10023/agriFW
* **Tech:** C, ESP32, MQTT, OTA updates, multi-sensor
* **Original Research Snapshot:** 4 stars

**Relevance to Hintalu:**
Strong firmware reference for robust sensor nodes.

**What Hintalu Can Learn:**

```text id="iwxgfn"
ESP32 firmware architecture
MQTT communication
OTA updates
multi-sensor setup
field maintenance logic
```

**Gap vs Hintalu:**

```text id="2dd6x0"
general agriculture
not poultry-specific
no protein loop
no feed-cost model
```

**Implementation Action:**
Use as firmware robustness reference, especially for MQTT and OTA.

**Priority:** HIGH for firmware design

---

### Category 4 Conclusion

General smart-farm repositories can help Hintalu build:

```text id="kefvq0"
ESP32 firmware
MQTT pipeline
database structure
dashboard architecture
OTA firmware updates
edge ML experiments
```

But the poultry + protein loop + farm-feed-market intelligence domain layer must be custom-built.

---

## 5. LIVESTOCK MANAGEMENT (Adjacent Category)

| Project                                         | Tech                                | Highlights                                                        | Hintalu Relevance                                  |
| ----------------------------------------------- | ----------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------- |
| wijdanemgarred/Mooster-livestock-management-app | Flutter, Firebase, IoT              | Cattle health monitoring via IoT                                  | Mobile livestock UX reference                      |
| mutluKodcu/livestock-microservices              | Java Spring Boot                    | Microservices for livestock farms, IoT, finance, NLP vet insights | Future platform-scale architecture reference       |
| DevListtt/FarmFlow-                             | Python FastAPI, Next.js, PostgreSQL | Agricultural ERP with RFID, IoT, margin simulators                | Strong reference for ERP/economics/dashboard stack |
| Kashishsharma1108/IOT-Cattle-Health-360         | IoT                                 | Smart livestock monitoring with cloud analytics                   | Cloud livestock monitoring reference               |

### Updated Relevance

Livestock repositories are not directly implementable for Hintalu’s first MVP, but they are useful for:

```text id="z38vaf"
animal health logs
farm ERP design
finance and margin simulator
IoT service separation
mobile livestock UX
RFID or animal identity concept
```

### Best Adjacent Reference

**DevListtt/FarmFlow-** is the most relevant in this category because its FastAPI + Next.js + PostgreSQL stack is close to Hintalu’s recommended architecture.

### Gap vs Hintalu

```text id="twlrfs"
not duck-specific
not egg-production specific
not protein loop specific
not controlled circular feed-oriented
```

### Implementation Action

Study livestock ERP and margin simulator patterns. Adapt only the economic and architecture concepts into Hintalu’s dashboard.

**Priority:** MEDIUM

---

## 6. RECOMMENDED ACTIONS

### Fork / Collaborate

1. **Star and monitor** `sparrowkkz/poultry-management-suite`
   Highest-potential poultry OSS to study for farm management features.

2. **Study and adapt from** `Mehedi-Hasan-soft-web-support/Poultry-Farm-Environment-Monitoring-System-using-ESP32-and-ThingSpeak`
   MIT-licensed ESP32 poultry firmware reference. Useful for first barn sensor prototype.

3. **Study** `daveeeyyyyyy/Object-Detection-of-Broiler-Chicken-using-YOLOv5`
   Adapt YOLO pipeline for duck detection, egg/nest count support, activity trend, and crowding detection.

4. **Use as architecture reference** `agungferdi/Smart_Farming`
   Modern MQTT + Next.js + PostgreSQL + ESP32 architecture that fits Hintalu’s dashboard direction.

5. **Study** `abdul2k10023/agriFW`
   Useful for ESP32 firmware robustness, MQTT, OTA updates, and multi-sensor design.

6. **Study** `DevListtt/FarmFlow-`
   Useful for ERP, economics, and margin simulator concepts.

---

### Create / Build for Hintalu

#### 1. `hintalu-sensors`

Purpose:

```text id="258nq0"
ESP32 firmware for tropical poultry barns, protein loop units, and biomass ponds
```

Initial features:

```text id="by7c28"
DHT22 temperature/humidity
MQ-135 ammonia proxy
DS18B20 substrate temperature
HX711 load cell
MQTT publishing
device health status
offline buffer mode
```

---

#### 2. `hintalu-cv`

Purpose:

```text id="1c65f1"
CV prototype for duck activity, crowding, egg/nest support, and protein loop activity
```

Initial use cases:

```text id="a7hur7"
duck detection
crowding detection
activity trend
egg/nest count support
BSFL ramp harvest signal
```

Avoid:

```text id="9m0k45"
disease diagnosis
veterinary-grade health scoring
individual duck identity
```

---

#### 3. `hintalu-bsf`

Purpose:

```text id="3i95qa"
protein batch management module for feed-grade protein and manure-grade frass pathway
```

Initial features:

```text id="1ngfdl"
feed-grade vs manure-grade rack labeling
substrate safety checklist
batch tracking
growth curve
harvest countdown
frass output
cost per kg dried meal
cost per kg protein
```

---

#### 4. `hintalu-feed`

Purpose:

```text id="jr5wcb"
Feed ratio and cost optimization calculator with local ingredient database
```

Initial features:

```text id="lz6xch"
ingredient database
crude protein estimate
energy estimate
fiber warning
fat warning
calcium check
safe max inclusion
feed cost per kg
feed cost per egg
internal feed ratio
external dependency ratio
```

---

#### 5. `hintalu-dashboard`

Purpose:

```text id="5p7jlj"
Investor-facing and operator-facing dashboard for controlled circular feed environment
```

Initial pages:

```text id="r5bpvw"
Protocol Overview
Live Barn
Protein Loop Units
Biomass Loop
Feed Lab
Output
Economics
Early Warning
```

---

### The First-Mover Advantage

By building the missing protein loop + poultry + IoT + farm-feed-market intelligence integration stack, Hintalu can become a reference implementation for a new sub-sector.

This can attract:

```text id="kznmjj"
contributors
technical collaborators
pilot farm partners
academic researchers
investors
future hires
```

However, the first-mover advantage should not be framed only as “open-source branding.” It should be framed as:

> “Hintalu uses existing open-source building blocks, then builds the missing integration layer for controlled circular farm-feed-market intelligence in tropical duck farming.”

---

### Implementation Priority Ranking

| Rank | Reference / Build Item                | Why                                                   |
| ---: | ------------------------------------- | ----------------------------------------------------- |
|    1 | `agungferdi/Smart_Farming`            | Best modern dashboard + MQTT + ESP32 architecture fit |
|    2 | ESP32 Poultry Environment Monitor     | Best direct sensor prototype reference                |
|    3 | `sparrowkkz/poultry-management-suite` | Best poultry farm management feature reference        |
|    4 | `abdul2k10023/agriFW`                 | Good ESP32 + MQTT + OTA robustness reference          |
|    5 | YOLOv5 Broiler Detection Repo         | Best CV pipeline reference for animal counting        |
|    6 | `hintalu-bsf` custom module           | Biggest gap; must be built by Hintalu                 |
|    7 | `hintalu-feed` custom module          | Critical for feed economics and investor credibility  |
|    8 | FarmFlow-style ERP reference          | Useful for economics and platform-scale planning      |

---

### 8-Week OSS-Based Build Path

#### Week 1 — Sensor Prototype

References:

```text id="nm1qma"
ESP32 poultry monitor
agriFW
```

Build:

```text id="zcev1r"
ESP32 reads DHT22 + MQ-135
send data to MQTT or HTTP endpoint
display in simple dashboard
```

#### Week 2 — Farm Records

References:

```text id="z9e6u8"
poultry-management-suite
telelbirds
epms
```

Build:

```text id="o9qnve"
duck_batch
daily_egg_log
feed_intake_log
mortality_log
health_note
expense_log
```

#### Week 3 — Protein Loop Batch Tracker

References:

```text id="ul0pir"
protein loop/BSF documentation repos
internal protein loop protocol
```

Build:

```text id="j66j7t"
larvae_batch
unit_type
substrate_batch
harvest_log
frass_log
protein_cost_estimate
```

#### Week 4 — Dashboard MVP

References:

```text id="9f3coi"
agungferdi/Smart_Farming
FarmFlow-
Apache ECharts references
```

Build:

```text id="lg71em"
Live Barn page
Protein Loop Units page
Feed Lab page
Economics page
```

#### Week 5–6 — CV Prototype

References:

```text id="7kzbi1"
YOLOv5 broiler detection repo
YOLOv8 examples
```

Build:

```text id="gt0zdi"
duck detection demo
activity/crowding annotation guide
egg/nest count experiment
```

#### Week 7–8 — Feed Calculator

References:

```text id="ghclaq"
itik-protein-research.md
poultry FCR module references
```

Build:

```text id="03vekg"
ingredient database
feed formula calculator
feed cost per egg
internal feed ratio
safe inclusion warning
external dependency ratio
```

---

### Final Key Takeaway

Build what does not exist, but do not ignore what already exists.

The MVP should combine:

```text id="hk53c1"
existing poultry management concepts
+ existing ESP32 sensor references
+ smart farming dashboard architecture
+ YOLO object detection patterns
+ custom protein loop module
+ custom feed formulation logic
+ custom productivity and welfare risk early warning
```

Final positioning:

> Hintalu is built from proven open-source building blocks, but integrates them into a new category: controlled circular farm-feed-market intelligence for tropical duck farming.

---

*Research complete. Key takeaway: Build what does not exist. The integrated poultry + protein loop + IoT + ML stack is a greenfield opportunity on GitHub, but the implementation should be accelerated by studying and adapting the best partial open-source references.*
