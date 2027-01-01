"use strict";
const $=id=>document.getElementById(id);
let edge=false;
$("route").onclick=()=>{
  const mode=$("mode").value,task=$("task").value;
  const outcome=mode==="Fixture only"?"Deterministic fixture selected; local models excluded by policy":
    task==="chat"?"Illustrative Ollama model selected; availability not checked":
    mode==="Local only"?"Blocked: illustrative local model supports chat only; fixture prohibited":
    "Deterministic fixture selected; illustrative local model does not support this capability";
  $("routeOut").textContent="SIMULATED · "+mode+" / "+task+"\n"+outcome+"\nNo inference executed.";
};
$("trace").onclick=()=>$("traceOut").textContent="SIMULATED TRACE\nProvider: illustrative local model\nLatency: not measured\nTokens: unknown\nPrompt/output: not retained\nNo actual request.";
$("edge").onclick=()=>$("edgeOut").textContent="Simulated "+((edge=!edge)?"online":"unavailable")+" · no actual worker";
const outcomes={external:"Held: independent free-account verification is required; no request dispatched.",login:"Throttled: after five failed code attempts in a 60-second window, wait before retrying.",idle:"Expired: private runtime revokes session after 15 minutes idle or 60 minutes total.",origin:"Rejected: cross-origin API access is disallowed."};
$("securityTest").onclick=()=>$("securityOut").textContent="ILLUSTRATIVE ONLY\n"+outcomes[$("securityScenario").value];
const fonts=[["sora","Sora","Commanding geometric display"],["public-sans","Public Sans","Neutral interface clarity"],["ibm-plex-mono","IBM Plex Mono","Instrumentation and traces"],["barlow","Barlow","Industrial and compact"],["rajdhani","Rajdhani","Condensed technical"],["exo-2","Exo 2","Futuristic rounded"],["chakra-petch","Chakra Petch","Squared instrumentation"],["outfit","Outfit","Modern geometric"],["urbanist","Urbanist","Clean geometry"],["space-mono","Space Mono","Retro engineering"]];
fonts.forEach(([slug,name,note])=>{const b=document.createElement("button");b.className="font-card";b.dataset.font=slug;b.type="button";b.setAttribute("aria-pressed",String(slug==="sora"));for(const [tag,text,cls] of [["span","Aa 01","font-sample"],["strong",name,""],["small",note,""]]){const e=document.createElement(tag);e.textContent=text;e.className=cls;b.append(e)}b.onclick=()=>{document.documentElement.dataset.type=slug;document.querySelectorAll(".font-card").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))};$("fontCards").append(b)});

$("quotaTest").onclick=()=>{const n=Number($("quotaAttempt").value);$("quotaBar").value=n;$("quotaOutcome").textContent="SIMULATED · "+(n>=10?"100% — local cap reached; block":n>=9?"90% — critical":n>=7?"70% — warning":"0% — no local warning")+" · Provider eligibility still unverified";};

$("evalTest").onclick=()=>{$("evalOut").textContent="SIMULATED · Fixture contract 4 illustrative cases (not measured). "+($("evalScenario").value==="local"?"Local exact-response suite: 2 illustrative cases; no results measured.":"Local suite: not run without explicit opt-in.")+" No quality ranking."};
$("fallbackTest").onclick=()=>{$("fallbackOut").textContent="SIMULATED · Local adapter unavailable. "+({none:"Blocked; no retry.",local:"Eligible loopback alternative considered; no actual request.",fixture:"Eligible permitted deterministic fixture considered; no actual request."}[$("fallbackScenario").value])+" No external fallback."};
let simulatedGatewayUsed=false;
$("gatewayTest").onclick=()=>{$("gatewayOut").textContent="SIMULATED · "+(simulatedGatewayUsed?"Idempotent replay; 1 new request":"New request; 1 new request")+" · external health unknown; no actual execution";simulatedGatewayUsed=true};
$("gatewayReset").onclick=()=>{simulatedGatewayUsed=false;$("gatewayOut").textContent="SIMULATED · 0 new requests · external health unknown"};

let demoRevision=2;
$("historyRestoreDemo").onclick=()=>{if(demoRevision>=5){$("historyDemoOut").textContent="SIMULATED · Demo revision cap reached · no actual state change";return}demoRevision++;$("historyDemoOut").textContent="SIMULATED · restored r1 as new r"+demoRevision+" · r1 and r2 unchanged · no actual policy changed"};
$("draftDemoCompare").onclick=()=>{$("draftDemoOut").textContent="SIMULATED · baseline example selects fixture; hypothetical "+$("draftDemoMode").value+" "+($("draftDemoMode").value==="local-only"?"blocks fixture when no eligible local model":"permits deterministic fixture")+" · illustrative active r"+demoRevision+" unchanged · no inference"};

const simulatedProjects={bridge:0,alpha:0};
function projectDemoText(){const k=$("projectDemo").value;$("projectDemoOut").textContent="SIMULATED · "+k+" "+simulatedProjects[k]+"/3 requests · "+(simulatedProjects[k]>=3?"local cap reached; blocked":"illustrative budget remains")+" · no actual execution"}
$("projectDemo").onchange=projectDemoText;$("projectDemoAdmit").onclick=()=>{const k=$("projectDemo").value;if(simulatedProjects[k]<3)simulatedProjects[k]++;projectDemoText()};
$("forecastDemoRun").onclick=()=>{const v=Number($("forecastDemoRate").value);$("forecastDemoOut").textContent="SIMULATED · "+(Number.isFinite(v)&&v>=0&&v<=100?"hypothetical USD "+(v*0.15).toFixed(4):"invalid assumption")+" · actual billing unknown"};
$("healthDemoRun").onclick=()=>$("healthDemoOut").textContent="SIMULATED · example fixture observation passed; loopback Ollama not probed; external unknown/held · no actual probe";
$("resetDemoRun").onclick=()=>$("resetDemoOut").textContent="SIMULATED · example reservation 12:00:00 plus 60 seconds → earliest local expiry 12:01:00 · vendor reset unknown";
$("compareDemoRun").onclick=()=>$("compareDemoOut").textContent="SIMULATED · example same fixture suite baseline 3/4, candidate 4/4; +1 illustrative pass · not measured model quality";

$("demoWarmConsent").onchange=()=>{$("demoWarmStart").disabled=!$("demoWarmConsent").checked};
$("demoReadinessCheck").onclick=()=>{$("demoReadinessOut").textContent="SIMULATION ONLY · model not observed loaded; no actual model check"};
$("demoWarmStart").onclick=()=>{if(!$("demoWarmConsent").checked)return;$("demoReadinessOut").textContent="SIMULATION ONLY · illustrative loaded observation, expires quickly; no model loaded";$("demoWarmConsent").checked=false;$("demoWarmStart").disabled=true};

$("demoDatasetRun").onclick=()=>{$("demoDatasetOut").textContent="SIMULATION ONLY · dataset r1 · policy r1 · deterministic fixture. Example baseline 1/2, candidate 2/2; +1 illustrative pass. No private data, model, measured latency or execution."};

// Local illustration only; no calls, no fake live telemetry.
const demoMedia=matchMedia("(prefers-reduced-motion: reduce)");let demoPaused=false,demoSuspended=false;
function syncDemoMotion(){const reduced=demoMedia.matches;document.documentElement.dataset.motion=demoPaused||demoSuspended||document.hidden||reduced?"paused":"running";$("demoMotionToggle").textContent=reduced?"Motion reduced by system":demoPaused?"Resume flow motion":"Pause flow motion";$("demoMotionToggle").setAttribute("aria-pressed",String(demoPaused||reduced));$("demoMotionToggle").disabled=reduced;$("demoMotionReplay").disabled=demoPaused||reduced||demoSuspended||document.hidden}
$("demoMotionToggle").addEventListener("click",()=>{if(!demoMedia.matches){demoPaused=!demoPaused;syncDemoMotion()}});$("demoMotionReplay").addEventListener("click",()=>{if($("demoMotionReplay").disabled)return;const flow=document.querySelector(".flowline");flow.classList.add("motion-restart");void flow.offsetWidth;flow.classList.remove("motion-restart")});demoMedia.addEventListener("change",syncDemoMotion);document.addEventListener("visibilitychange",syncDemoMotion);window.addEventListener("pagehide",()=>{demoSuspended=true;syncDemoMotion()});window.addEventListener("pageshow",()=>{demoSuspended=false;syncDemoMotion()});syncDemoMotion();

$("demoCaseEvidence").onclick=()=>{$("demoCaseEvidenceOut").textContent="SIMULATION ONLY · fictional paired cases\nCase 1: stable pass · content pass · latency budget pass\nCase 2: regressed · content pass → fail; latency budget pass\nIllustrative pass delta -1 · no real data or export";};

const machineDemoReview=document.getElementById("demoMachineReview"),machineDemoReceipt=document.getElementById("demoMachineReceipt"),machineDemoState=document.getElementById("demoMachineState");machineDemoReview?.addEventListener("click",()=>{machineDemoState.textContent="SIMULATION ONLY · exact synthetic workflow/model/policy pins reviewed; no actual grant.";machineDemoReceipt.disabled=false});machineDemoReceipt?.addEventListener("click",()=>{machineDemoState.textContent="SIMULATION ONLY · metadata receipt illustration; advisory only, no real dispatch or action.";machineDemoReceipt.disabled=true});

const tlsDemo=document.getElementById("demoTlsState");document.getElementById("demoTlsCheck")?.addEventListener("click",()=>{tlsDemo.textContent="SIMULATION ONLY · trusted pinned certificate example, owner grant still required; no actual connection."});document.getElementById("demoTlsDeny")?.addEventListener("click",()=>{tlsDemo.textContent="SIMULATION ONLY · revoked peer held; no plaintext fallback or actual model dispatch."});

const lifecycleDemo=document.getElementById("demoLifecycleState");document.getElementById("demoLifecycleCurrent")?.addEventListener("click",()=>{lifecycleDemo.textContent="SIMULATION ONLY · example certificate and CRL dates current; no cryptographic validation."});document.getElementById("demoLifecycleDue")?.addEventListener("click",()=>{lifecycleDemo.textContent="SIMULATION ONLY · example CRL nextUpdate due soon; plan approved rotation, no change made."});document.getElementById("demoLifecycleStale")?.addEventListener("click",()=>{lifecycleDemo.textContent="SIMULATION ONLY · example stale CRL window held for review; no trust reload or model dispatch."});

const acceptanceDemo=document.getElementById("demoAcceptanceState");document.getElementById("demoAcceptancePass")?.addEventListener("click",()=>{acceptanceDemo.textContent="SIMULATION ONLY · example historical evidence meets reviewed criteria; manual decision required. No actual model identity check or approval."});document.getElementById("demoAcceptanceHeld")?.addEventListener("click",()=>{acceptanceDemo.textContent="SIMULATION ONLY · held: example policy revision stale or trace evidence missing. No route change."});document.getElementById("demoAcceptanceFixture")?.addEventListener("click",()=>{acceptanceDemo.textContent="SIMULATION ONLY · held: deterministic fixture is not actual model evidence. No dispatch."});

const profileDemo=document.getElementById("demoProfileState");document.getElementById("demoProfileCurrent")?.addEventListener("click",()=>{profileDemo.textContent="SIMULATION ONLY · example profile r2 matches two retained evidence runs; manual review required. No model approval."});document.getElementById("demoProfileOld")?.addEventListener("click",()=>{profileDemo.textContent="SIMULATION ONLY · held: selected profile r1 is superseded. No route change."});document.getElementById("demoProfileMissing")?.addEventListener("click",()=>{profileDemo.textContent="SIMULATION ONLY · held: one example run lacks retained trace evidence. No model dispatch."});

const exportDemo=document.getElementById("demoExportStatus");document.getElementById("demoExportMatch")?.addEventListener("click",()=>{exportDemo.textContent="SIMULATION ONLY · revalidated illustration; historical metadata integrity only. No actual file, approval or dispatch."});document.getElementById("demoExportStale")?.addEventListener("click",()=>{exportDemo.textContent="SIMULATION ONLY · evidence changed; explicitly reassess. Download held, no file created."});

$("attemptDemoRead").onclick=()=>{$("attemptDemoOut").textContent="SIMULATED · "+({small:"4 illustrative successes; percentiles withheld.",cap:"Retention may truncate the example window; no trend claim.",failed:"Illustrative unavailable attempt; review readiness manually, cause unknown."})[$("attemptDemoSample").value]+" No actual query, model call or provider request."};

$("routeDiagnosticDemoRead").onclick=()=>{$("routeDiagnosticDemoOut").textContent="SIMULATED · "+({unknown:"Review saved registered chat route and explicitly check readiness.",busy:"Review current local activity; wait before an approved retry.",fixture:"Deterministic fixture selected, not AI.",blocked:"Review saved policy and supported capability."})[$("routeDiagnosticDemo").value]+" No probe, policy change or inference."};

$("budgetDemoPlan").onclick=()=>{$("budgetDemoOut").textContent="SIMULATED · "+($("budgetDemoCount").value==="3"?"Three example attempts fit an invented four-attempt allowance.":"Only four of ten example attempts fit the invented allowance.")+" Budget arithmetic only; no actual admission, reservation or dispatch."};

$("reservationDemoRead").onclick=()=>{$("reservationDemoOut").textContent="SIMULATED · Example busiest hour 5 retained reservations, example minute peak 2; current cap reference only. No live ledger, provider call or billing data."};

$("tokenDemoRead").onclick=()=>{$("tokenDemoOut").textContent="SIMULATED · "+($("tokenDemoCoverage").value==="partial"?"3 illustrative complete pairs, 2 missing; paired mean withheld.":"5 illustrative complete pairs; historical paired mean available in private runtime.")+" No actual token measurement, forecast change, provider call or billing.";};

$("retireDemoRead").onclick=()=>{$("retireDemoOut").textContent="SIMULATED · "+($("retireDemoModel").value==="pinned"?"Held: model is explicitly preferred in the saved policy.":"Illustrative selector would choose another eligible local model.")+" Retained references remain; no removal authorization or actual model call.";};

$("unregisterDemoRead").onclick=()=>{$("unregisterDemoOut").textContent="SIMULATED · Exact reviewed definition → short-lived preparation → owner confirmation → metadata receipt. No actual registry change, deletion, model call or physical weight removal.";};

$("builderDemoRead").onclick=()=>{$("builderDemoOut").textContent="SIMULATED · "+($("builderDemoTask").value==="chat"?"Chat · Synthetic ping · exact expected fixture response · 1000 ms":"Classify · good service · exact positive · 1000 ms")+" → visual staging only. No actual dataset save, model run or provider call.";};

$("historicalDemoRead").onclick=()=>{$("historicalDemoOut").textContent="SIMULATED · Earlier r"+$("historicalDemoSource").value+" → reviewed exact source → clean current r3 draft → separately reviewed new version. No actual dataset read, save or model run.";};

$("draftDiffDemoRead").onclick=()=>{$("draftDiffDemoOut").textContent="SIMULATED · Position 1 changed: saved latency ceiling 1000 ms → draft 1500 ms. Position 2 added. Review only; no actual dataset read, save, or model run.";};

$("datasetLocalExportDemo").onclick=()=>{$("datasetLocalExportDemoOut").textContent="SIMULATED · Loaded r3 · verify canonical synthetic case definitions → review → consent → local JSON download. No actual file action, server check, upload, save or execution.";};
$("datasetFileDemoRead").onclick=()=>{$("datasetFileDemoOut").textContent="SIMULATED · 2 valid synthetic cases → review → explicit stage into clean JSON draft → separate save/review. No actual file read, upload, dataset save or execution.";};
