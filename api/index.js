import { Pool } from 'pg';
import crypto from 'node:crypto';

let pool;
function db(){
  if(!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured');
  if(!pool) pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false},max:3,idleTimeoutMillis:10000,connectionTimeoutMillis:5000});
  return pool;
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function getFlag(id){
  const secret=process.env.CTF2_FLAG_SECRET;
  if(!secret || secret.length < 32) throw new Error('CTF2_FLAG_SECRET must be configured with at least 32 characters');
  const digest=crypto.createHmac('sha256',secret).update(`gcit-ctf2:${id}:advanced-web-security`).digest('hex').slice(0,24);
  return `GCIT2{${id}_${digest}}`;
}
const flags=Object.fromEntries(Array.from({length:15},(_,i)=>{const n=String(i+1).padStart(2,'0');const id=`F${n}`;return [id,getFlag(id)];}));
const groups=[
 {name:'Injection Attacks',range:'F01-F03',desc:'Investigate advanced injection flaws through controlled request analysis.',items:[
  ['F01','SQL Injection: Union-Based','A legacy catalogue endpoint combines user input with a database query.','Inspect the catalogue search request in Burp Suite Repeater. In this safe simulation, test whether a UNION and SELECT pattern is recognised. Explain how column compatibility affects UNION-based SQL injection.','Search input','A simulated additional catalogue record is identified.','q','union'],
  ['F02','Operating System Command Injection','A diagnostic utility passes user input to a simulated command processor.','Inspect the diagnostic request. Test a command separator followed by a harmless identity command. This simulator never executes operating-system commands.','Diagnostic input','The simulated command sequence is recognised.','q','command'],
  ['F03','NoSQL Injection','A JSON-based sign-in endpoint uses an unsafe query construction pattern.','Inspect the JSON login request. Test an operator-shaped value in the username field and explain how NoSQL operators can change query logic. The endpoint is simulated.','Username value','The simulated NoSQL operator condition is recognised.','q','nosql']
 ]},
 {name:'Client-Side Attacks',range:'F04-F06',desc:'Analyse browser-side execution and cross-site request trust.',items:[
  ['F04','Stored Cross-Site Scripting (XSS)','A feedback function stores user input that is later displayed to another visitor.','Submit a harmless script marker to the feedback form. Inspect the stored preview and explain the risk of rendering untrusted content without output encoding. No script is executed.','Feedback text','The stored unsafe-output marker is detected.','q','xss'],
  ['F05','DOM-Based Cross-Site Scripting (XSS)','A client-side preview function reads URL input and passes it to a simulated unsafe DOM sink.','Inspect the client-side script. Identify the source and sink, then submit a script-like marker in the URL fragment. The simulator does not execute JavaScript.','URL fragment','The simulated DOM source-to-sink condition is identified.','q','xss'],
  ['F06','Cross-Site Request Forgery (CSRF)','A profile preference endpoint does not require an anti-CSRF token in the simulation.','Inspect the state-changing preference request. Demonstrate in the lab simulation that the request is accepted without a CSRF token and explain the missing control.','Request method','The simulated state-changing request without a token is identified.','q','csrf']
 ]},
 {name:'Application Logic Attacks',range:'F07-F09',desc:'Test transaction integrity, workflow enforcement and trust boundaries.',items:[
  ['F07','Price or Quantity Manipulation','A simulated checkout trusts client-supplied transaction values.','Inspect the checkout request. Modify the price or total parameter in the simulation and compare the submitted value with the expected server-side calculation.','Price / quantity','A client-controlled transaction value is recognised.','q','price'],
  ['F08','Workflow Bypass','A multi-step approval process fails to enforce the required sequence.','Review the workflow steps and attempt to access the final action without completing the preceding approval stage. The result is simulated.','Workflow step','The out-of-sequence final action is recognised.','q','final'],
  ['F09','Trust Boundary Violation','A staff-only decision is controlled by a client-supplied role or privilege field.','Inspect the request and test whether changing the client-supplied role field affects the simulated decision. Explain why the server must enforce privileges.','Role value','A client-controlled privilege value is recognised.','q','admin']
 ]},
 {name:'File and Server-Side Attacks',range:'F10-F12',desc:'Assess file validation, path handling and server-side request behaviour.',items:[
  ['F10','File Extension and Content-Type Validation Bypass','The upload validator trusts the supplied content type instead of verifying file content.','Compare a harmless test filename extension with its declared MIME type. Demonstrate the mismatch accepted by the simulated validator. No executable file is stored or run.','MIME type','The inconsistent file type is recognised.','q','image'],
  ['F11','Path Traversal','A document preview endpoint normalises paths incorrectly.','Test the document parameter with traversal sequences to request the simulated restricted notice file. The challenge uses a virtual file map and never accesses host files.','File path','The simulated restricted file request is recognised.','q','traversal'],
  ['F12','Server-Side Request Forgery (SSRF)','A URL preview service accepts a user-controlled destination.','Submit the designated simulated internal service URL. The lab maps the destination to a mock response and does not make network requests.','Destination URL','The simulated internal service request is recognised.','q','internal']
 ]},
 {name:'API Security and Misconfiguration',range:'F13-F15',desc:'Inspect API authentication, authorisation and data minimisation.',items:[
  ['F13','API Authentication Weakness','A demonstration API accepts a predictable development token.','Inspect the API authentication requirement and test the lab-only development token. Do not reuse real credentials.','API token','The simulated API accepts the weak development token.','q','dev-token'],
  ['F14','API Authorisation Weakness','An API returns an object belonging to another simulated user without checking ownership.','Request the supplied second test record identifier using the standard student context. Compare the returned record with the expected access boundary.','Record ID','The second simulated user record is returned.','q','202'],
  ['F15','Excessive Data Exposure through API','An API returns internal properties that are not required by the client.','Inspect the profile API response and identify unnecessary internal properties such as staff notes or account metadata.','API resource','The simulated internal property is identified.','q','internal']
 ]}
];
const all=groups.flatMap(g=>g.items.map(x=>({id:x[0],title:x[1],objective:x[2],steps:x[3],input:x[4],evidence:x[5],param:x[6],kind:x[7],domain:g.name,range:g.range})));
const byId=Object.fromEntries(all.map(x=>[x.id,x]));
// Each challenge has a dedicated, harmless lab interaction. These endpoints model
// vulnerable behaviour with synthetic data only; they never execute user input.
const labs={
 F01:{path:'/lab/catalogue/search',label:'Catalogue search term',name:'q',value:"wireless router",help:'Test a UNION-based catalogue query pattern.'},
 F02:{path:'/lab/diagnostics/run',label:'Diagnostic argument',name:'q',value:'127.0.0.1',help:'The lab recognises a command separator and harmless identity-command marker; it does not execute a command.'},
 F03:{path:'/lab/auth/login',label:'JSON username value',name:'username',value:'student',help:'Submit an operator-shaped username to the mock JSON login handler.'},
 F04:{path:'/lab/feedback',label:'Feedback content',name:'feedback',value:'Helpful feedback',help:'The feedback is stored as text and shown in an escaped preview; no script executes.'},
 F05:{path:'/lab/preview',label:'URL fragment value',name:'fragment',value:'Welcome to the catalogue',help:'The mock preview identifies a DOM source-to-sink pattern without executing JavaScript.'},
 F06:{path:'/lab/profile/preferences',label:'Email notification preference',name:'email_notifications',value:'on',help:'This state-changing request intentionally has no CSRF token field. The mock profile service accepts it.'},
 F07:{path:'/lab/checkout',label:'Submitted unit price',name:'price',value:'49.99',help:'Compare the submitted price with the server reference price of 49.99.'},
 F08:{path:'/lab/workflow/finalize',label:'Requested workflow action',name:'action',value:'review',help:'Attempt the final action while the approval stage remains incomplete.'},
 F09:{path:'/lab/staff/decision',label:'Client-supplied role',name:'role',value:'student',help:'The mock endpoint trusts the supplied role field instead of a server-side privilege check.'},
 F10:{path:'/lab/upload/validate',label:'Filename',name:'filename',value:'report.jpg',extraName:'content_type',extraLabel:'Declared content type',extraValue:'image/jpeg',help:'Compare the filename extension with the declared MIME type; no file is stored.'},
 F11:{path:'/lab/documents/preview',label:'Document path',name:'path',value:'/documents/public/guide.txt',help:'The virtual document service maps traversal input to a synthetic restricted notice; no host files are read.'},
 F12:{path:'/lab/url-preview',label:'Preview destination',name:'url',value:'https://example.com',help:'The destination is mapped to a mock internal response; no network request is made.'},
 F13:{path:'/lab/api/profile',label:'API token',name:'token',value:'invalid-token',help:'The mock API accepts the lab-only predictable development token.'},
 F14:{path:'/lab/api/records',label:'Requested record ID',name:'record_id',value:'user-101',help:'Request the synthetic second-user record under the standard student session.'},
 F15:{path:'/lab/api/profile/verbose',label:'Include internal fields',name:'include_internal',value:'false',help:'Inspect the mock API response for unnecessary internal properties.'}
};
function labCheck(id,b){const v=String(b[labs[id].name]??'').toLowerCase();switch(id){
 case'F01':return /union/.test(v)&&/select/.test(v);
 case'F02':return /(;|&&|\|)\s*(id|whoami|uname)/.test(v);
 case'F03':return /\$ne|\$gt/.test(v);
 case'F04':return /<script|onerror=/i.test(v);
 case'F05':return /<script|<img|onerror=|javascript:/i.test(v);
 case'F06':return ['off','weekly','disabled'].includes(v) && !Object.keys(b).some(k=>/csrf|token/i.test(k));
 case'F07':return Number(v)>=0 && Number(v)!==49.99;
 case'F08':return v==='finalize';
 case'F09':return v==='admin';
 case'F10':return /\.(txt|pdf|docx?)$/i.test(String(b.filename||'')) && /^image\//i.test(String(b.content_type||''));
 case'F11':return /\.\.\//.test(v)||/%2e%2e/i.test(v);
 case'F12':return /internal\.test|127\.0\.0\.1|localhost/i.test(v);
 case'F13':return v==='dev-token';
 case'F14':return v==='user-202';
 case'F15':return v==='true';
 default:return false;}}
function labResultPayload(c,ok,b){
 const spec=labs[c.id];
 const safe=Object.fromEntries(Object.entries(b).map(([k,v])=>[k,String(v).slice(0,200)]));
 const payload={
  challenge:c.id,
  title:c.title,
  verified:Boolean(ok),
  request:{method:'POST',path:spec.path,parameters:safe},
  simulated_result:labResponse(c.id,ok),
  message:ok?'Challenge condition verified.':'Challenge condition not demonstrated.'
 };
 if(ok) payload.flag=flags[c.id];
 return payload;
}
function labResponse(id,ok){const responses={F01:{matched:'UNION SELECT pattern',record:'synthetic-catalogue-row'},F02:{recognized:'command-separator pattern',execution:'disabled'},F03:{operator:'$ne',authentication:'simulated-accepted'},F04:{stored:true,rendering:'escaped-text-only'},F05:{source:'location.hash',sink:'simulated DOM preview',execution:'disabled'},F06:{preference:'updated',csrf_token_required:false},F07:{submitted_price:'0.00',reference_price:'49.99',server_recalculation:false},F08:{requested_action:'finalize',approval_stage:'not-completed',workflow_enforced:false},F09:{accepted_role:'admin',server_side_authorization:false},F10:{filename:'report.txt',declared_content_type:'image/jpeg',content_verified:false},F11:{resource:'synthetic-restricted-notice',host_filesystem_access:false},F12:{destination:'internal.test',response:'mock-internal-service',network_request:false},F13:{authentication:'accepted',token_type:'predictable-demo-token'},F14:{record_owner:'user-202',ownership_check:false},F15:{exposed_fields:['display_name','email','internal_notes','account_status']}};return ok?responses[id]:{condition:'not demonstrated',hint:'Review the challenge-specific request fields.'};}
function page(title,body){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="GCIT CTF 2 advanced web application security training"><title>${esc(title)} | GCIT CTF 2</title><link rel="stylesheet" href="/style.css"></head><body><header><a class="brand" href="/">GCIT <span>Web Security CTF 2</span></a><nav><a href="/">Dashboard</a><a href="/?page=brief">Assessment brief</a><a href="/?page=rules">Rules</a></nav></header><main>${body}</main><footer>GCIT Web Security CTF 2 | Controlled educational simulation</footer></body></html>`;}
function challengeCard(c,done){return `<a class="challenge ${done?'done':''}" href="/?challenge=${c.id}"><span class="tag">${c.id}</span><h3>${esc(c.title)}</h3><p>${esc(c.objective)}</p><small>${done?'Completed':'Open challenge'} | ${esc(c.domain)}</small></a>`;}
function hintFor(c){return `<div class="hint"><b>Suggested tools</b><p>Browser Developer Tools, Burp Suite Community Edition or OWASP ZAP. Intercept and inspect the request, change only the challenge input, then compare the response.</p><b>Evidence to retain</b><p>${esc(c.evidence)} Capture the relevant request and response, then explain the security implication.</p></div>`;}
function challengePage(c,done,msg='') {const spec=labs[c.id];const extra=spec.extraName?`<label for="${spec.extraName}">${esc(spec.extraLabel)}</label><input id="${spec.extraName}" name="${spec.extraName}" value="${esc(spec.extraValue)}" required>`:'';return page(c.title,`<p class="eyebrow">${esc(c.domain)} / ${c.id}</p><section class="panel"><h1>${esc(c.title)}</h1><p class="lead">${esc(c.objective)}</p><h2>Student instructions</h2><p>${esc(c.steps)}</p><h2>What to submit</h2><ul><li>Exact flag retrieved after completing the task.</li><li>Screenshot or saved HTTP request/response showing your finding.</li><li>A short explanation of the vulnerability, its impact and one suitable mitigation.</li></ul>${hintFor(c)}${msg?`<p class="notice">${esc(msg)}</p>`:''}<h2>Interactive lab</h2><p>${esc(spec.help)}</p><p class="small">Lab endpoint: <code>${esc(spec.path)}</code>. Submit the normal form once, then use Burp Suite Repeater to modify the relevant parameter and resend the request. The verifier evaluates the server-side simulated response.</p>${done?`<p class="success">Challenge completed. Your flag was returned in the successful lab response. Flags are not displayed on this page.</p>`:`<form method="post" action="${spec.path}"><label for="${spec.name}">${esc(spec.label)}</label><input id="${spec.name}" name="${spec.name}" value="${esc(spec.value)}" required>${extra}<button type="submit">Send lab request</button></form><p class="small">This is a controlled simulation using synthetic data. No operating-system commands, external network requests, host files or submitted scripts are executed.</p>`}<a class="back" href="/">Back to challenge dashboard</a></section>`);}


async function getSession(req,res){let sid=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('GCIT2SID='))?.split('=').slice(1).join('=');if(!sid||!/^[a-f0-9]{48}$/.test(sid))sid=crypto.randomBytes(24).toString('hex');res.setHeader('Set-Cookie',`GCIT2SID=${sid}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400`);const r=await db().query('INSERT INTO ctf2_sessions(session_id) VALUES($1) ON CONFLICT(session_id) DO UPDATE SET updated_at=NOW() RETURNING completed,attempts',[sid]);return {sid,completed:r.rows[0].completed||{},attempts:r.rows[0].attempts||{}};}
async function body(req){if(req.body&&typeof req.body==='object')return req.body;let s='';for await(const ch of req)s+=ch;return Object.fromEntries(new URLSearchParams(s));}
function sendJson(res,status,data){
 res.statusCode=status;
 res.setHeader('Content-Type','application/json; charset=utf-8');
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Cache-Control','no-store, max-age=0');
 res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
 res.end(JSON.stringify(data,null,2));
}
function send(res,status,html){res.statusCode=status;res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Cache-Control','no-store, max-age=0');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');res.setHeader('Content-Security-Policy',"default-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; object-src 'none'");res.end(html);}
export default async function handler(req,res){try{const u=new URL(req.url,'https://ctf2.invalid');const session=await getSession(req,res);const p=u.searchParams;
 if(req.method==='POST' && p.get('action')==='reset'){
  await db().query('UPDATE ctf2_sessions SET completed=$2::jsonb,attempts=$3::jsonb,updated_at=NOW() WHERE session_id=$1',[session.sid,JSON.stringify({}),JSON.stringify({})]);
  send(res,200,page('Progress reset',`<section class="panel"><h1>Your progress has been reset</h1><p>Your own session is now back to 0/15. Other students' progress has not been changed.</p><a class="button" href="/">Start again</a></section>`));
  return;
 }
 if(req.method==='POST' && Object.values(labs).some(x=>x.path===u.pathname)){const id=Object.keys(labs).find(k=>labs[k].path===u.pathname);const c=byId[id];const b=await body(req);const ok=labCheck(id,b);const completed={...session.completed};const attempts={...session.attempts,[id]:(Number(session.attempts[id])||0)+1};if(ok)completed[id]=true;await db().query('UPDATE ctf2_sessions SET completed=$2::jsonb,attempts=$3::jsonb,updated_at=NOW() WHERE session_id=$1',[session.sid,JSON.stringify(completed),JSON.stringify(attempts)]);sendJson(res,200,labResultPayload(c,ok,b));return;}

 if(p.has('challenge')){const c=byId[p.get('challenge')];if(!c){send(res,404,page('Not found','<section class="panel"><h1>Challenge not found</h1></section>'));return;}send(res,200,challengePage(c,Boolean(session.completed[c.id])));return;}
 if(p.get('page')==='brief'){send(res,200,page('Assessment brief',`<section class="hero"><p class="eyebrow">CYO201 | SECOND CTF</p><h1>Advanced Web Application Attacks</h1><p>Fifteen practical challenges across five domains. Investigate the simulated application, verify the behaviour and document your findings.</p></section><section class="panel"><h2>Assessment requirements</h2><ul><li>Complete the challenges independently.</li><li>Submit the flags through the University VLE, not through this website.</li><li>Keep evidence of relevant requests, responses and observations.</li><li>Explain the vulnerability, potential impact and recommended mitigation.</li></ul><p><b>Suggested assessment basis:</b> 20 marks per CTF, subject to the module tutor's assessment instructions.</p><a class="button" href="/">Return to dashboard</a></section>`));return;}
 if(p.get('page')==='rules'){send(res,200,page('Rules of engagement',`<section class="panel"><h1>Rules of engagement</h1><ul><li>Only test this CTF application and its explicitly provided simulated endpoints.</li><li>Do not target Vercel, Neon, university systems or any external host.</li><li>Do not perform denial-of-service, destructive testing or credential attacks against real accounts.</li><li>All command execution, SSRF, file access and XSS behaviours are simulated. No submitted input is executed against the host.</li><li>Use dummy data only. Do not submit personal or confidential information.</li><li>Do not share flags or solutions before the assessment closes.</li></ul><a class="button" href="/">Return to dashboard</a></section>`));return;}
 const done=Object.keys(session.completed).filter(k=>session.completed[k]).length;let cards=groups.map(g=>`<section class="domain"><div class="domain-head"><div><p class="eyebrow">${esc(g.range)}</p><h2>${esc(g.name)}</h2><p>${esc(g.desc)}</p></div><span class="count">${g.items.filter(x=>session.completed[x[0]]).length}/3</span></div><div class="grid">${g.items.map(x=>{const c=byId[x[0]];return challengeCard(c,Boolean(session.completed[c.id]));}).join('')}</div></section>`).join('');send(res,200,page('Dashboard',`<section class="hero"><p class="eyebrow">GYALPOZHING COLLEGE OF INFORMATION TECHNOLOGY</p><h1>Advanced Web Application Attacks</h1><p>GCIT Web Security CTF 2 builds on reconnaissance, authentication, session management and access control. This assessment focuses on injection, client-side attacks, application logic, file handling and API security.</p><div class="metrics"><div><strong>15</strong><span>Challenges</span></div><div><strong>05</strong><span>Domains</span></div><div><strong>${done}/15</strong><span>Completed</span></div></div><a class="button" href="/?page=brief">Read assessment brief</a></section><section class="notice"><b>Important:</b> This is a controlled training simulation. Do not test any other system. Submit your flags and evidence through the University VLE.</section>${cards}<section class="panel reset-panel"><h2>Start again</h2><p>Reset your own progress and attempt counters to 0/15. This does not affect other students.</p><form method="post" action="/?action=reset"><button type="submit" class="button secondary">Reset my progress</button></form></section>`));
 }catch(e){console.error(e);send(res,500,page('Service unavailable','<section class="panel"><h1>CTF service unavailable</h1><p>Check the deployment configuration and database connection.</p></section>'));}}
