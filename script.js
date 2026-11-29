const resources=[['C++ Notes','Programming'],['Digital Logic Guide','Electronics'],['HTML Reference','Web']];
app.innerHTML=`<section><input id="s" placeholder="Search title"><select id="filter"><option>All</option><option>Programming</option><option>Electronics</option><option>Web</option></select><ul id="results"></ul></section>`;
function render(){results.innerHTML=resources.filter(r=>(filter.value==='All'||r[1]===filter.value)&&r[0].toLowerCase().includes(s.value.toLowerCase())).map(r=>`<li>${r[0]} — ${r[1]} (add authorized resource URL)</li>`).join('')}
s.oninput=filter.onchange=render;render();
