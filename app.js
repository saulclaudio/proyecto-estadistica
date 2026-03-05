let charts=[];

function obtenerDatos(){
return document.getElementById("dataInput").value
.split(/[\s,]+/)
.map(Number)
.filter(n=>!isNaN(n));
}

function calcularTodo(){
let datos=obtenerDatos();
let warning=document.getElementById("warning");

if(datos.length<20){
warning.textContent="⚠️ Debes ingresar mínimo 20 datos.";
return;
}
warning.textContent="";

datos.sort((a,b)=>a-b);
let n=datos.length;
let media=datos.reduce((a,b)=>a+b,0)/n;
let mediana=n%2==0?(datos[n/2-1]+datos[n/2])/2:datos[Math.floor(n/2)];
let min=datos[0];
let max=datos[n-1];
let rango=max-min;

let freq={};
datos.forEach(x=>freq[x]=(freq[x]||0)+1);

let moda=Object.keys(freq).reduce((a,b)=>freq[a]>freq[b]?a:b);

document.getElementById("media").textContent=media.toFixed(2);
document.getElementById("mediana").textContent=mediana;
document.getElementById("moda").textContent=moda;
document.getElementById("min").textContent=min;
document.getElementById("max").textContent=max;
document.getElementById("rango").textContent=rango;

crearTabla(freq,n);
crearGraficas(freq,n);
}

function crearTabla(freq,n){
let html="<table border='1' style='width:100%;color:white'>";
html+="<tr><th>Valor</th><th>fi</th><th>fr</th><th>Fi</th></tr>";

let acumulada=0;
Object.keys(freq).forEach(val=>{
acumulada+=freq[val];
html+=`<tr>
<td>${val}</td>
<td>${freq[val]}</td>
<td>${(freq[val]/n).toFixed(2)}</td>
<td>${acumulada}</td>
</tr>`;
});

html+="</table>";
document.getElementById("tablaFrecuencia").innerHTML=html;
}

function crearGraficas(freq,n){
charts.forEach(c=>c.destroy());
charts=[];

let labels=Object.keys(freq);
let values=Object.values(freq);

charts.push(new Chart(document.getElementById("histograma"),{
type:"bar",
data:{labels,datasets:[{label:"fi",data:values}]}
}));

charts.push(new Chart(document.getElementById("poligono"),{
type:"line",
data:{labels,datasets:[{label:"Polígono",data:values}]}
}));

let acumulada=[];
values.reduce((a,b,i)=>acumulada[i]=a+b,0);

charts.push(new Chart(document.getElementById("ojiva"),{
type:"line",
data:{labels,datasets:[{label:"Ojiva",data:acumulada}]}
}));

let sorted=[...values].sort((a,b)=>b-a);
charts.push(new Chart(document.getElementById("pareto"),{
type:"bar",
data:{labels,datasets:[{label:"Pareto",data:sorted}]}
}));
}

function datosRandom(){
let arr=[];
for(let i=0;i<25;i++)
arr.push(Math.floor(Math.random()*100)+1);
document.getElementById("dataInput").value=arr.join(", ");
}

function limpiar(){
location.reload();
}

function factorial(n){
return n<=1?1:n*factorial(n-1);
}

function calcularCombinatoria(){
let n=parseInt(document.getElementById("nVal").value);
let r=parseInt(document.getElementById("rVal").value);

let perm=factorial(n)/factorial(n-r);
let comb=perm/factorial(r);

document.getElementById("combOut").textContent=
`n! = ${factorial(n)}
P(n,r) = ${perm}
C(n,r) = ${comb}`;
}