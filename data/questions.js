export const topics = [
{slug:"surveying",name:"Surveying",blurb:"Chain and tape, bearings, levelling, theodolite, curves",questions:[
{q:"A 30 m tape is found to be 0.02 m too long. A line measures 300 m with it. The true length of the line is:",options:["299.8 m","300.0 m","300.2 m","300.4 m"],ans:2,sol:"Tape too long means the recorded length is smaller than the true length.\nTrue length = measured x (actual tape length / nominal length)\n= 300 x (30.02 / 30) = 300.2 m."},
{q:"The fore bearing of a line AB is 120°30'. Its back bearing is:",options:["60°30'","120°30'","239°30'","300°30'"],ans:3,sol:"Back bearing = fore bearing ± 180°.\nFB < 180°, so add 180°: 120°30' + 180° = 300°30'."}]},
{slug:"highway-traffic",name:"Highway and Traffic Engineering",blurb:"Sight distance, curves, superelevation, pavement, traffic flow",questions:[
{q:"A vehicle travels at 72 km/h. Reaction time is 2.5 s and f = 0.35. The stopping sight distance is nearly:",options:["98 m","108 m","118 m","128 m"],ans:1,sol:"v = 72 km/h = 20 m/s.\nLag distance = vt = 20 x 2.5 = 50 m.\nBraking distance = v² / (2gf) = 400 / (2 x 9.81 x 0.35) = 58.2 m.\nSSD = 50 + 58.2 = 108.2 m."},
{q:"Neglecting side friction, the equilibrium superelevation for v = 54 km/h on a curve of radius 225 m is:",options:["0.051","0.204","0.0102","0.102"],ans:3,sol:"v = 54 km/h = 15 m/s.\ne = v² / (gR) = 225 / (9.81 x 225) = 0.102."}]},
{slug:"construction-management",name:"Construction Equipment, Planning and Management",blurb:"CPM and PERT, float, excavators, dozers, productivity",questions:[
{q:"An activity has ES = 4 days, duration = 6 days and LF = 14 days. Its total float is:",options:["2 days","4 days","6 days","10 days"],ans:1,sol:"Total float = LF - ES - D = 14 - 4 - 6 = 4 days."},
{q:"A 1 m³ bucket excavator has a cycle time of 30 s and job efficiency of 0.75. Its output per hour is:",options:["60 m³","72 m³","90 m³","120 m³"],ans:2,sol:"Cycles per hour = 3600 / 30 = 120.\nOutput = 1 x 120 x 0.75 = 90 m³/h."}]},
{slug:"geotechnical",name:"Geotechnical and Foundation Engineering",blurb:"Soil properties, effective stress, bearing capacity, settlement",questions:[
{q:"A saturated soil has e = 0.8 and G = 2.7. Its saturated unit weight is nearly:",options:["17.2 kN/m³","18.0 kN/m³","19.1 kN/m³","20.5 kN/m³"],ans:2,sol:"γsat = (G + e) γw / (1 + e)\n= (2.7 + 0.8) x 9.81 / 1.8 = 19.1 kN/m³."},
{q:"The water table is at ground level and γsat = 19 kN/m³. The effective vertical stress at 5 m depth is nearly:",options:["95 kPa","46 kPa","69 kPa","23 kPa"],ans:1,sol:"σ' = (γsat - γw) z = (19 - 9.81) x 5 = 45.95, about 46 kPa."}]},
{slug:"building-materials",name:"Building Materials and Construction",blurb:"Cement, aggregates, concrete, bricks, masonry, finishes",questions:[
{q:"As per IS code, the initial setting time of ordinary Portland cement should be at least:",options:["10 minutes","30 minutes","60 minutes","600 minutes"],ans:1,sol:"IS 269 specifies an initial setting time of not less than 30 minutes and a final setting time of not more than 600 minutes."},
{q:"Bulking of fine sand is maximum at a moisture content of about:",options:["0%","15%","4 to 5%","Fully saturated"],ans:2,sol:"Bulking rises with moisture and peaks at roughly 4 to 5%. It falls to zero when the sand is dry or fully saturated."}]},
{slug:"railway",name:"Railway Engineering",blurb:"Gauges, track components, cant, curves, points and crossings",questions:[
{q:"The standard gauge used in railways is:",options:["1000 mm","1067 mm","1676 mm","1435 mm"],ans:3,sol:"Standard gauge = 1435 mm. Indian broad gauge = 1676 mm and metre gauge = 1000 mm."},
{q:"Equilibrium cant for G = 1750 mm, V = 80 km/h and R = 400 m is nearly:",options:["110 mm","330 mm","220 mm","440 mm"],ans:2,sol:"e = G V² / (127 R) = 1750 x 80² / (127 x 400)\n= 11,200,000 / 50,800 = 220 mm."}]}
];

import { more } from "./more";
topics.forEach(t => t.questions.push(...(more[t.slug] || [])));
