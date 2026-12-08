const TECHNOLOGIES = [
  {name:"HTML", category:"FRONTEND", description:"Markup Language", icon:"fa-brands fa-html5", tint:"orange"},
  {name:"CSS", category:"FRONTEND", description:"Styling Language", icon:"fa-brands fa-css3-alt", tint:"blue"},
  {name:"JavaScript", category:"FRONTEND", description:"Programming Language", icon:"fa-brands fa-js", tint:"yellow"},
  {name:"React", category:"FRONTEND", description:"JavaScript Library", icon:"fa-brands fa-react", tint:"cyan"},
  {name:"Vue.js", category:"FRONTEND", description:"Progressive Framework", icon:"fa-brands fa-vuejs", tint:"green"},
  {name:"Angular", category:"FRONTEND", description:"Web Framework", icon:"fa-brands fa-angular", tint:"red"},
  {name:"Node.js", category:"BACKEND", description:"JavaScript Runtime", icon:"fa-brands fa-node-js", tint:"green"},
  {name:"Python", category:"BACKEND", description:"Programming Language", icon:"fa-brands fa-python", tint:"blue"},
  {name:"PHP", category:"BACKEND", description:"Server-side Language", icon:"fa-brands fa-php", tint:"purple"},
  {name:"Java", category:"BACKEND", description:"Programming Language", icon:"fa-brands fa-java", tint:"orange"}
];

const basicState = new Set(["HTML","CSS","JavaScript","React"]);
const premiumState = new Set(["HTML","JavaScript","Node.js"]);
let appliedPremium = new Set(premiumState);

const $ = (selector, root=document) => root.querySelector(selector);

function chipMarkup(name, set, render) {
  const chip=document.createElement("span");
  chip.className="chip";
  chip.append(document.createTextNode(name));
  const remove=document.createElement("button");
  remove.type="button"; remove.setAttribute("aria-label",`Remove ${name}`); remove.textContent="×";
  remove.addEventListener("click",event=>{event.stopPropagation();set.delete(name);render();});
  chip.append(remove);
  return chip;
}

function renderBasic() {
  const area=$("#basic-chips"); area.replaceChildren();
  basicState.forEach(name=>area.append(chipMarkup(name,basicState,renderBasic)));
  const list=$(".basic-options"); list.replaceChildren();
  const query=$(".basic-search").value.trim().toLowerCase();
  TECHNOLOGIES.filter(t=>t.name.toLowerCase().includes(query)).forEach(t=>{
    const label=document.createElement("label"); label.className="basic-option"+(basicState.has(t.name)?" selected":"");
    const input=document.createElement("input"); input.type="checkbox"; input.checked=basicState.has(t.name);
    input.addEventListener("change",()=>{input.checked?basicState.add(t.name):basicState.delete(t.name);renderBasic();});
    label.append(input,document.createTextNode(t.name)); list.append(label);
  });
}

function renderPremium() {
  const area=$("#premium-chips"); area.replaceChildren();
  premiumState.forEach(name=>area.append(chipMarkup(name,premiumState,renderPremium)));
  const list=$(".premium-options"); list.replaceChildren();
  const query=$(".premium-search").value.trim().toLowerCase();
  const filtered=TECHNOLOGIES.filter(t=>(t.name+" "+t.description+" "+t.category).toLowerCase().includes(query));
  ["FRONTEND","BACKEND"].forEach(category=>{
    const items=filtered.filter(t=>t.category===category);
    if(!items.length)return;
    const heading=document.createElement("div");heading.className="category-title";heading.textContent=category;list.append(heading);
    items.forEach(t=>{
      const row=document.createElement("div");row.className="tech-option"+(premiumState.has(t.name)?" selected":"");row.tabIndex=0;row.setAttribute("role","checkbox");row.setAttribute("aria-checked",String(premiumState.has(t.name)));
      const icon=document.createElement("span");icon.className="tech-icon";icon.innerHTML=`<i class="${t.icon}"></i>`;
      const copy=document.createElement("span");copy.className="tech-copy";
      const name=document.createElement("strong");name.textContent=t.name;
      const desc=document.createElement("small");desc.textContent=t.description;copy.append(name,desc);
      const check=document.createElement("span");check.className="check-mark";check.innerHTML='<i class="fa-solid fa-check"></i>';
      row.append(icon,copy,check);
      const toggle=()=>{premiumState.has(t.name)?premiumState.delete(t.name):premiumState.add(t.name);renderPremium();};
      row.addEventListener("click",toggle);
      row.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle();}});
      list.append(row);
    });
  });
}

function toggleMenu(shell, menu) {
  const opening=menu.hidden;
  menu.hidden=!opening;
  shell.classList.toggle("open",opening);
}
const basicShell=$("#basic-select"),basicMenu=$(".basic-menu");
const premiumShell=$("#premium-select"),premiumMenu=$(".premium-menu");
$(".basic-select .chevron").addEventListener("click",()=>toggleMenu(basicShell,basicMenu));
$(".premium-select .chevron").addEventListener("click",()=>toggleMenu(premiumShell,premiumMenu));
$(".basic-search").addEventListener("input",renderBasic);
$(".premium-search").addEventListener("input",renderPremium);
$(".clear-btn").addEventListener("click",()=>{premiumState.clear();renderPremium();});
$(".apply-btn").addEventListener("click",()=>{
  appliedPremium=new Set(premiumState);
  premiumMenu.hidden=true;premiumShell.classList.remove("open");
});
document.addEventListener("click",event=>{
  if(!basicShell.contains(event.target)){basicMenu.hidden=true;basicShell.classList.remove("open");}
  if(!premiumShell.contains(event.target)){premiumMenu.hidden=true;premiumShell.classList.remove("open");}
});

renderBasic();renderPremium();
