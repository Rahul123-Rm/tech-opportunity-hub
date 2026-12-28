import fs from "node:fs/promises";
import worker from "../worker/index.js";
const source = await fs.readFile(new URL("../worker/index.js",import.meta.url),"utf8");
const response = await worker.fetch(new Request("https://pages-build.test/"));
let page = await response.text();
let browserFetch = source.slice(source.indexOf("const HEADERS="),source.indexOf("export default {async fetch"));
if(!browserFetch.includes("async function openings(req)")) throw new Error("Unable to extract live source adapters");
browserFetch = browserFetch.replace(',"user-agent":"TechOpportunityHub/1.0 (public job discovery)"','');
browserFetch = browserFetch.replace('const names={career:"Company career pages",himalayas:"Himalayas",freelancer:"Freelancer"}','const names={career:"Company career pages",freelancer:"Freelancer"}');
browserFetch = browserFetch.replace('const keys=', 'const keys='); 
page=page.replace('Private workspace','Job posting workspace')
.replace('<label><input type="checkbox" data-source="himalayas" checked> Himalayas</label>','')
.replace(' · <a href="https://himalayas.app/jobs" target="_blank" rel="noopener">Himalayas</a>','')
.replace("let r=await fetch('/api/openings?'+params);if(!r.ok)throw new Error('Fetch returned HTTP '+r.status);let data=await r.json();","let data=await openings(new Request(new URL('?'+params,location.href)));")
.replace("<script>\n'use strict';","<script>\n'use strict';\n"+browserFetch+"\n");
if(page.includes("fetch('/api/openings?"))throw new Error("Page still requires server endpoint");
await fs.mkdir(new URL("../docs/",import.meta.url),{recursive:true});
await fs.writeFile(new URL("../docs/index.html",import.meta.url),page);
await fs.writeFile(new URL("../docs/.nojekyll",import.meta.url),"");
await fs.writeFile(new URL("../index.html",import.meta.url),page);
await fs.writeFile(new URL("../.nojekyll",import.meta.url),"");
console.log("Built GitHub Pages HTML for both root and /docs, using direct browser-compatible job APIs.");
