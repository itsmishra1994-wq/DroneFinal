
const API="https://script.google.com/macros/s/AKfycbwy39Wau5vyK-cpM15qvAc0_7HeDzHsclGmKKHFx9WMjlxWwV2BvUFgSdK5gQpQvbTk/exec";

async function submitTarget() {
  const name=document.getElementById('name').value;
  const desc=document.getElementById('desc').value;
  const lat=document.getElementById('lat').value;
  const lng=document.getElementById('lng').value;
  const pr=document.getElementById('priority').value;
  const file=document.getElementById('img').files[0];
  let img="";
  if(file){
    const b=await file.arrayBuffer();
    img=btoa(String.fromCharCode(...new Uint8Array(b)));
  }
  await fetch(API,{
    method:"POST",
    body:JSON.stringify({action:"add",name,description:desc,lat,lng,priority:pr,imageBase64:img})
  });
  load();
}

async function load(){
  const r=await fetch(API,{method:"POST",body:JSON.stringify({action:"list"})})
  const data=await r.json();
  const tbl=document.getElementById('tbl');
  tbl.innerHTML="<tr><th>Name</th><th>Lat</th><th>Lng</th><th>Priority</th></tr>";
  data.forEach(d=>{
    tbl.innerHTML+=`<tr><td>${d.Name}</td><td>${d.Latitude}</td><td>${d.Longitude}</td><td>${d.Priority}</td></tr>`;
  })
}

load();
