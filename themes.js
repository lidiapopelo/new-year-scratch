// Иллюстрации рисуются в поле 340x165. Все SVG собраны вручную, внешних файлов нет.
const dot = (x, y, r, c, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extra}/>`;
const box = (x, y, w, h, c, r = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${extra}/>`;
const shape = (d, c, extra = "") => `<path d="${d}" fill="${c}" ${extra}/>`;
const line = (d, c, w = 3, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const sky = c => box(0, 0, 340, 165, c);
const ground = c => shape("M0 138Q85 118 170 134T340 128V165H0z", c);
const snow = (c = "#fff", n = 26) => Array.from({ length: n }, (_, i) => dot((i * 67 + 13) % 340, (i * 41 + 9) % 132, 1 + i % 3 * .7, c, 'opacity=".8"')).join("");
const tree = (x, y, s, c, trunk = "#6b4329") =>
  `<g transform="translate(${x} ${y}) scale(${s})">${box(-4, -10, 8, 12, trunk)}${shape("M0-100 20-66H-20zM0-80 28-38H-28zM0-56 36-8H-36z", c)}</g>`;
const star = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10 3-3 10-3 4 2 6 9 0 5-6 9-4 2-10-3-3-3z" fill="${c}"/>`;
const flake = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 60, 120].map(a =>
  `<g transform="rotate(${a})">${line("M0-20V20M-5-17 0-11 5-17M-5 17 0 11 5 17", c, 2.5)}</g>`).join("")}</g>`;
const gift = (x, y, w, h, c, ribbon) => box(x, y, w, h, c, 3) + box(x + w / 2 - 4, y, 8, h, ribbon) +
  line(`M${x + w / 2} ${y}q-20-20-20-5 0 7 20 5 20 2 20-5 0-15-20 5`, ribbon, 4);
const bauble = (x, y, r, c, thread = "#d9b45b") => line(`M${x} 0V${y - r}`, thread, 1.5) + box(x - 4, y - r - 5, 8, 7, thread, 1) +
  dot(x, y, r, c) + dot(x - r * .35, y - r * .35, r * .2, "#fff", 'opacity=".6"');
const burst = (x, y, r, c) => Array.from({ length: 12 }, (_, i) => {
  const a = i * Math.PI / 6, p = k => `${(x + Math.cos(a) * r * k).toFixed(1)} ${(y + Math.sin(a) * r * k).toFixed(1)}`;
  return line(`M${p(.35)}L${p(1)}`, c, 2.5);
}).join("");

function holidayCollection() {
  const gold="#ffb538", blue="#2853b3", fir="#147258", pink="#ff8795", white="#fff9e9";
  const at=(art,x=170,y=82,s=1,r=0)=>group(`translate(${x} ${y}) rotate(${r}) scale(${s})`,art);
  const ring=(r,w,c)=>dot(0,0,r,"none",`stroke="${c}" stroke-width="${w}"`);
  const radial=(n,art)=>repeat(n,i=>group(`rotate(${360*i/n})`,art));
  const bow=shape("M0 0L-29-16Q-40 0-29 16ZM0 0L29-16Q40 0 29 16Z",red)+dot(0,0,9,cherry);
  const cap=shape("M-61 18Q-20-72 37-40L72 9Q48-2 30-6L55 19Z",red)+
    box(-66,12,126,24,white,11)+dot(73,9,15,white);
  const firTree=tree(0,76,1.37,fir,night)+star(0,-59,1.7,gold)+
    [[0,-23],[-14,-5],[10,6],[-23,29],[22,36],[0,50]].map(([x,y],i)=>dot(x,y,6,[red,white,gold][i%3])).join("");
  const snowman=dot(0,31,45,white)+line("M-34 19L-67-8M34 19L67-8",night,5)+
    dot(0,-28,32,white)+box(-24,-73,48,26,night,5)+box(-35,-54,70,8,night,4)+
    dot(-10,-32,3,night)+dot(10,-32,3,night)+shape("M0-25L27-20 0-16Z","#ff791c")+
    line("M-24-5Q0 4 24-5L35 24",red,11)+dot(0,24,5,night)+dot(0,46,5,night);
  const clock=dot(0,0,74,gold)+dot(0,0,65,night)+radial(12,box(-2,-60,4,10,cream))+
    line("M-23-34L0 0V-47",white,6)+dot(0,0,7,red);
  const wreath=ring(53,28,pine)+radial(12,shape("M0-45Q-31-70 4-74Q11-51 0-45",fir)+dot(6,-49,6,red))+
    at(bow,0,54)+star(0,0,1.6,gold);
  const bell=dot(0,49,16,gold)+ring(10,5,gold)+
    shape("M-60 46Q-39 32-39-7A39 39 0 0 1 39-7Q39 32 60 46Z",gold)+
    box(-62,39,124,12,cream,5)+at(bow,0,-49)+star(0,5,1.7,cherry);
  const cookie=dot(0,-41,29,"#bf6932")+line("M-55-6H55M0-14V24M-34 57L0 13L34 57","#bf6932",35)+
    dot(-10,-46,3,cream)+dot(10,-46,3,cream)+line("M-10-35Q0-25 10-35",cream,3)+
    dot(0,-5,6,red)+dot(0,12,6,white)+line("M-44-21V9M44-21V9M-37 34L-13 52M37 34L13 52",white,5);
  const sock=shape("M-19-54H45V29Q45 70 6 70H-44A26 26 0 0 1-44 18H-19Z",red)+
    box(-26,-68,78,28,white,8)+flake(13,-9,1.05,cream)+shape("M-44 18A26 26 0 0 0-44 70Z",white);
  const present=gift(-59,-32,118,99,red,cream)+box(-65,-43,130,22,cherry,4)+
    box(-8,-43,16,110,cream)+at(bow,0,-50,1.28)+star(32,24,1.4,gold);
  const envelope=box(-74,-46,148,98,cream,7)+shape("M-74 51L0-8 74 51Z","#ffc58e")+
    shape("M-74-44H74L0 13Z",white)+dot(0,9,18,red)+star(0,9,1.1,cream)+at(firTree,0,-48,.38);
  const lamp=at(ring(17,5,night),0,-56)+shape("M-47-30H47L34 55H-34Z",gold)+
    line("M-47-30L-34 55H34L47-30Z",night,7)+shape("M-58-30L-15-57H15L58-30Z",night)+
    box(-48,52,96,14,night,5)+box(-12,21,24,29,white)+shape("M0-15Q-22 19 0 18Q19 19 0-15",red);
  const ball=dot(0,14,59,red)+box(-13,-55,26,17,gold,3)+at(ring(9,3,gold),0,-64)+
    flake(0,14,1.94,white)+dot(-32,-19,6,pink);
  const sled=gift(-48,-26,55,45,fir,gold)+gift(9,-45,49,64,blue,white)+
    line("M-51 33L-34 55M37 33L22 55M-74 56H55Q77 56 75 35",gold,7)+
    shape("M-76-15Q-42-15-37 10H76Q72 40 35 40H-49Z",red)+star(0,25,1.1,cream);
  const hat=shape("M-58 29A58 80 0 0 1 58 29Z",blue)+dot(0,-55,19,white)+
    box(-66,24,132,36,white,8)+repeat(5,i=>shape(`M${i*22-55} 6l11-12 11 12-11 12Z`,cream));
  const deer=line("M-25-21L-52-45V-70M-51-45L-71-52M25-21L52-45V-70M51-45L71-52","#76381f",8)+
    shape("M-24 4Q-77-1-71-30Q-36-27-24 4M24 4Q77-1 71-30Q36-27 24 4","#b76631")+
    dot(0,13,49,"#b76631")+dot(0,37,32,cream)+dot(-19,7,5,night)+dot(19,7,5,night)+dot(0,32,16,red);
  const skate=shape("M-52-59H5V-7Q15 4 54 8Q72 10 69 36H-52Z",white)+
    line("M-36 36V58M39 36V58M-64 59H53Q74 59 75 46",night,6)+
    line("M-18-41H7M-18-24H7M-18-7H7",red,6)+box(-56,-69,66,18,blue,4);
  const pinwheel=dot(0,0,61,white)+radial(10,shape("M0 0Q-15-33 0-61L18-58Q-5-30 0 0",red))+ring(61,3,white);
  const snowStar=radial(6,shape("M0-77L12-48 0-19-12-48Z",white)+
    line("M0-46V0M-18-37L0-20 18-37",blue,5))+dot(0,0,12,gold);
  const cabin=box(-55,-12,110,78,red)+box(28,-55,16,45,cherry)+shape("M-73-9L0-62 73-9Z",cherry)+
    line("M-73-9L0-62 73-9",white,12)+box(-14,18,28,48,night)+
    box(-45,7,22,22,gold)+box(23,7,22,22,gold)+star(0,-25,1.1,cream)+box(-74,60,148,9,white,4);
  const orange=dot(0,14,59,"#ff791b")+shape("M0-41Q-11-81-64-65Q-37-28 0-41M0-41Q20-83 62-58Q37-28 0-41",fir)+
    line("M-41-3Q-35-15-24-19",cream,7)+radial(6,dot(0,34,3,"#bd3a17"));
  const santa=dot(0,17,58,white)+dot(0,4,44,peach)+at(cap,0,-43,.9)+
    dot(-16,0,4,night)+dot(16,0,4,night)+dot(-18,34,21,white)+dot(18,34,21,white)+dot(0,16,10,red);

  // Пустые позиции заполняются орнаментами без перестановки карточек в галерее.
  const motifs=[
    [firTree,"Лесная красавица","","Ель под снегом","Ёлочный базар"],
    [snowman,"Снеговик","","Снежный сувенир","Во дворе"],
    [clock,"Куранты","","Двенадцать",""],
    [wreath,"Еловый венок","","Венок под стеклом",""],
    [bell,"Колокольчик","Бубенцы","Золотой звон",""],
    [cookie,"Имбирный человечек","","Пряничный шар",""],
    [sock,"Носок для подарков","","Секрет Санты",""],
    [present,"Алый бант","","Заветная коробка","Гора сюрпризов"],
    [envelope,"Зимняя почта","","Пожелание","Почтовый снег"],
    [lamp,"Фонарик","","Тёплый свет","Путь домой"],
    [ball,"Расписной шар","Стеклянный дуэт","Снежная игрушка",""],
    [sled,"Сани","","Сани в миниатюре","Через сугробы"],
    [hat,"Помпон","","Зимняя шапочка",""],
    [deer,"Северный олень","","",""],
    [skate,"","Коньки","",""],
    [pinwheel,"Леденец","","Карамельный шар",""],
    [snowStar,"Кристалл","","Иней","Снежный хоровод"],
    [cabin,"Домик в лесу","","Тихий вечер","Дачный праздник"],
    [orange,"Мандаринка","","Цитрусовый шар","Ящик мандаринов"],
    [santa,"Дед Мороз","","Сказка","В гостях у Мороза"]
  ];
  const palettes=[
    ["#a5ddff","#102e62"],["#c9efaf","#163c31"],["#ff9b88","#4b1727"],
    ["#232452",cream],["#ffe2a2","#592133"],["#96cffa","#17243d"],
    ["#14524b",cream],["#abeabb","#153842"],["#ffd1dc","#65213b"],
    ["#fdac98","#471d29"],["#c4eaff","#153966"],["#793048",cream],
    ["#ddf3a5","#244724"],["#cec3fa","#282450"],["#ff907c","#401b29"],
    ["#184170","#ffedba"],["#91e2e4","#15364c"],["#fff0d1","#713124"],
    ["#addef7","#432455"],["#d0f7c8","#104638"],["#ffb09d","#492437"],
    ["#382755","#ffdab7"],["#bed1ff","#172851"]
  ];
  const globe=art=>dot(170,76,71,"#88ccdf")+dot(170,76,67,"#d2eff9")+
    at(art,170,77,.71)+line("M121 48Q128 33 143 27",white,5)+
    box(116,135,108,20,night,6)+box(105,151,130,10,gold,4);
  const solo=(art,i,ink)=>{
    const sides=[
      snow(white,19)+spark(54,50,1.3,ink)+spark(274,111,1,ink),
      flake(49,60,1.26,ink)+flake(286,112,1,ink)+snow(white,12),
      fireworks(48,50,34,gold)+fireworks(291,104,38,ink),
      repeat(6,j=>star(j<3?47+j*17:293-(j-3)*17,35+j%3*44,.78,ink))
    ];
    return sides[i%4]+at(art,170,80,.94);
  };
  const patterns=[
    ["Рябина","Брусника","Остролист","Морозные ягоды","Венок из ягод","Зимний сад"],
    ["Северный узор","Тёплая вязка","Ёлочный ряд","Зимний свитер","Снежная тесьма","Жаккард"],
    ["Звезда на ёлку","Звездопад","Золотые лучи","Звёздный вихрь","Полярная звезда","Калейдоскоп"],
    ["Тихий огонёк","Пять свечей","При свечах","Зимний подсвечник","Свет праздника","Свеча в венке"],
    ["Алмазная пыль","Снегопад","Снежное кружево","Ледяной цветок","Метелица","Первый снег"]
  ];
  function ornament(index,ink){
    const family=index%5, v=Math.floor(index/5);
    const accent=ink===cream||ink==="#ffedba"?gold:cherry;
    const sprig=line("M0 0Q44-15 94-75",ink,4)+
      shape("M26-13Q-4-42 5-62Q35-53 26-13M42-25Q80-31 90-5Q58 4 42-25M62-43Q42-61 57-86Q79-69 62-43",ink)+
      [[86,-70],[110,-71],[99,-49]].map(([x,y])=>dot(x,y,13,red)+dot(x-4,y-4,3,white)).join("");
    const petal=shape("M0-76L13-29L0-8L-13-29Z",ink)+shape("M0-76L0-8L-13-29Z",accent);
    let drawing;
    if(family===0){
      const pair=sprig+group("scale(-1 1)",sprig);
      drawing=[
        at(sprig,88,147,1.55,-3),
        at(pair,170,140,1.17)+at(bow,170,137,.9),
        at(pair,170,83,.87,180)+at(pair,170,83,.87)+dot(170,83,13,red),
        at(sprig,41,100,.94,17)+at(sprig,299,65,.94,197)+snow(white,22),
        at(radial(6,at(sprig,0,-32,.42,27)))+star(170,82,1.7,accent),
        at(pair,170,154,1.03)+at(sprig,147,99,.8,-17)+snow(white,15)
      ][v];
    }else if(family===1){
      const band=repeat(10,j=>at(v%2?line("M-17 7L0-7 17 7",ink,5):
        shape("M-15 0L0-10 15 0 0 10Z",ink)+dot(0,0,3,accent),17+34*j,0));
      const symbols=[radial(8,shape("M0-34L8-17 0-3-8-17Z",ink)),flake(0,0,1.6,ink),
        tree(0,35,.68,ink,ink),star(0,0,3,ink),radial(6,line("M0 0V-31M-9-25L0-14 9-25",ink,4)),
        shape("M0 27L-31-6V-21H-10L0-10 10-21H31V-6Z",ink)];
      drawing=at(band,0,16)+at(band,0,149,1,0)+repeat(5,j=>at(symbols[v],34+j*68,82,j%2?.63:1))+
        repeat(22,j=>dot(8+j*15,38,2,ink)+dot(8+j*15,127,2,ink));
    }else if(family===2){
      const rays=[8,5,12,9,4,10][v];
      const blade=v===3?shape("M0-76Q-38-33 0 0Q8-45 0-76",ink):petal;
      drawing=at(radial(rays,blade),170,82,1,v*7)+dot(170,82,10,gold)+
        repeat(6,j=>spark(j<3?38+j*18:302-(j-3)*18,42+j%3*41,j%2?.55:1,ink));
      if(v===1) drawing=repeat(5,j=>at(radial(5,petal),38+j*66,85+32*Math.sin(j*1.6),j===2?.64:.37,j*22));
      if(v===4) drawing+=at(radial(4,petal),170,82,.62,73);
    }else if(family===3){
      const count=[1,5,3,1,3,1][v], spacing=count===5?52:68;
      const width=count===5?32:count===3?44:61;
      drawing=repeat(count,j=>{
        const offset=j-(count-1)/2, h=97-Math.abs(offset)*21-(v===4?offset*24:0);
        const color=j%2?red:ink;
        return at(box(-width/2,0,width,h,color,4)+
          shape("M0-41Q-24-9 0-5Q20-9 0-41","#ff8b20")+dot(0,-15,6,white)+
          (v%2?star(0,h*.52,1.1,gold):flake(0,h*.52,width/56,j%2?white:red)),170+offset*spacing,145-h);
      });
      drawing+=v===5?at(sprig,180,151,.78,15)+at(group("scale(-1 1)",sprig),160,151,.78,-15):
        line("M45 148H295",ink,6)+spark(48,52,1,ink)+spark(292,42,.8,ink);
    }else{
      const branch=line("M0 0V-73M-16-61L0-43 16-61M-20-45L0-26 20-45",ink,5)+
        (v%2?dot(0,-72,6,accent):shape("M0-81L7-70 0-60-7-70Z",accent));
      const crystal=radial(v%3===0?8:6,branch)+ring(18+v*3,4,ink);
      drawing=at(crystal,170,82,.94,v*9)+snow(white,18);
      if(v%2===0) drawing+=flake(44,57,1.2,ink)+flake(296,114,1.2,ink);
      if(v===1||v===5) drawing=repeat(5,j=>at(crystal,36+j*67,82+Math.cos(j*2)*40,.27+j%2*.27,j*20))+snow(white,24);
      if(v===3) drawing+=at(radial(6,petal),170,82,.58,57);
      if(v===4) drawing+=at(radial(8,dot(0,-68,5,accent)));
    }
    return [patterns[family][v],drawing];
  }
  const collection=[];
  let nextPattern=0;
  for(let round=0;round<4;round++){
    motifs.forEach(([art,...names],i)=>{
      const [bg,ink]=palettes[(i+round*7)%palettes.length];
      let name=names[round];
      let drawing;
      if(!name) [name,drawing]=ornament(nextPattern++,ink);
      else if(round===0) drawing=solo(art,i,ink);
      else if(round===1) drawing=at(art,102,84,.83,-12)+at(art,240,85,.78,12)+spark(175,29,1,ink);
      else if(round===2) drawing=i%2 ? globe(art)+flake(47,62,1.12,ink)+flake(291,102,.92,ink) : radialFrame(art,ink,i);
      else if([0,7,16,17,18].includes(i)) drawing=at(art,55,107,.58)+at(art,284,107,.58)+at(art,170,81,.98)+snow(white,16);
      else drawing=dot(243,39,32,gold)+tree(48,145,1.21,pine)+tree(287,147,.91,fir)+ground(white)+at(art,168,85,.87)+snow(white,14);
      collection.push([name,bg,ink,drawing]);
    });
  }
  function radialFrame(art,ink,i){
    const border=i%4===0 ? radial(16,shape("M0-81L6-64H-6Z",ink)) : radial(12,star(0,-72,.76,ink));
    return at(border)+at(art,170,82,.76)+repeat(4,j=>spark([41,74,266,299][j],j%2?113:51,.85,ink));
  }
  return collection;
}

const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
const group=(transform,art)=>`<g transform="${transform}">${art}</g>`;
const cream="#fff1cd", jade="#91f5d6", cherry="#92233a", lime="#bcff6d";
const spark=(x,y,s,c)=>group(`translate(${x} ${y}) scale(${s})`,shape("M0-14Q1-1 11 0Q1 1 0 14Q-1 1-11 0Q-1-1 0-14",c));
const fireworks=(x,y,r,c)=>burst(x,y,r,c)+burst(x,y,r*.55,cream)+
  repeat(12,i=>group(`translate(${x} ${y}) rotate(${i*30+15})`,dot(0,-r*.87,2.4,c)));
const pixelTree=repeat(10,i=>{
  const w=[1,3,5,3,5,7,5,7,9,11][i];
  return box(170-w*6,26+i*12,w*12,12,i%2?"#3abe75":lime);
})+box(164,146,12,14,cream)+box(164,11,12,12,cream)+
  [[152,50],[176,74],[140,86],[164,110],[200,122],[128,134]].map(([x,y])=>box(x,y,12,12,"#ff6963")).join("")+
  repeat(16,i=>box((i%2?236:18)+i*23%84,12+i*41%134,6,6,cream));
const nordic=repeat(2,i=>group(`translate(0 ${i?139:14})`,
  repeat(10,j=>shape(`M${j*34} 0l17-12 17 12-17 12z`,cream)+dot(j*34+17,0,3,"#ad2034"))))+
  repeat(5,i=>flake(30+i*70,77,i===2?2.1:1.1,cream));
const aurora=dot(245,44,22,cream)+
  shape("M0 34Q90 101 174 42T340 30V66Q260 10 178 83T0 68Z","#7065c1")+
  shape("M0 88Q95 20 172 59T340 29V60Q268 124 172 79T0 117Z",jade)+snow(cream,16)+
  shape("M0 164L66 98 107 126 164 86 243 148 290 95 340 141V165H0Z","#4664a0")+
  shape("M0 165L94 119 145 154 216 107 279 154 325 126 340 150V165Z",cream);
const grove=dot(220,45,39,"#f7bb64")+repeat(5,i=>{
  const x=50+i*60, y=[72,38,8,61,43][i];
  return shape(`M${x} ${y}L${x+49} 153H${x-49}Z`,i%2?"#a2b562":cream)+
    shape(`M${x} ${y}L${x+49} 153H${x}Z`,i%2?"#273e2b":"#d1cb89");
});
const berries=line("M58 154Q163 116 269 12M119 125L118 66M183 87L249 92M205 72L194 23", "#ffbbca",4)+
  shape("M118 100Q50 91 47 42Q113 46 118 100M155 107Q199 106 213 154Q157 158 155 107M234 89Q280 54 313 83Q278 115 234 89M192 60Q148 58 143 10Q187 13 192 60","#ffc5d2")+
  [[100,48],[134,56],[116,78],[249,105],[277,127],[239,140],[221,37],[251,46],[271,22]].map(([x,y])=>dot(x,y,17,"#ff504d")+dot(x-5,y-6,3,cream)).join("");
const house=box(103,80,134,77,"#c17343")+box(205,24,19,45,"#c17343")+
  shape("M84 84L170 10 256 84Z","#c17343")+line("M84 84L170 10 256 84",cream,9)+
  line("M101 82q10 16 20 0t20 0 20 0 20 0 20 0 20 0 20 0",cream,5)+
  dot(170,55,13,cream)+dot(170,55,8,"#793c2b")+box(154,107,32,60,cream,16)+
  [115,198].map(x=>box(x,103,25,25,cream,3)+line(`M${x+12} 103v25M${x} 115h25`,"#c17343",3)).join("")+
  spark(54,65,1.2,cream)+spark(277,109,.9,cream)+line("M28 158H312",cream,7);
const slice=(x,y,a)=>group(`translate(${x} ${y}) rotate(${a})`,shape("M-72 0A72 72 0 0 0 72 0Z",cream)+
  repeat(6,i=>group(`rotate(${i*30})`,shape("M7 2L64 2Q65 17 57 30Z","#ff8037"))));
const citrus=slice(110,70,24)+slice(236,82,-34)+shape("M169 78Q107 67 135 5Q184 18 169 78M169 78Q175 18 246 17Q233 72 169 78","#453d29");
const town=dot(252,40,32,cream)+snow("#fff",17)+repeat(6,i=>{
  const x=i*58-3,y=[86,56,91,36,78,62][i],c=i%2?cherry:"#496c89";
  return box(x,y,56,165-y,c)+shape(`M${x-3} ${y}l31-27 31 27Z`,c)+
    line(`M${x} ${y}l28-25 28 25`,cream,5)+repeat(6,j=>box(x+12+j%2*22,y+10+Math.floor(j/2)*26,10,14,cream));
})+ground("#fff");

const night="#17243d", red="#e63830", peach="#ffd19e", pine="#104c43";
const bird=line("M20 154L320 121M68 149L30 119M252 128L294 93",night,5)+
  shape("M146 74L33 121L128 118Z",night)+dot(172,81,57,red)+
  shape("M92 97Q109 35 182 44Q166 106 92 97",night)+
  line("M112 81L149 70",cream,6)+dot(207,47,32,night)+dot(218,40,4,cream)+
  shape("M236 44L254 52L235 58Z",night)+dot(289,109,10,red)+dot(311,97,10,red)+snow("#fff",10);
const glass=[cream,"#ff7751","#f8bb48",cream,"#ff7751"].map((c,i)=>{
  const x=34+i*68,y=[64,112,77,103,56][i];
  return bauble(x,y,30,c,cream)+(i%2?flake(x,y,.95,pine):star(x,y,1.8,pine));
}).join("");
const peaks=dot(236,52,46,"#ff8642")+
  shape("M0 145L72 51L120 94L180 8L245 99L280 64L340 128V165H0Z","#504391")+
  shape("M136 71L180 8L226 73L192 49L175 67L163 48Z",cream)+
  shape("M0 113L113 146L250 96L340 120V165H0Z","#241e50")+
  line("M0 42L340 97","#241e50",2)+line("M74 54V74","#241e50",4)+
  box(49,71,50,34,red,9)+box(55,76,38,14,cream,3);
const mitts=line("M90 53Q170-38 250 53",cream,4)+[1,-1].map(d=>
  group(`translate(${170-77*d} 88) scale(${d} 1) rotate(-15)`,
    shape("M-34-41H34V-6Q52-31 62-13Q69-3 35 30Q30 63 0 63Q-34 63-34 29Z",cherry)+
    box(-39,-53,78,23,cream,6)+flake(0,9,1.22,cream))).join("");
const cup=line("M226 78Q293 69 266 114Q257 128 223 126",peach,12)+
  shape("M101 63H239Q239 148 200 148H140Q101 148 101 63",peach)+
  box(75,147,190,9,cream,5)+box(109,60,122,11,"#492337",6)+
  repeat(3,i=>line(`M${142+28*i} 45q12-11 0-20t0-20`,cream,4))+
  shape("M170 127Q128 98 151 89Q161 85 170 96Q179 85 189 89Q212 98 170 127",cherry);
const paperStar=repeat(8,i=>group(`rotate(${i*45} 170 82)`,
  shape("M170 1L195 72L170 82L145 72Z","#ffb749")+shape("M170 1L195 72L170 82Z",cream)))+
  spark(55,44,1.5,cream)+spark(277,114,1.3,cream)+spark(89,137,.6,cream);
const parcels=gift(17,84,90,67,peach,night)+gift(116,39,106,112,red,cream)+
  gift(231,68,88,83,night,peach)+spark(61,31,1,cream)+spark(304,22,.75,cream);
const record=dot(166,83,80,"#211734")+repeat(5,i=>
  dot(166,83,41+i*8,"none",'stroke="#554471" stroke-width="1.5"'))+
  dot(166,83,34,"#ff6448")+dot(166,83,7,cream)+
  line("M287 32L269 99L222 124",cream,7)+dot(287,32,14,"#211734")+
  spark(51,98,1.6,cream)+spark(75,36,.8,cream);
const candy=[-1,1].map(d=>group(`translate(${170+d*12} 85) scale(${d} 1) rotate(32)`,
  line("M0 78V-39a27 27 0 0 1 54 0",cream,22)+
  line("M0 78V-39a27 27 0 0 1 54 0",red,22,'stroke-dasharray="12 14" style="stroke-linecap:butt"'))).join("")+
  spark(62,100,1.4,cream)+spark(275,42,.9,cream);
const candles=repeat(3,i=>{
  const x=100+i*70,y=[82,46,98][i];
  return group(`translate(${x} ${y})`,shape("M0-42Q-27-8 0-5Q21-8 0-42","#ffad36")+
    box(-24,0,48,151-y,[cream,"#ff7959",peach][i],4)+star(0,25,1.1,pine));
})+spark(45,56,1.2,cream)+spark(286,72,1.4,cream);
const [festiveTree,frost,midnight,garland,...extra]=holidayCollection();
const designs=[
  ["Полночь","#211c49","#fff8e6",fireworks(160,82,73,"#ffcb70")+fireworks(52,43,34,"#ffb3da")+fireworks(278,108,42,"#ffb3da")],
  ["Пиксели","#16232e",lime,pixelTree],
  ["Полярная ночь","#0b1d3d",jade,aurora],
  ["Сканди","#ad2034",cream,nordic],
  ["Матча","#48572e",cream,grove],
  ["Клюква","#670e2c","#ffc5d2",berries],
  ["Кобальт","#183dd2","#fff9e9",flake(170,83,3.85,"#fff9e9")+spark(55,44,1.4,cream)+spark(285,119,1.4,cream)+spark(264,26,.7,cream)+spark(77,142,.7,cream)],
  ["Корица","#43241e",cream,house],
  ["Мандариновый закат","#9b341f","#ffe1bd",citrus],
  ["Зимнее утро","#c3dcec","#801a34",town],
  ["Снегирь","#ffd8cd",night,bird],
  ["Ёлочные шары",pine,cream,glass],
  ["Альпы","#dbd3fc","#241e50",peaks],
  ["Варежки","#b7ded1","#742037",mitts],
  ["Какао","#53203f",peach,cup],
  ["Бумажная звезда","#30315e",cream,paperStar],
  festiveTree,
  ["Подарки","#663363",cream,parcels],
  ["Новогодний винил","#bcabf7","#211734",record],
  frost,
  ["Мятная карамель","#12615c",cream,candy],
  midnight,
  ["Огоньки","#24412f",peach,candles],
  garland,
  // Чередуем одиночные мотивы, пары, миниатюры и сцены.
  ...extra.map((_,i)=>extra[(i*17)%extra.length])
];
