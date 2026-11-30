import {feature,mesh} from 'topojson-client';
import * as d3 from 'd3-geo';
import fs from 'fs';
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const land=feature(w,w.objects.land), borders=mesh(w,w.objects.countries,(a,b)=>a!==b);
const countries=feature(w,w.objects.countries);
const china=countries.features.find(f=>f.properties.name==='China');
// world view
const pw=d3.geoNaturalEarth1().fitExtent([[60,90],[1860,1010]],{type:'Sphere'});
const gw=d3.geoPath(pw);
const grat=d3.geoGraticule().step([15,15])();
// china region view
const pc=d3.geoMercator().center([110,33]).scale(1500).translate([960,560]);
const gc=d3.geoPath(pc);
const city=[['北京',116.4,39.9],['上海',121.47,31.23],['广州',113.26,23.13],['成都',104.07,30.67],['武汉',114.3,30.6],['西安',108.94,34.34],['哈尔滨',126.6,45.75],['乌鲁木齐',87.6,43.8],['昆明',102.7,25.0],['杭州',120.15,30.28],['沈阳',123.4,41.8],['拉萨',91.1,29.65],['重庆',106.55,29.56],['南京',118.8,32.06],['青岛',120.38,36.07],['长沙',112.97,28.2],['福州',119.3,26.08],['兰州',103.8,36.06],['郑州',113.65,34.76],['海口',110.3,20.02]];
const out={
 world:{land:gw(land),borders:gw(borders),grat:gw(grat),sphere:gw({type:'Sphere'}),china:gw(china),
   cities:city.map(c=>[c[0],...pw([c[1],c[2]])]),
   hubs:[['US',...pw([-95,38])],['EU',...pw([10,50])],['AU',...pw([134,-25])],['JP',...pw([139,36])],['SEA',...pw([103,1.3])],['BR',...pw([-47,-15])],['CA',...pw([-100,56])],['ME',...pw([55,25])]]},
 cn:{land:gc(land),borders:gc(borders),china:gc(china),grat:gc(d3.geoGraticule().step([5,5])()),
   cities:city.map(c=>[c[0],...pc([c[1],c[2]])])}
};
fs.writeFileSync('../op2/geo.js','window.GEO='+JSON.stringify(out));
console.log(Object.keys(out.world), (fs.statSync('../op2/geo.js').size/1024|0)+'KB');
