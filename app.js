const DATA_URL="data.json";
const day=document.querySelector("#day"),month=document.querySelector("#month"),year=document.querySelector("#year");
const months=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
for(let i=1;i<=31;i++)day.insertAdjacentHTML("beforeend",`<option value="${String(i).padStart(2,"0")}">${i}</option>`);
months.forEach((m,i)=>month.insertAdjacentHTML("beforeend",`<option value="${String(i+1).padStart(2,"0")}">${m}</option>`));
for(let y=2000;y<=2026;y++)year.insertAdjacentHTML("beforeend",`<option value="${y}">${y}</option>`);

const normalize=n=>n.normalize("NFKC").trim().replace(/\s+/g," ").toUpperCase();
async function hash(s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}

document.querySelector("#checkForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const msg=document.querySelector("#message");msg.className="form-message hidden";
 const name=document.querySelector("#fullName").value.trim(), birth=`${year.value}-${month.value}-${day.value}`;
 if(!name||!day.value||!month.value||!year.value){msg.textContent="Lengkapi semua data terlebih dahulu.";msg.className="form-message";return}
 const btn=document.querySelector("#checkButton");btn.disabled=true;btn.textContent="Memeriksa...";
 try{
  const r=await fetch(`${DATA_URL}?v=${Date.now()}`,{cache:"no-store"});if(!r.ok)throw Error();
  const data=await r.json(),id=await hash(`${normalize(name)}|${birth}`),person=data.results.find(x=>x.id===id);
  if(!person){msg.textContent="Data peserta tidak ditemukan. Periksa kembali nama dan tanggal lahir.";msg.className="form-message";return}
  const section=document.querySelector("#result"),box=document.querySelector("#resultBox"),icon=document.querySelector("#resultIcon");
  box.className=`result-box ${person.status}`;icon.className=`result-icon ${person.status}`;
  document.querySelector("#resultTitle").textContent=person.title||"Hasil Seleksi";
  document.querySelector("#resultStatus").textContent=person.status==="blue"?"LOLOS":person.status==="yellow"?"LOLOS BERSYARAT":"TIDAK LOLOS";
  document.querySelector("#resultName").textContent=person.displayName;
  document.querySelector("#resultDivision").textContent=person.division?`Pilihan: ${person.division}`:"";
  document.querySelector("#resultDescription").textContent=person.description||"Silakan mengikuti informasi selanjutnya dari panitia.";
  icon.textContent=person.status==="blue"?"✓":person.status==="yellow"?"!":"×";
  section.classList.remove("hidden");section.scrollIntoView({behavior:"smooth",block:"center"});
 }catch(err){msg.textContent="Database belum dapat diakses. Pastikan data.json tersedia di repository.";msg.className="form-message"}
 finally{btn.disabled=false;btn.textContent="Lihat Hasil"}
});
document.querySelector("#resetButton").addEventListener("click",()=>{document.querySelector("#checkForm").reset();document.querySelector("#result").classList.add("hidden");window.scrollTo({top:document.querySelector("#cek").offsetTop-70,behavior:"smooth"})});
