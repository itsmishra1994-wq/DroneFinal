
const API="https://script.google.com/macros/s/AKfycbwy39Wau5vyK-cpM15qvAc0_7HeDzHsclGmKKHFx9WMjlxWwV2BvUFgSdK5gQpQvbTk/exec";

async function setHome(){
  const lat=document.getElementById('lat').value;
  const lng=document.getElementById('lng').value;
  await load();
}

async function load(){
  const r=await fetch(API,{method:"POST",body:JSON.stringify({action:"list"})})
  const data=await r.json();
  const tbl=document.getElementById('tbl');
  tbl.innerHTML="<tr><th>Name</th><th>Lat</th><th>Lng</th><th>Status</th></tr>";
  data.forEach(d=>{
    tbl.innerHTML+=`<tr><td>${d.Name}</td><td>${d.Latitude}</td><td>${d.Longitude}</td><td>${d.Status}</td></tr>`;
  })
}

load();
