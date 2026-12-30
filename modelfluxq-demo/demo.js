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
