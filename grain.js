(() => {
  // Небольшая повторяющаяся текстура бумаги для обеих сторон.
  const grain = document.createElement("canvas");
  grain.width = grain.height = 160;
  const ctx = grain.getContext("2d"), pixels = ctx.createImageData(160,160);
  for(let i=0;i<pixels.data.length;i+=4){
    pixels.data.fill(Math.random()*255,i,i+3);
    pixels.data[i+3]=255;
  }
  ctx.putImageData(pixels,0,0);
  document.body.style.setProperty("--grain",`url(${grain.toDataURL()})`);
})();
