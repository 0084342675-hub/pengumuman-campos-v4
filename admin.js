let results=JSON.parse(localStorage.getItem("mpk_osis_results")||"[]");
const $=s=>document.querySelector(s);
const normalize=n=>n.normalize("NFKC").trim().replace(/\s+/g," ").toUpperCase();
async function hash(s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
function save(){localStorage.setItem("mpk_osis_results",JSON.stringify(results));render()}
function render(){
 $("#count").textContent=`${results.length} peserta`;
 $("#rows").innerHTML=results.map((x,i)=>`<tr><td>${escapeHtml(x.displayName)}</td><td>${escapeHtml(x.division||"")}</td><td class="pill ${x.status}">${x.status==="blue"?"LOLOS":x.status==="yellow"?"LOLOS BERSYARAT":"TIDAK LOLOS"}</td><td>${escapeHtml(x.title||"")}</td><td><button onclick="removeItem(${i})">Hapus</button></td></tr>`).join("");
}
function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
window.removeItem=i=>{if(confirm("Hapus peserta ini?")){results.splice(i,1);save()}}
$("#add").onclick=async()=>{
 const name=$("#name").value.trim(),birth=$("#birth").value,division=$("#division").value,status=$("#status").value,title=$("#title").value.trim(),description=$("#description").value.trim();
 if(!name||!birth){$("#notice").textContent="Nama dan tanggal lahir wajib diisi.";return}
 const id=await hash(`${normalize(name)}|${birth}`);
 if(results.some(x=>x.id===id)){$("#notice").textContent="Peserta dengan data yang sama sudah ada.";return}
 results.push({id,displayName:name,division,status,title,description});save();
 $("#name").value="";$("#birth").value="";$("#division").value="OSIS";$("#status").value="blue";$("#title").value="";$("#description").value="";
 $("#notice").textContent="Peserta berhasil ditambahkan.";
}
$("#download").onclick=()=>{
 const payload={version:2,event:"Open Recruitment MPK-OSIS SMA Negeri 10 Depok 2026",results};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="data.json";a.click();URL.revokeObjectURL(a.href);
}
$("#clear").onclick=()=>{if(confirm("Kosongkan seluruh data yang tersimpan di browser admin?")){results=[];save()}}
render();
