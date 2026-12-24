'use strict';
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

let toastTimer;
function toast(msg){
  let t = document.querySelector('.toast');
  if (!t){ t = el('div', {className:'toast'}); t.setAttribute('role','status'); document.body.append(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
async function copyText(text, msg = '복사했어요'){
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; }
  catch (e) {
    const back = document.activeElement, t = el('textarea', {value:text}); t.style.cssText = 'position:fixed;opacity:0';
    document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); back && back.focus();
  }
  toast(ok ? msg : '복사하지 못했어요. 글을 직접 선택해 복사해 주세요');
  return ok;
}
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem('blogTools.'+k)) ?? d; } catch (e) { return d; } },
  set(k, v){ try { localStorage.setItem('blogTools.'+k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};
/* 하나만 고르는 버튼 묶음. list: [[값, 이름], …] */
function choices(box, list, value, onPick){
  box.replaceChildren(...list.map(([v, label]) => {
    const b = el('button', {type:'button', className:'chip', textContent:label});
    b.setAttribute('aria-pressed', v === value);
    b.onclick = () => { [...box.children].forEach(c => c.setAttribute('aria-pressed', c === b)); onPick(v); };
    return b;
  }));
}

/* ---------- 사진 ---------- */
/* 긴 변을 max 이하로 줄여 캔버스로 연다. 다시 그리므로 EXIF·GPS가 사라진다. */
async function openPhoto(file, max){
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = el('canvas', {width:Math.max(1, Math.round(bmp.width*k)), height:Math.max(1, Math.round(bmp.height*k))});
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return c;
}
async function openPhotos(files, max, each){
  const list = [...files].filter(f => f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|heic|heif|avif|bmp)$/i.test(f.name));
  if (!list.length){ if (files.length) toast('사진 파일만 올릴 수 있어요'); return; }
  let fail = 0;
  for (const f of list){ try { each(await openPhoto(f, max), f); } catch (e) { fail++; } }
  if (fail) toast(`${fail}장은 이 브라우저에서 열 수 없는 형식이에요. JPG나 PNG로 올려 주세요`);
}
/* 파일 선택, 끌어다 놓기, 붙여넣기를 한 번에 연결 */
function photoInput(input, onFiles){
  input.onchange = () => { const f = [...input.files]; input.value = ''; onFiles(f); };
  let depth = 0;
  const over = on => document.body.classList.toggle('over', on);
  addEventListener('dragenter', () => { depth++; over(true); });
  addEventListener('dragleave', () => { if (--depth <= 0){ depth = 0; over(false); } });
  addEventListener('dragover', e => e.preventDefault());
  addEventListener('drop', e => { e.preventDefault(); depth = 0; over(false); onFiles([...e.dataTransfer.files]); });
  addEventListener('paste', e => { const f = [...(e.clipboardData?.files || [])]; if (f.length) onFiles(f); });
}
/* src를 (x,y,w,h)에 꽉 채워 그린다. fx, fy는 잘리는 위치(0~1) */
function drawCover(ctx, src, x, y, w, h, fx = .5, fy = .5){
  const a = w/h, sa = src.width/src.height;
  const cw = sa > a ? src.height*a : src.width, ch = sa > a ? src.height : src.width/a;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(src, (src.width-cw)*fx, (src.height-ch)*fy, cw, ch, x, y, w, h);
}
const toBlob = (c, type = 'image/jpeg', q = .92) => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('toBlob')), type, q));
function saveBlob(blob, name){
  const a = el('a', {href:URL.createObjectURL(blob), download:name});
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
const thumbURL = src => { const c = el('canvas', {width:144, height:144}); drawCover(c.getContext('2d'), src, 0, 0, 144, 144); return c.toDataURL('image/jpeg', .8); };

/* 압축 없는 ZIP. files: [{name, blob}] */
async function makeZip(files){
  const table = Array.from({length:256}, (_, n) => { for (let i = 0; i < 8; i++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const parts = [], dir = []; let at = 0, dirSize = 0;
  const now = new Date();
  const time = now.getHours()<<11 | now.getMinutes()<<5 | now.getSeconds()>>1, date = (now.getFullYear()-1980)<<9 | (now.getMonth()+1)<<5 | now.getDate();
  for (const f of files){
    const data = new Uint8Array(await f.blob.arrayBuffer()), name = new TextEncoder().encode(f.name);
    let crc = -1; for (const b of data) crc = table[(crc ^ b) & 255] ^ (crc >>> 8); crc = (crc ^ -1) >>> 0;
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x800, true); h.setUint16(10, time, true); h.setUint16(12, date, true);
    h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
    const d = new DataView(new ArrayBuffer(46));
    d.setUint32(0, 0x02014b50, true); d.setUint16(4, 20, true);
    new Uint8Array(d.buffer).set(new Uint8Array(h.buffer, 4, 26), 6);
    d.setUint32(42, at, true);
    parts.push(h.buffer, name, data); dir.push(d.buffer, name);
    at += 30 + name.length + data.length; dirSize += 46 + name.length;
  }
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, dirSize, true); e.setUint32(16, at, true);
  return new Blob([...parts, ...dir, e.buffer], {type:'application/zip'});
}
