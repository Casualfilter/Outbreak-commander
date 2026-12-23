export const enemyTypes=[
['Walker',65,.05,3.3,1,0x7d8260],['Runner',45,.02,5.5,.9,0x92936a],['Armored',160,.75,2.1,1.1,0x6a6e71],['Brute',300,.35,1.8,1.6,0x665c4a],['Spitter',95,.1,2.6,1,0x79934d],['Exploder',110,.1,2.8,1.2,0xa17645],['Regen',180,.2,2.5,1.1,0x5d9276],['Mutant',260,.4,3,1.4,0x785b72],['Miniboss',650,.45,1.8,1.8,0x7b4540],['Boss',1800,.5,1.4,2.4,0x963c37]].map(([name,hp,armor,speed,scale,color])=>({name,hp,armor,speed,scale,color}));
export const missions=[{name:'Rural Outbreak',brief:'Day 1 · Hold the rural checkpoint. Investigate Project Ashfall.'},{name:'Last Train (planned)',brief:'Prototype map reused; rail environment not built.'},{name:'Emergency Ward (planned)',brief:'Prototype map reused; hospital environment not built.'}];
export const extraWeapons=[];
