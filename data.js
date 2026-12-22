// Every number and output below comes from the project's own repo, README or a real run.
const GH = "https://github.com/SejalKhade/";
export const PROJECTS = [
{
 id:"outage", ev:1, feat:1, t:"Power Outage Risk Pipeline", a:"Data engineering", d:"Real", cover:"assets/outage_live.jpg",
 tag:"Which US utilities are most at risk when storms hit? EIA-861 + NOAA Storm Events through a medallion pipeline to a live dashboard and API.",
 kpi:[["3.44M","records processed"],["1,677","utilities scored"],["336","high-risk utilities (20%)"],["28","MLflow experiments"]],
 q:"Which US electric utilities are most likely to have poor reliability when storms hit?",
 b:"A Bronze, Silver, Gold pipeline over 3.44M records with dbt models, Prefect and Airflow orchestration, 28 MLflow experiments, SHAP explanations, a FastAPI service and a Hugging Face dashboard. Publishes to AWS S3 (Athena) or Azure ADLS Gen2.",
 r:"Early models scored a perfect ROC-AUC of 1.0. I traced it to leakage from SAIDI-derived features, removed them, and reported the honest score of about 0.67.",
 shots:[["assets/outage_live.jpg","Live dashboard: 1,677 utilities, 336 high risk, state choropleth and risk charts"],["assets/outage_mlflow.jpg","MLflow: 28 tracked experiments"],["assets/outage_shap.jpg","SHAP beeswarm: what drives per-utility risk"],["assets/outage_swagger.jpg","FastAPI service: interactive API docs"],["assets/outage_predict.jpg","API prediction call"]],
 live:"https://sejjjallll-power-outage-risk-dashboard.hf.space", code:GH+"Power-Outage-Risk-Pipeline",
 table:{h:["Model run","ROC-AUC"],rows:[["With SAIDI-derived features (leaked)","1.00"],["After removing the leak","≈ 0.67"]]},
 flow:[["EIA-861 + NOAA","sv"],["Bronze","b"],["Silver · dbt","sv"],["Gold","gd"],["MLflow · SHAP","o"],["FastAPI · Dashboard","o"]],
 stack:"PySpark · dbt · Airflow · Prefect · MLflow · SHAP · FastAPI · Docker · AWS S3/Athena · Azure Data Factory · Fabric"
},
{
 id:"hsr", ev:1, feat:1, t:"Texas HSR + Robotaxi Cost Analysis", a:"Data engineering", d:"Real", cover:"assets/hsr_live.jpg",
 tag:"Cost, emissions and demand of high-speed rail with robotaxi first and last mile on Texas corridors. 7 government datasets, 1,000-run Monte Carlo.",
 kpi:[["1.82M","riders per year"],["87,087 t","CO₂ avoided per year"],["$118.3M","annual revenue"],["1.8 hrs","saved vs driving"]],
 q:"What do cost, emissions and demand look like if high-speed rail is paired with robotaxi first and last mile?",
 b:"A pipeline joining 7 public datasets (TxDOT, BTS, ERCOT, EPA, Census) with Pandera validation, a DuckDB model, 3 adoption scenarios and a 1,000-run Monte Carlo, served in Streamlit. 29 tests.",
 r:"An interactive decision tool. The KPIs shown are the Medium adoption scenario: choose a scenario and routes and everything recomputes.",
 shots:[["assets/hsr_live.jpg","Live app: KPIs for the Medium adoption scenario and the corridor map"]],
 live:"https://texas-hsr-robotaxi-transportation-supply-cost-analysis-ybo8p2r.streamlit.app/?embed=true", code:GH+"Texas-HSR-Robotaxi-Transportation-Supply-Cost-Analysis",
 note:"Scenario outputs are model estimates, not forecasts.",
 stack:"DuckDB · Pandera · Monte Carlo · Streamlit · GitHub Actions"
},
{
 id:"email", feat:1, t:"Email Campaign Incrementality", a:"Analytics", d:"Real", cover:"assets/email_lift.jpg",
 tag:"Did two email campaigns cause purchases or reach people who would have bought anyway? A randomized test of 64,000 customers.",
 kpi:[["+7.7 pts","men's email visit lift (+72%)"],["+4.5 pts","women's email visit lift (+43%)"],["$770","incremental revenue per 1,000 emails"],["−45% sends","keeps 89% of the lift"]],
 q:"Did two email campaigns cause purchases, or reach people who would have bought anyway?",
 b:"Analysis of 64,000 customers against a no-email holdout on the Hillstrom randomized test. Checked randomization (SRM, covariate balance), then replicated every test in R.",
 r:"Both emails lift visits (p < 0.001). The women's email only works on past women's buyers (+7.3 vs +1.1 pts), so a targeting rule cuts sends 45% and keeps 89% of the lift.",
 shots:[["assets/email_lift.jpg","Incremental visit rate vs the no-email control, with 95% confidence intervals"],["assets/email_targeting.jpg","Women's email lift by customer segment"],["assets/email_athena.jpg","SQL on AWS Athena: the same query on the warehouse"]],
 live:"https://sejjjallll-email-campaign-incrementality.static.hf.space/", code:GH+"email-campaign-incrementality",
 table:{h:["Women's email, visit lift","Points"],rows:[["Past women's buyers","+7.3"],["Everyone else","+1.1"]]},
 stack:"SQL · Python · R · statsmodels · DuckDB · AWS Athena"
},
{
 id:"controltest", feat:1, t:"Full-Population Control Testing", a:"Analytics", d:"Synthetic", cover:"assets/controltest_out.jpg",
 tag:"Test every access request instead of a sample, and measure how often a sample would have missed the problem.",
 kpi:[["20,000","requests tested (100%)"],["480","with an exception (2.40%)"],["45.5%","chance a 25-item sample finds any"],["1 of 150","approvers flagged at 5% FDR"]],
 q:"What does a traditional audit sample miss, and who is behind the exceptions?",
 b:"Six access-control tests run on all 20,000 synthetic requests with planted failures, so accuracy is measured instead of asserted. Hypergeometric sampling math, an approver concentration test (Benjamini-Hochberg) and a measured Claude review of justifications.",
 r:"Rules matched the planted truth with 0 false positives and 0 false negatives. One approver had 83 exceptions in 228 approvals (36.4% vs 2.4% overall). Keyword rules missed 0 of 1,514 plain-language problems.",
 shots:[["assets/controltest_out.jpg","Live app output after clicking Run audit tests (seed 42)"]],
 live:"https://sejalkhade-full-population-control-testing--dashboardapp-f337di.streamlit.app/?embed=true", code:GH+"Full-Population-Control-Testing-with-Measured-GenAI-Reliability",
 table:{h:["Result","Value"],rows:[["Rules vs planted truth","0 FP, 0 FN across 6 controls"],["25-item sample finds one self-approval","9.5%"],["Upper bound after 0 exceptions in 25","11.3% (tolerable: 5%)"],["Flagged approver","83 of 228 (36.4%)"],["Keyword rules, red-flag recall","50.1%"]]},
 note:"Synthetic population with planted failures; labels are known by construction.",
 stack:"Python · SQL · Claude · Streamlit"
},
{
 id:"orchestrator", feat:1, t:"Shipment Agent Orchestrator", a:"Applied AI", d:"Simulated", cover:null,
 tag:"Keeps parallel AI agents reliable when calls time out, carriers decline or the process crashes. Retries, crash-safe state, human escalation.",
 kpi:[["33% → 99%","shipments delivered"],["198 / 200","delivered with retries"],["2","escalated to a human"],["7 / 7","tests passing"]],
 q:"When many AI agents run in parallel, calls time out, carriers decline and processes crash. How do you stop work being lost?",
 b:"An asyncio engine with a concurrency cap, retries with backoff and jitter, crash-safe SQLite state, a full decision trace and a human escalation queue.",
 r:"On 200 simulated shipments with 25% of agent calls failing: 66 delivered without retries, 198 with them. The other 2 go to a person with a reason.",
 shots:[], code:GH+"shipment-agent-orchestrator",
 log:`$ python run_eval.py
200 simulated shipments, 25% of agent calls fail transiently, 10% of carriers decline

max_retries=0: delivered 66/200 (33.0%), sent to human 134, retries used 134, 0.17s wall
max_retries=3: delivered 198/200 (99.0%), sent to human 2, retries used 263, 0.33s wall

$ python -m pytest -q
.......                                                                  [100%]
7 passed in 1.12s`,
 flow:[["Quote","o"],["Dispatch","o"],["Track","o"],["Notify","o"]],
 note:"Simulation: carriers, rates and failures are seeded. The agents use plain rules, not an LLM; the orchestration layer is the product.",
 stack:"Python · asyncio · SQLite · pytest"
},
{
 id:"agentguard", feat:1, t:"AgentGuard", a:"Applied AI", d:"Simulated", cover:"assets/agentguard_out.jpg",
 tag:"Scores every AI agent tool call by blast radius before it runs and gates destructive ones behind human approval.",
 kpi:[["4","blast-radius tiers"],["3 of 6","sample actions blocked or pending"],["72","tests, ~99% coverage"],["No API call","for read-only actions"]],
 q:"How do you stop an AI agent from deleting a production environment because nothing classified the risk first?",
 b:"A FastAPI service that classifies each action into 4 tiers, auto-approves tiers 0-1, blocks tiers 2-3 behind 1 or 2 human approvers, and writes an audit entry for every decision. Built around the December 2025 AWS Kiro incident.",
 r:"In the live run, read-only calls pass, a prod delete waits for approval, and recreating a production environment is blocked outright.",
 shots:[["assets/agentguard_out.jpg","Live app after clicking Run Pipeline: 6 actions classified"]],
 live:"https://agentguard-bkilervpbnwwetffdwjyxp.streamlit.app/?embed=true", code:GH+"AgentGuard",
 table:{h:["Action","Tier","Gate"],rows:[["get_cost_explorer_data","Read only (0.0)","Auto approved"],["update_config","Reversible (33.3)","Auto approved"],["delete_table","Destructive (66.7)","Pending approval"],["recreate_environment","Catastrophic (100)","Blocked"],["list_s3_buckets","Read only (0.0)","Auto approved"],["terminate_instance","Destructive (66.7)","Pending approval"]]},
 stack:"FastAPI · Claude · Streamlit · Docker · GitHub Actions"
},
{
 id:"recon", t:"Recon Sentry", a:"Data engineering", d:"Synthetic", cover:null,
 tag:"dbt reconciliation pipeline that finds 7 types of financial break across merchants, claims and servicer reimbursements.",
 kpi:[["64 / 64","dbt build steps passed on Snowflake"],["48","automated data tests"],["7","break types detected"],["18.6 s","full build time"]],
 q:"Money moves between merchants, a platform and servicers, and the ledgers rarely agree. Where are the breaks?",
 b:"A medallion dbt pipeline (staging, intermediate, marts, analytics) that runs on DuckDB locally and Snowflake in the cloud, orchestrated with Prefect and gated by CI. A Streamlit audit view compares detected vs planted breaks.",
 r:"Every break type is caught and tested, including a business invariant that a reimbursement can never exceed its contract's coverage limit.",
 shots:[], code:GH+"recon-sentry",
 log:`$ dbt build --target snowflake
Done. PASS=64  WARN=0  ERROR=0  SKIP=0  TOTAL=64  (18.6s)

Account: AWS US-East-2   Warehouse: COMPUTE_WH
Break types: orphan_contract · timing_break · amount_break · orphan_claim
             duplicate_claim · overpayment · coverage_exceeded`,
 table:{h:["Layer","Tests"],rows:[["Sources","not_null, unique, referential integrity on 6 tables"],["Staging","not_null + unique on every model"],["Marts","accepted_values, not_null, unique"],["Singular invariant","reimbursement never exceeds coverage limit"]]},
 flow:[["Raw seeds","sv"],["Staging","b"],["Intermediate","sv"],["Marts","gd"],["Analytics","o"],["48 tests","o"]],
 note:"Synthetic data. Run log is from the repo's Snowflake validation (docs/snowflake_run.md).",
 stack:"dbt · Snowflake · DuckDB · Prefect · Streamlit · GitHub Actions"
},
{
 id:"dfw", ev:1, t:"DFW Rooftop Solar & Grid Readiness", a:"Data engineering", d:"Real", cover:"assets/dfw_dashboard.jpg",
 tag:"Which commercial buildings are the highest-ROI targets for solar? 8,612 buildings scored across 11 DFW counties.",
 kpi:[["8,612","commercial buildings"],["11","DFW counties"],["15.71M MWh","estimated yearly potential"],["$19.56B","estimated install cost"]],
 q:"Which DFW commercial buildings are the highest-ROI targets for solar investment?",
 b:"A geospatial pipeline scoring buildings on a weighted model (50% generation potential, 30% household reach, 20% EV gap), combining Census ACS5, NREL and OpenStreetMap, with a Power BI dashboard and Folium maps.",
 r:"A ranked target list and maps showing where generation potential and EV charging gaps overlap.",
 shots:[["assets/dfw_dashboard.jpg","Power BI dashboard (full view)"],["assets/dfw_filtered.jpg","Power BI dashboard with filters applied"],["assets/dfw_map_dallas.jpg","Map: urban Dallas buildings"],["assets/dfw_ev_gap.jpg","Map: EV service gap"],["assets/dfw_percapita.jpg","Map: per-capita potential"]],
 code:GH+"DFW-Commercial-Rooftop-Solar-Energy-and-Grid-Readiness-Analysis-",
 stack:"GeoPandas · OSMnx · Folium · Power BI · Census ACS5 · NREL API"
},
{
 id:"battery", ev:1, t:"Battery Cell QC Pipeline", a:"Data engineering", d:"Simulated", cover:"assets/battery_dash.jpg",
 tag:"Bronze/Silver/Gold DuckDB pipeline with SPC limits and Isolation Forest, served to a D3.js dashboard.",
 kpi:[["49,500","sensor readings"],["395 / 91 / 14","PASS / REVIEW / FAIL of 500 cells"],["14 of 15","defective-lot cells caught"],["0","healthy cells failed"]],
 q:"Can a pipeline flag a defective production lot without failing healthy cells?",
 b:"Generated 500 cells x 3 stages x 33 cycles, cleaned in Silver with 3-sigma control limits via window functions, then scored in Gold with Isolation Forest plus SPC flags. Served by a Flask API into a D3.js dashboard.",
 r:"14 of the 15 defective-lot cells failed, and no healthy cell did. The one missed cell landed in REVIEW, so it still gets a second look.",
 shots:[["assets/battery_dash.jpg","Dashboard I ran locally from the repo: KPIs, SPC control chart, flagged cells"]],
 code:GH+"battery-cell-qc-pipeline",
 log:`$ python scripts/generate_data.py
Generated 49,500 sensor readings across 500 cells
$ python scripts/build_silver_gold.py
Silver: 49,500 clean rows
Building Gold layer (Isolation Forest + SPC)...
Gold: 1,680 anomalies detected
Cell yield: {'PASS': 395, 'REVIEW': 91, 'FAIL': 14}`,
 note:"Simulated sensor data with a planted defective lot.",
 stack:"DuckDB · scikit-learn · SPC · Flask · D3.js · GitHub Actions"
},
{
 id:"moxie", t:"Field Ops KPI Dashboard", a:"Data engineering", d:"Demo data", cover:"assets/moxie_dash.jpg",
 tag:"DuckDB star schema and a 5-endpoint API answering field-service KPIs, with a D3.js dashboard.",
 kpi:[["2,000","jobs"],["89.6%","completion rate"],["28","pytest tests"],["85%","coverage gate in CI"]],
 q:"Can manual Excel joins across field-service tools be replaced by one queryable model?",
 b:"A DuckDB star schema (fact_jobs, fact_routes, dim_technician) with analytical SQL (CTEs, RANK, rolling windows) behind a 5-endpoint Flask API and a D3.js dashboard.",
 r:"Cancellation by ZIP, revenue per mile by technician, scheduling gaps and cancel reasons, all answered from one model.",
 shots:[["assets/moxie_dash.jpg","Dashboard I ran locally from the repo"]], code:GH+"moxie-field-ops-dashboard",
 log:`$ python generate_data.py
DB built: 2000 jobs, 1792 routes, 20 technicians
$ python app.py   # http://localhost:5050`,
 note:"Generated demo data.",
 stack:"DuckDB · SQL window functions · Flask · D3.js · pytest · GitHub Actions"
},
{
 id:"preflight", t:"Sync Pre-Flight Checker", a:"Applied AI", d:"Simulated", cover:"assets/preflight_out.jpg",
 tag:"Predicts integration sync errors before a sync runs instead of discovering them one failed run at a time.",
 kpi:[["77.4%","precision (pre-flight)"],["100%","recall on 24 issues"],["4 → 1","rounds to a clean sync"],["42 → 0","error messages"]],
 q:"When child records arrive before their parents, they fail with errors that have nothing wrong with the data. Can those be found first?",
 b:"Dependency-ordered pre-flight rules compared against a naive sync simulator, with an optional Claude review of free-text fields. Built from a vendor's public error documentation.",
 r:"The pre-flight plan reaches a clean batch in 1 round instead of 4 and generates no error messages, at 77.4% precision.",
 shots:[["assets/preflight_out.jpg","Live app after clicking Run pipelines"]],
 live:"https://sync-preflight-mki9jwfanjxtryej869b2s.streamlit.app/?embed=true", code:GH+"sync-preflight",
 note:"The app states it plainly: data is simulated, recall of 100% is expected by construction, and this comparison likely overstates the gap. Not affiliated with the vendor.",
 stack:"Python · Streamlit · Claude · simulation"
},
{
 id:"nl2sql", t:"Guardrailed SQL Assistant", a:"Applied AI", d:"Demo data", cover:"assets/nl2sql_out.jpg",
 tag:"Plain-English questions to validated, read-only SQL over 790K rows, with guardrails that block unsafe queries.",
 kpi:[["87.5%","35 of 40 benchmark questions correct"],["790,035","rows across 4 tables"],["18","documents in the RAG store"],["4","difficulty tiers tested"]],
 q:"Can non-technical users query a database in plain English without an analyst, and without unsafe SQL?",
 b:"RAG over schema, docs and example queries (Chroma), SQL written by Claude through LangChain, then a guardrail layer that blocks DDL/DML, unknown tables and columns and failed dry-runs before anything touches the database.",
 r:"A 40-question benchmark compares result sets against gold SQL, not just whether queries run: 35 of 40 correct.",
 shots:[["assets/nl2sql_out.jpg","Live app: dataset, schema and knowledge base (queries need an API key)"]],
 live:"https://nl-to-sql-agent-auq9ip5wjmdpquzdoglneu.streamlit.app/?embed=true", code:GH+"guardrailed-sql-assistant",
 table:{h:["Benchmark tier","Questions"],rows:[["Simple","10"],["Medium","15"],["Hard","10"],["Edge","5"]]},
 note:"Running a question calls the Claude API, so the live demo needs a key.",
 stack:"LangChain · Claude · ChromaDB · DuckDB · Streamlit"
},
{
 id:"ab", t:"Fulfillment & Supply Defect Intelligence", a:"Supply chain", d:"Simulated", cover:"assets/ab_out.jpg",
 tag:"Finds where fulfillment, inventory and suppliers go wrong, ranks causes and turns them into an owned escalation list and an Excel report.",
 kpi:[["5.54M","simulated shipments"],["3 of 3","seeded events found, 0 false positives"],["18","prioritized escalations"],["69","tests"]],
 q:"Where are fulfillment, inventory and suppliers going wrong, and who owns the fix?",
 b:"9 SQL queries on DuckDB, anomaly detection against a same-weekday baseline, contribution analysis, supplier OTIF, safety stock and reorder points, a scored escalation queue and a 13-sheet Excel report with real VBA macros.",
 r:"Detection found all 3 seeded events with zero false positives. The live dashboard shows overall defect rate, open P1s, OTIF and fill rate.",
 shots:[["assets/ab_out.jpg","Live app after clicking Run analysis: defect rate by node, weekly trend, Pareto, anomalies"]],
 live:"https://ab-fulfillment-and-supply-defect-intelligence-etfnx89oepymfmwy.streamlit.app/?embed=true", code:GH+"AB-Fulfillment-and-Supply-Defect-Intelligence",
 note:"All data is simulated, with seeded problems so the tests can prove detection works.",
 stack:"DuckDB · SQL · pandas · Excel · VBA · Streamlit · pytest"
},
{
 id:"construction", t:"Construction Job Cost Pipeline", a:"Data engineering", d:"Demo data", cover:null,
 tag:"PySpark ingest, dbt models and Dagster orchestration where every bad row is quarantined with a reason.",
 kpi:[["204,324","raw cost rows ingested"],["1,847","quarantined with a reason (0.9%)"],["43","data-quality checks per run"],["27","end-to-end tests"]],
 q:"How do you trust cost data when feeds resend duplicates and contain bad rows?",
 b:"PySpark ingestion, dbt models and Dagster orchestration with schema contracts, freshness, completeness and business-rule checks. Bad rows land in quarantine with a reason, and a dbt test proves nothing is lost.",
 r:"2,009 duplicates removed, 200,468 clean fact rows, and 60 projects scored: 17 on track, 36 watch, 7 at risk.",
 shots:[], code:GH+"construction-job-cost-pipeline",
 table:{h:["What","Number"],rows:[["Raw cost rows ingested","204,324"],["Re-sent duplicates removed","2,009"],["Clean rows in fct_job_cost","200,468"],["Quarantined rows","1,847 (0.9%)"],["Bad progress updates caught","76"],["Projects scored","60: 17 on track, 36 watch, 7 at risk"]]},
 flow:[["Daily files","sv"],["PySpark Bronze","b"],["Validate · quarantine","sv"],["dbt marts","gd"],["Dagster alerts","o"]],
 note:"Demo data. Figures are from the repo README.",
 stack:"PySpark · dbt · Dagster · DuckDB · pytest · GitHub Actions"
},
{
 id:"handoff", t:"EnterpriseAI Handoff Kit", a:"Applied AI", d:"Simulated", cover:null,
 tag:"Monitors a RAG system after handover: stale and drifted chunks get discounted, and SHA-256 checks prove when text has changed.",
 kpi:[["0.62 → 0.89","retrieval precision"],["1.00","recall, unchanged"],["0.50 → 0.10","false positive rate"],["+17.9 pts","F1"]],
 q:"After a RAG system is handed over, how do you know retrieval is still good?",
 b:"Freshness-aware ranking over a vector store, drift detection with SHA-256 hashes, and a labelled evaluation: 10 documents, 21 chunks, 18 labelled queries, both columns on real retrieval.",
 r:"Four false positives removed and every true positive kept.",
 shots:[], code:GH+"EnterpriseAI-Handoff-Kit",
 table:{h:["Metric","Without","With freshness ranking"],rows:[["Precision","0.6154","0.8889"],["Recall","1.0000","1.0000"],["F1","0.7619","0.9412"],["False positive rate","0.5000","0.1000"],["Accuracy","0.7222","0.9444"]]},
 note:"Measured on the bundled demo corpus, not on production data.",
 stack:"ChromaDB · Python · Node · SHA-256 drift checks"
},
{
 id:"spotify", t:"Spotify Vibe Shift A/B Test", a:"Analytics", d:"Simulated", cover:null,
 tag:"Stratified A/B design for emotionally opposite recommendations, with a skip-rate guardrail that points to a targeted launch.",
 kpi:[["+9.7%","overall engagement lift"],["+11.9%","best segment (moderate comfort zone)"],["0.52","Cohen's d, best segment"],["p < 0.001","significance"]],
 q:"Does recommending emotionally opposite music increase engagement without hurting discovery?",
 b:"A stratified A/B test design with simulated treatment effects, segment-level analysis and guardrail metrics.",
 r:"The overall lift hides big segment differences: launch for the moderate comfort-zone users, not everyone.",
 shots:[], code:GH+"Spotify-Vibe-Shift-A-B-Test-Analysis",
 note:"Treatment effects are simulated by design.", stack:"Python · SciPy · scikit-learn · statsmodels"
},
{
 id:"delivery", t:"Delivery Delay Drivers", a:"Analytics", d:"Real", cover:"assets/delivery.jpg",
 tag:"Why is on-time delivery weaker in some markets? 197K DoorDash orders, logistic regression and a KPI tree.",
 kpi:[["197,428","orders analyzed"],["5.7 pts","Market 1 vs Market 5 gap"],["p < 0.001","significance"],["OR ≈ 0.50","Market 1 at zero busyness"]],
 q:"What drives delivery delays across markets?",
 b:"Notebook analysis of 197,428 orders: delay distributions, market comparison, logistic regression with busyness interaction, KPI tree and a Power BI dashboard.",
 r:"Market 1 is structurally weak, while Market 5 is fragile only at peaks, so they need different interventions.",
 shots:[["assets/delivery.jpg","Distribution of delays with the 15 and 30 minute thresholds"],["assets/delivery_2.jpg","Notebook output 2"],["assets/delivery_3.jpg","Notebook output 3"],["assets/delivery_4.jpg","Notebook output 4"],["assets/delivery_5.jpg","Notebook output 5"],["assets/delivery_6.jpg","Notebook output 6"],["assets/delivery_7.jpg","Notebook output 7"]],
 code:GH+"Delivery-Insights-Identifying-Drivers-of-Delays", stack:"Python · SQL · statsmodels · Power BI"
},
{
 id:"publisher", t:"Publisher Revenue Intelligence", a:"Analytics", d:"Synthetic", cover:null,
 tag:"BigQuery, dbt and Looker Studio for ad monetization: RPM trends, fill-rate gaps, channel attribution.",
 kpi:[["2.7×","video RPM vs display"],["+44.9%","Q4 vs Q1 RPM"],["24 of 50","publishers under 80% fill"],["55%","revenue from 5 premium publishers"]],
 q:"Where is publisher revenue being left on the table?",
 b:"A Python generator loads 146,200 ad events into partitioned BigQuery tables, 10 dbt models (48 tests) build a star schema, and a 4-page Looker Studio dashboard sits on the marts.",
 r:"Video RPM is $13.98 vs $5.24 for display on 15% of impressions. Underfilled publishers represent an estimated $45.7M of unfilled revenue.",
 shots:[], liveExternal:"https://datastudio.google.com/reporting/216bc45d-1a48-4ae0-9763-1ddb2a894cad", code:GH+"publisher-revenue-intelligence",
 note:"Modeled on AdSense and Ad Manager metrics with synthetic data.", stack:"BigQuery · dbt · Looker Studio · Python"
},
{
 id:"control", t:"Supply Chain Control Tower", a:"Applied AI", d:"Synthetic", cover:null,
 tag:"SAP MM-structured ERP data with exception triage, anomaly detection and Claude natural-language-to-SQL.",
 kpi:[["820","purchase orders"],["5","rule-based anomaly detectors"],["$1M+","anomalous spend flagged"],["7","dashboard views"]],
 q:"Where should a procurement team investigate first?",
 b:"A synthetic SAP MM dataset (EKKO, EKPO, LFA1, MARA, MSEG, RBKP) in DuckDB, a composite 0-100 risk score, supplier dependency and disruption scenarios, and a Claude-powered NL-to-SQL tab.",
 r:"Five detectors flag more than $1M of anomalous spend across 820 POs, ranked by risk score.",
 shots:[], code:GH+"supply-chain-control-tower", note:"Synthetic data seeded at exact anomaly rates.", stack:"Streamlit · DuckDB · Plotly · Claude · Docker"
},
{
 id:"tier", t:"Tier Deep", a:"Applied AI", d:"Real", cover:null,
 tag:"Four-agent LangGraph pipeline that maps a company's supplier network and scores every link on uncertainty.",
 kpi:[["4","agents in the pipeline"],["5","uncertainty signals per supplier link"],["Tesla","runnable demo anchor"],["JSON","audit report export"]],
 q:"How do you map sub-tier suppliers without stating guesses as facts?",
 b:"LangGraph agents that read 10-K filings and SEC EDGAR, a verification agent that checks each claim, and a graph that sorts edges lowest-confidence first with a full agent trace.",
 r:"Weak links, such as an unverified blog rumor, surface first with the reasons they score low.",
 shots:[], code:GH+"tier-deep", stack:"LangGraph · Claude · Streamlit"
},
{
 id:"hr", t:"HR Attrition Analytics Dashboard", a:"BI", d:"Public dataset", cover:"assets/hr_dashboard.jpg",
 tag:"Interactive Excel dashboard with pivot tables, slicers and KPI tracking across 1,470 employees.",
 kpi:[["1,470","employees"]],
 q:"Where is attrition concentrated?", b:"Excel pivot tables and slicers feeding a one-page dashboard.", r:"A filterable view of attrition across the workforce.",
 shots:[["assets/hr_dashboard.jpg","Dashboard"]], code:GH+"Excel-HR_Analytics", stack:"Excel · Pivot tables · Slicers"
},
{
 id:"customer", t:"Customer & Product Sales Dashboard", a:"BI", d:"Public dataset", cover:"assets/customer_dashboard.jpg",
 tag:"Sales dashboard by customer and product.",
 kpi:[],
 q:"Which customers and products drive sales?", b:"A dashboard summarizing sales by customer and product.", r:"A one-page view for sales decisions.",
 shots:[["assets/customer_dashboard.jpg","Dashboard"]], code:GH+"Customer-Product-Sales-Analysis-Dashboard", stack:"BI dashboard"
},
{
 id:"prime", t:"Prime Video Content Dashboard", a:"BI", d:"Public dataset", cover:"assets/prime_dashboard.jpg",
 tag:"Power BI dashboard analysing Amazon Prime Video titles, TV shows and movies from 1920 to 2021.",
 kpi:[["1920–2021","title range"]],
 q:"What does the Prime Video catalogue look like over time?", b:"A Power BI report on titles, shows and movies.", r:"An interactive view of the catalogue by type and year.",
 shots:[["assets/prime_dashboard.jpg","Dashboard"]], code:GH+"Amazon-Prime-Video-Dashboard-using-Power-BI", stack:"Power BI"
}
];
