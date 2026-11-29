(function () {
  'use strict';

  /* Chụp lại bản gốc của trang TRƯỚC khi JS vẽ nội dung, dùng để xuất file index.html */
  var TEMPLATE = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var DATA = JSON.parse($('#site-data').textContent);
  var DEFAULT_PHONES = [
    { raw: '0936419168', display: '0936 419 168' },
    { raw: '0817849988', display: '0817 84 99 88' }
  ];
  var DEFAULT_EMAIL = 'duagohunghong@gmail.com';
  var DEFAULT_NAME = 'Đồ Gỗ Hùng Hồng';
  var STORE_KEY = 'hunghong_state_v1';
  var GH_USER = 'dohieugs';
  var SOFT_LIMIT = 6 * 1024 * 1024;
  var HARD_LIMIT = 15 * 1024 * 1024;

  /* ---------- Trạng thái ---------- */
  function emptyState() {
    return { v: 1, savedAt: 0, info: { name: '', phone: '', email: '', address: '', domain: '' }, images: [], posts: [] };
  }
  function normalize(s) {
    var e = emptyState();
    if (!s || typeof s !== 'object') return e;
    e.savedAt = +s.savedAt || 0;
    Object.keys(e.info).forEach(function (k) { e.info[k] = (s.info && typeof s.info[k] === 'string') ? s.info[k] : ''; });
    e.images = Array.isArray(s.images) ? s.images.filter(function (i) { return i && i.src; }) : [];
    e.posts = Array.isArray(s.posts) ? s.posts.filter(function (p) { return p && p.title; }) : [];
    return e;
  }
  function loadState() {
    var embedded = emptyState();
    try { embedded = normalize(JSON.parse($('#site-state').textContent)); } catch (e) {}
    var local = null;
    try { local = normalize(JSON.parse(localStorage.getItem(STORE_KEY))); } catch (e) {}
    return (local && local.savedAt > embedded.savedAt) ? local : embedded;
  }
  var state = loadState();
  var storageWarned = false;
  function persist() {
    state.savedAt = Date.now();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch (e) {
      if (!storageWarned) { storageWarned = true; toast('Bộ nhớ trình duyệt đầy. Hãy bấm tải file index.html ngay để không mất dữ liệu.'); }
    }
  }

  /* ---------- Tiện ích ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3600);
  }
  function digits(s) { return String(s || '').replace(/[^\d+]/g, '').replace(/^\+84/, '0'); }
  function uid() { return 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }
  function normDomain(v) {
    v = String(v || '').trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/[\/?#].*$/, '').replace(/:\d+$/, '').replace(/\.$/, '');
    return v;
  }
  function validDomain(d) { return /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(d); }

  /* ---------- Thông tin liên hệ ---------- */
  function contacts() {
    var i = state.info, c = {};
    var custom = digits(i.phone);
    c.phones = custom.length >= 8 ? [{ raw: custom, display: i.phone.trim() }] : DEFAULT_PHONES;
    c.email = /.+@.+\..+/.test(i.email.trim()) ? i.email.trim() : DEFAULT_EMAIL;
    c.name = i.name.trim() || DEFAULT_NAME;
    return c;
  }
  function applyBrandToRoot(root, c, addressText, d, okDomain) {
    $$('[data-bind="name"]', root).forEach(function (n) { n.textContent = c.name; });
    $$('[data-bind="name-upper"]', root).forEach(function (n) { n.textContent = c.name.toUpperCase(); });
    $$('[data-bind="phone1"]', root).forEach(function (n) { n.textContent = c.phones[0].display; });
    $$('[data-bind="phone2"]', root).forEach(function (n) { if (c.phones[1]) n.textContent = c.phones[1].display; });
    $$('[data-bind="email"]', root).forEach(function (n) { n.textContent = c.email; });
    $$('[data-phone2-wrap]', root).forEach(function (n) { n.hidden = !c.phones[1]; n.style.display = c.phones[1] ? '' : 'none'; });
    var setHref = function (key, href) { $$('[data-link="' + key + '"]', root).forEach(function (a) { a.setAttribute('href', href); }); };
    setHref('tel1', 'tel:' + c.phones[0].raw);
    setHref('zalo1', 'https://zalo.me/' + c.phones[0].raw);
    if (c.phones[1]) { setHref('tel2', 'tel:' + c.phones[1].raw); setHref('zalo2', 'https://zalo.me/' + c.phones[1].raw); }
    setHref('mail', 'mailto:' + c.email);
    $$('[data-bind="address1"]', root).forEach(function (n) { n.textContent = addressText; });
    var meta = $('meta[name="custom-domain"]', root);
    if (meta) meta.setAttribute('content', okDomain ? d : '');
    var line = $('#domainLine', root);
    if (line) {
      if (okDomain) { line.hidden = false; line.textContent = 'Tên miền website: ' + d; } else { line.hidden = true; line.textContent = ''; }
    }
  }
  function renderBrand() {
    var c = contacts();
    var addr = state.info.address.trim() || 'Đường Nhà Văn Hóa Thôn Thượng – Chuyên Mỹ – Phú Xuyên – Hà Nội.';
    var d = normDomain(state.info.domain), ok = validDomain(d);
    applyBrandToRoot(document, c, addr, d, ok);
    document.title = c.name + ' - Chạm gỗ, khảm ốc, khảm trai làng nghề Chuyên Mỹ';
    if (DATA.hero && DATA.hero.src && $('#heroImg')) {
      $('#heroImg').setAttribute('alt', DATA.hero.alt || c.name);
    }
  }

  /* ---------- Sản phẩm ---------- */
  var catFilter = 'all', query = '';
  function allProducts() {
    var list = DATA.products.slice();
    state.images.filter(function (i) { return i.section === 'products'; }).forEach(function (i) {
      list.push({ id: i.id, name: i.name, category: i.category || 'dia-vat-pham', image: i.src, desc: 'Ảnh sản phẩm do khách bổ sung.', material: '', source: 'Ảnh mới thêm từ bảng điền nhanh.', user: true });
    });
    return list;
  }
  function allGallery() {
    var list = DATA.gallery.slice();
    state.images.filter(function (i) { return i.section === 'gallery'; }).forEach(function (i) {
      list.push({ id: i.id, src: i.src, name: i.name, caption: i.name, user: true });
    });
    return list;
  }
  function catLabel(id) { var c = DATA.categories.filter(function (x) { return x.id === id; })[0]; return c ? c.label : ''; }
  function strip(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }

  function renderFilters() {
    $('#filterBtns').innerHTML = DATA.categories.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === catFilter) + '">' + esc(c.label) + '</button>';
    }).join('');
  }
  function productImg(p) {
    if (!p.image) return '<div class="pimg"><div class="noimg">Cần bổ sung ảnh<br>(dùng bảng “Tự Điền Thông Tin”)</div></div>';
    return '<button type="button" class="pimg" data-zoom="' + esc(p.id) + '" aria-label="Xem ảnh lớn: ' + esc(p.name) + '"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy"></button>';
  }
  function renderProducts() {
    var q = strip(query.trim());
    var items = allProducts().filter(function (p) {
      return (catFilter === 'all' || p.category === catFilter) && (!q || strip(p.name + ' ' + p.desc + ' ' + p.material).indexOf(q) > -1);
    });
    $('#productGrid').innerHTML = items.length ? items.map(function (p) {
      return '<article class="pcard">' + productImg(p) + '<div class="pbody"><span class="tag">' + esc(catLabel(p.category)) + '</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.desc) + '</p>' +
        (p.material ? '<p><strong>Chất liệu:</strong> ' + esc(p.material) + '</p>' : '') +
        '<p><strong>Giá:</strong> ' + esc(DATA.priceText) + '</p><p class="src">' + esc(p.source) + '</p>' +
        '<button type="button" class="btn btn-gold" data-quote="' + esc(p.id) + '">Hỏi báo giá sản phẩm này</button></div></article>';
    }).join('') : '<p class="empty" style="grid-column:1/-1">Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác.</p>';
    $('#resultInfo').textContent = 'Hiển thị ' + items.length + ' sản phẩm';
    $('#priceText').textContent = DATA.priceText;
    // danh sách cho form báo giá
    var sel = $('#qProduct'), cur = sel.value;
    sel.innerHTML = '<option value="">Chưa chọn / tư vấn chung</option>' + allProducts().map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>'; }).join('');
    sel.value = cur;
  }
  function renderGallery() {
    $('#galleryGrid').innerHTML = allGallery().map(function (g, i) {
      return '<article class="pcard"><button type="button" class="pimg" data-gal="' + i + '" aria-label="Xem ảnh lớn: ' + esc(g.name) + '"><img src="' + esc(g.src) + '" alt="' + esc(g.name) + '" loading="lazy"></button><div class="pbody"><h3>' + esc(g.name) + '</h3><p>' + esc(g.caption) + '</p></div></article>';
    }).join('');
  }
  function renderPosts() {
    var box = $('#posts');
    if (!state.posts.length) { box.innerHTML = '<p class="empty">Chưa có bài viết mới. Bấm “Tự Điền Thông Tin &amp; Thêm Ảnh/Bài Viết” để thêm bài viết đầu tiên.</p>'; return; }
    box.innerHTML = state.posts.slice().reverse().map(function (p) {
      var paras = String(p.body || '').split(/\n+/).filter(Boolean).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
      return '<article class="post"><h4>' + esc(p.title) + '</h4><span class="date">' + esc(p.date || '') + '</span>' +
        (p.summary ? '<p>' + esc(p.summary) + '</p>' : '') + (paras ? '<details><summary>Đọc tiếp</summary>' + paras + '</details>' : '') + '</article>';
    }).join('');
  }

  /* ---------- Lightbox ---------- */
  var lb = { list: [], i: 0, opener: null };
  function lbOpen(list, i) {
    lb.list = list; lb.i = i; lb.opener = document.activeElement;
    $('#lightbox').hidden = false; lbShow(); $('#lbClose').focus();
  }
  function lbShow() {
    var it = lb.list[lb.i]; if (!it) return;
    $('#lbImg').src = it.src; $('#lbImg').alt = it.name; $('#lbCap').textContent = it.name + (it.caption && it.caption !== it.name ? ' – ' + it.caption : '');
    var multi = lb.list.length > 1;
    $('#lbPrev').hidden = !multi; $('#lbNext').hidden = !multi;
  }
  function lbMove(d) { lb.i = (lb.i + d + lb.list.length) % lb.list.length; lbShow(); }
  function lbClose() { $('#lightbox').hidden = true; if (lb.opener && lb.opener.focus) lb.opener.focus(); }

  /* ---------- Form báo giá ---------- */
  function quoteText() {
    var c = contacts();
    var pid = $('#qProduct').value;
    var prod = allProducts().filter(function (p) { return p.id === pid; })[0];
    return 'Xin chào ' + c.name + ', tôi muốn được tư vấn và báo giá.\n' +
      'Họ tên: ' + ($('#qName').value.trim() || '(chưa nhập)') + '\n' +
      'SĐT/Zalo: ' + ($('#qPhone').value.trim() || '(chưa nhập)') + '\n' +
      'Sản phẩm quan tâm: ' + (prod ? prod.name : 'Tư vấn chung') + '\n' +
      'Yêu cầu: ' + ($('#qNote').value.trim() || '(chưa nhập)');
  }

  /* ---------- Bảng điền nhanh ---------- */
  var panelOpener = null;
  function openPanel() {
    panelOpener = document.activeElement;
    $('#panel').hidden = false; $('#overlay').hidden = false; document.body.style.overflow = 'hidden';
    $('#fName').focus();
  }
  function closePanel() {
    $('#panel').hidden = true; $('#overlay').hidden = true; document.body.style.overflow = '';
    if (panelOpener && panelOpener.focus) panelOpener.focus();
  }
  function fillInputs() {
    var i = state.info;
    $('#fName').value = i.name; $('#fPhone').value = i.phone; $('#fEmail').value = i.email; $('#fAddress').value = i.address; $('#fDomain').value = i.domain;
  }
  function dnsGuide(d) {
    var www = d.indexOf('www.') === 0;
    var apex = www ? d.slice(4) : d;
    var t = '1) Tạo file tên CNAME (viết hoa, không có đuôi) ở thư mục gốc của kho GitHub ' + GH_USER + '/do-go-hung-hong, nội dung đúng 1 dòng:\n' + d + '\n\n';
    if (www) {
      t += '2) Cấu hình DNS tại nơi mua tên miền:\n   CNAME   www   →   ' + GH_USER + '.github.io\n   (nên thêm bản ghi A cho ' + apex + ' trỏ tới 4 IP bên dưới để vào không cần www)\n';
    } else {
      t += '2) Cấu hình DNS tại nơi mua tên miền (tên miền chính ' + d + '):\n   A   @   185.199.108.153\n   A   @   185.199.109.153\n   A   @   185.199.110.153\n   A   @   185.199.111.153\n   CNAME   www   →   ' + GH_USER + '.github.io   (tùy chọn)\n';
    }
    t += '\n3) Vào GitHub → Settings → Pages → Custom domain: nhập ' + d + ' → Save.\n4) Chờ DNS cập nhật (vài phút đến tối đa khoảng 24 giờ), rồi tích “Enforce HTTPS”.';
    return t;
  }
  function renderDomain() {
    var raw = $('#fDomain').value, msg = $('#domainMsg'), box = $('#dnsBox');
    var d = normDomain(raw);
    if (!raw.trim()) { msg.textContent = ''; msg.className = 'msg'; box.hidden = true; return; }
    if (validDomain(d)) {
      msg.textContent = 'Đã ghi nhận tên miền: ' + d; msg.className = 'msg ok';
      $('#dnsText').textContent = dnsGuide(d); box.hidden = false;
    } else {
      msg.textContent = 'Tên miền chưa đúng dạng (ví dụ: tenmiencuakhach.vn).'; msg.className = 'msg err'; box.hidden = true;
    }
  }
  function onInfoInput() {
    var i = state.info;
    i.name = $('#fName').value; i.phone = $('#fPhone').value; i.email = $('#fEmail').value; i.address = $('#fAddress').value;
    var d = normDomain($('#fDomain').value);
    i.domain = validDomain(d) ? d : $('#fDomain').value.trim();
    renderDomain(); renderBrand(); persist(); renderSize();
  }

  /* ----- ảnh ----- */
  var queue = [];
  function readImage(file) {
    return new Promise(function (resolve, reject) {
      if (!file || file.type.indexOf('image/') !== 0) return reject(new Error('not image'));
      var fr = new FileReader();
      fr.onerror = reject;
      fr.onload = function () {
        var img = new Image();
        img.onerror = reject;
        img.onload = function () {
          var max = 1400, w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, max / Math.max(w, h));
          var cv = document.createElement('canvas'); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
          var cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height);
          resolve({ src: cv.toDataURL('image/jpeg', 0.82), name: (file.name || '').replace(/\.[^.]+$/, '') });
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }
  function enqueue(files) {
    var arr = Array.prototype.slice.call(files).filter(function (f) { return f.type.indexOf('image/') === 0; });
    if (!arr.length) { toast('Không thấy ảnh. Hãy sao chép ảnh rồi dán lại.'); return; }
    Promise.all(arr.map(readImage)).then(function (res) {
      queue = queue.concat(res); showPending();
    }, function () { toast('Không đọc được ảnh này. Hãy thử ảnh khác.'); });
  }
  function showPending() {
    var box = $('#pending');
    if (!queue.length) { box.hidden = true; return; }
    box.hidden = false;
    $('#pendingImg').src = queue[0].src;
    $('#fImgName').value = queue[0].name && !/^(image|img|ảnh)/i.test(queue[0].name) ? queue[0].name : '';
    $('#queueInfo').textContent = queue.length > 1 ? 'Còn ' + queue.length + ' ảnh đang chờ (thêm lần lượt từng ảnh).' : '';
    toggleCat();
  }
  function toggleCat() { $('#catField').style.display = $('#fImgSection').value === 'products' ? '' : 'none'; }
  function addPending() {
    if (!queue.length) return;
    var it = queue.shift();
    state.images.push({ id: uid(), name: $('#fImgName').value.trim() || 'Ảnh mới', section: $('#fImgSection').value, category: $('#fImgCat').value, src: it.src });
    persist(); renderAll(); showPending(); toast('Đã thêm ảnh vào trang.');
  }
  function renderUserLists() {
    $('#userImgs').innerHTML = state.images.map(function (i) {
      return '<li><img src="' + esc(i.src) + '" alt=""><span class="t">' + esc(i.name) + ' · ' + (i.section === 'products' ? 'Sản phẩm' : 'Trưng bày') + '</span><button type="button" data-delimg="' + esc(i.id) + '">Xóa</button></li>';
    }).join('');
    $('#userPosts').innerHTML = state.posts.map(function (p) {
      return '<li><span class="t">' + esc(p.title) + '</span><button type="button" data-delpost="' + esc(p.id) + '">Xóa</button></li>';
    }).join('');
  }

  /* ----- xuất file ----- */
  function stateJson() { return JSON.stringify(state).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'); }
  function buildHtml() {
    var doc = new DOMParser().parseFromString(TEMPLATE, 'text/html');
    var savedAt = Date.now();
    var snap = JSON.parse(JSON.stringify(state)); snap.savedAt = savedAt;
    doc.getElementById('site-state').textContent = JSON.stringify(snap).replace(/</g, '\\u003c');
    doc.getElementById('site-data').textContent = JSON.stringify(DATA).replace(/<\//g, '<\\/');
    var c = contacts(), d = normDomain(state.info.domain), okDomain = validDomain(d);
    var addr = state.info.address.trim() || 'Đường Nhà Văn Hóa Thôn Thượng – Chuyên Mỹ – Phú Xuyên – Hà Nội.';
    applyBrandToRoot(doc, c, addr, d, okDomain);
    doc.title = c.name + ' - Chạm gỗ, khảm ốc, khảm trai làng nghề Chuyên Mỹ';
    $$('link[rel="canonical"]', doc.head).forEach(function (l) { l.parentNode.removeChild(l); });
    if (okDomain) {
      var link = doc.createElement('link'); link.setAttribute('rel', 'canonical'); link.setAttribute('href', 'https://' + d + '/');
      doc.head.appendChild(link);
    }
    Array.prototype.slice.call(doc.head.childNodes).forEach(function (n) {
      if (n.nodeType === 8) doc.head.removeChild(n);
    });
    var clean = function (s) { return String(s).replace(/-{2,}|[<>]/g, ' '); };
    var noteText = ' XUẤT TỪ BẢNG ĐIỀN NHANH ' + clean(new Date(savedAt).toLocaleString('vi-VN')) +
      '\n  Thương hiệu: ' + clean(c.name) + '\n  SĐT/Zalo: ' + clean(c.phones.map(function (p) { return p.display; }).join(' / ')) +
      '\n  Email: ' + clean(c.email) + '\n  Tên miền: ' + (okDomain ? d : '(chưa có)') + ' ';
    doc.head.insertBefore(doc.createComment(noteText), doc.head.firstChild);
    return '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
  }
  function bytes(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function stateBytes() { return stateJson().length; }
  function renderSize() {
    var n = stateBytes() + 60000, el = $('#sizeInfo');
    if (!state.images.length && !state.posts.length) { el.textContent = ''; el.className = 'msg'; return; }
    if (n > HARD_LIMIT) { el.className = 'msg err'; el.textContent = 'File sẽ khoảng ' + bytes(n) + ', quá nặng. Hãy xóa bớt ảnh và gửi ảnh gốc cho anh chép vào assets/images/.'; }
    else if (n > SOFT_LIMIT) { el.className = 'msg warn'; el.textContent = 'File sẽ khoảng ' + bytes(n) + ', khá nặng. Nên chọn ít ảnh hơn hoặc gửi ảnh gốc cho anh.'; }
    else { el.className = 'msg ok'; el.textContent = 'Dung lượng file ước tính: ' + bytes(n) + ' (ổn).'; }
  }
  function download() {
    var html = buildHtml();
    if (html.length > HARD_LIMIT) toast('File rất nặng (' + bytes(html.length) + '). Vẫn tải, nhưng nên gửi ảnh gốc riêng.');
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'index.html';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    toast('Đã tải file index.html (' + bytes(html.length) + '). Hãy gửi file này cho anh.');
  }
  /* Copy toàn bộ mã file index.html. Khi chạy trên web, ảnh có sẵn được nhúng luôn để file dán ra vẫn đủ ảnh. */
  function toDataUrl(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error('x'); return r.blob(); }).then(function (b) {
      return new Promise(function (res, rej) { var f = new FileReader(); f.onload = function () { res(f.result); }; f.onerror = rej; f.readAsDataURL(b); });
    }).then(function (u) {
      return new Promise(function (res) {
        var im = new Image();
        im.onerror = function () { res(u); };
        im.onload = function () {
          var k = Math.min(1, 1000 / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement('canvas');
          cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k);
          cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
          try { res(cv.toDataURL('image/jpeg', 0.78)); } catch (e) { res(u); }
        };
        im.src = u;
      });
    });
  }
  function copyHtmlFile() {
    var html = buildHtml();
    var paths = (html.match(/\.\/assets\/images\/[\w.\-]+/g) || []).filter(function (v, i, a) { return a.indexOf(v) === i; });
    toast('Đang chuẩn bị mã file HTML…');
    Promise.all(paths.map(function (p) {
      return toDataUrl(p).then(function (u) { return [p, u]; }, function () { return null; });
    })).then(function (pairs) {
      var failed = 0;
      pairs.forEach(function (x) { if (x) html = html.split(x[0]).join(x[1]); else failed++; });
      return copyText(html).then(function (ok) {
        if (!ok) toast('Không copy được (file quá nặng?). Hãy dùng nút Tải File index.html.');
        else if (failed) toast('Đã copy mã HTML (' + bytes(html.length) + '). Ảnh có sẵn của trang chưa nhúng được; hãy dùng nút Tải File.');
        else toast('Đã copy file HTML (' + bytes(html.length) + '). Dán vào Notepad rồi lưu thành index.html.');
      });
    });
  }
  function summaryText() {
    var c = contacts(), d = normDomain(state.info.domain), ok = validDomain(d), L = [];
    L.push('=== THÔNG TIN KHÁCH ĐÃ ĐIỀN ===');
    L.push('Tên thương hiệu: ' + c.name);
    L.push('SĐT/Zalo: ' + c.phones.map(function (p) { return p.display; }).join(' - '));
    L.push('Email: ' + c.email);
    L.push('Địa chỉ: ' + (state.info.address.trim() || '(giữ mặc định)'));
    L.push('Tên miền: ' + (ok ? d : (state.info.domain.trim() ? state.info.domain.trim() + ' (chưa đúng dạng)' : '(chưa có)')));
    if (ok) { L.push(''); L.push('--- Nội dung file CNAME ---'); L.push(d); L.push(''); L.push('--- Cấu hình DNS ---'); L.push(dnsGuide(d)); }
    L.push(''); L.push('=== ẢNH MỚI (' + state.images.length + ') ===');
    state.images.forEach(function (i, n) { L.push((n + 1) + '. ' + i.name + ' – mục ' + (i.section === 'products' ? 'Bộ sưu tập (' + catLabel(i.category) + ')' : 'Không gian trưng bày') + ' (ảnh nằm trong file index.html tải về)'); });
    L.push(''); L.push('=== BÀI VIẾT MỚI (' + state.posts.length + ') ===');
    state.posts.forEach(function (p, n) { L.push((n + 1) + '. ' + p.title + '\nTóm tắt: ' + (p.summary || '') + '\n' + (p.body || '') + '\n'); });
    L.push('Lưu ý: ảnh không dán được vào tin nhắn chữ. Hãy bấm “Tải File index.html” và gửi file đó.');
    return L.join('\n');
  }
  function resetAll() {
    if (!window.confirm('Xóa toàn bộ chữ, ảnh, bài viết đã điền và quay về mặc định?')) return;
    state = emptyState(); queue = [];
    try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    fillInputs(); renderDomain(); renderAll(); showPending(); renderSize(); toast('Đã khôi phục mặc định.');
  }

  function renderAll() { renderBrand(); renderFilters(); renderProducts(); renderGallery(); renderPosts(); renderUserLists(); renderSize(); }

  /* ---------- Sự kiện ---------- */
  function init() {
    /* Nếu mở file index.html tải về ở thư mục Downloads (thiếu ./assets/images/), tự nạp ảnh từ GitHub Pages để xem trước không bị vỡ hình */
    document.addEventListener('error', function (e) {
      var el = e.target;
      if (!el || el.tagName !== 'IMG' || el.getAttribute('data-fb')) return;
      var raw = el.getAttribute('src') || '';
      if (raw.indexOf('./assets/images/') === 0) {
        el.setAttribute('data-fb', '1');
        el.src = 'https://' + GH_USER + '.github.io/do-go-hung-hong/' + raw.slice(2);
      }
    }, true);

    $('#fImgCat').innerHTML = DATA.categories.filter(function (c) { return c.id !== 'all'; }).map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.label) + '</option>'; }).join('');
    fillInputs(); renderDomain(); renderAll(); toggleCat();

    /* Khi chạy qua máy chủ web (http.server / Live Server / GitHub Pages), đồng bộ thêm từ data/products.json nếu có */
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      fetch('./data/products.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (j && Array.isArray(j.products)) {
          DATA = j;
          $('#fImgCat').innerHTML = DATA.categories.filter(function (c) { return c.id !== 'all'; }).map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.label) + '</option>'; }).join('');
          renderAll();
        }
      }).catch(function () {});
    }

    // menu
    var menu = $('#menu'), mb = $('#menuBtn');
    function setMenu(open) { menu.classList.toggle('open', open); mb.setAttribute('aria-expanded', open); mb.textContent = open ? 'Đóng' : 'Menu'; }
    mb.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });

    // lọc & tìm
    $('#filterBtns').addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]'); if (!b) return;
      catFilter = b.getAttribute('data-cat'); renderFilters(); renderProducts();
    });
    $('#search').addEventListener('input', function (e) { query = e.target.value; renderProducts(); });

    // click trong lưới
    $('#productGrid').addEventListener('click', function (e) {
      var q = e.target.closest('[data-quote]');
      if (q) { $('#qProduct').value = q.getAttribute('data-quote'); document.getElementById('dat-hang').scrollIntoView(); $('#qName').focus({ preventScroll: true }); return; }
      var z = e.target.closest('[data-zoom]');
      if (z) {
        var list = allProducts().filter(function (p) { return p.image; }).map(function (p) { return { id: p.id, src: p.image, name: p.name, caption: p.desc }; });
        var idx = list.map(function (x) { return x.id; }).indexOf(z.getAttribute('data-zoom'));
        lbOpen(list, Math.max(0, idx));
      }
    });
    $('#galleryGrid').addEventListener('click', function (e) {
      var g = e.target.closest('[data-gal]'); if (g) lbOpen(allGallery(), +g.getAttribute('data-gal'));
    });
    $('#lbClose').addEventListener('click', lbClose);
    $('#lbPrev').addEventListener('click', function () { lbMove(-1); });
    $('#lbNext').addEventListener('click', function () { lbMove(1); });
    $('#lightbox').addEventListener('click', function (e) { if (e.target.id === 'lightbox') lbClose(); });

    // form báo giá
    $('#qZalo').addEventListener('click', function () {
      var t = quoteText(), z = 'https://zalo.me/' + contacts().phones[0].raw;
      var w = window.open(z, '_blank', 'noopener');
      copyText(t).then(function () { toast('Đã sao chép nội dung. Trong Zalo hãy dán (Ctrl + V) rồi gửi.'); });
      if (!w) toast('Trình duyệt chặn cửa sổ mới. Hãy bấm nút Zalo ở đầu trang.');
    });
    $('#qMail').addEventListener('click', function () {
      location.href = 'mailto:' + contacts().email + '?subject=' + encodeURIComponent('Yêu cầu báo giá - ' + contacts().name) + '&body=' + encodeURIComponent(quoteText());
    });
    $('#qCopy').addEventListener('click', function () { copyText(quoteText()).then(function (ok) { toast(ok ? 'Đã sao chép nội dung.' : 'Không sao chép được, hãy tự bôi đen và copy.'); }); });

    // bảng điền nhanh
    $$('[data-open-panel]').forEach(function (b) { b.addEventListener('click', openPanel); });
    $('#panelClose').addEventListener('click', closePanel);
    $('#overlay').addEventListener('click', closePanel);
    ['#fName', '#fPhone', '#fEmail', '#fAddress', '#fDomain'].forEach(function (s) { $(s).addEventListener('input', onInfoInput); });

    var pz = $('#pasteZone');
    pz.addEventListener('focus', function () { pz.classList.add('active'); });
    pz.addEventListener('blur', function () { pz.classList.remove('active'); });
    pz.addEventListener('click', function () { pz.focus(); });
    document.addEventListener('paste', function (e) {
      if ($('#panel').hidden) return;
      var files = [], items = (e.clipboardData && e.clipboardData.items) || [];
      for (var i = 0; i < items.length; i++) { if (items[i].kind === 'file' && items[i].type.indexOf('image/') === 0) files.push(items[i].getAsFile()); }
      if (files.length) { e.preventDefault(); enqueue(files); }
      else if (e.target === pz) toast('Chưa thấy ảnh trong bộ nhớ tạm. Hãy sao chép ảnh trước (Ctrl + C).');
    });
    $('#fFile').addEventListener('change', function (e) { enqueue(e.target.files); e.target.value = ''; });
    $('#fImgSection').addEventListener('change', toggleCat);
    $('#addImg').addEventListener('click', addPending);
    $('#skipImg').addEventListener('click', function () { queue.shift(); showPending(); });

    $('#addPost').addEventListener('click', function () {
      var t = $('#pTitle').value.trim(), s = $('#pSummary').value.trim(), b = $('#pBody').value.trim();
      if (!t) { toast('Vui lòng điền tiêu đề bài viết.'); $('#pTitle').focus(); return; }
      if (!s && !b) { toast('Vui lòng điền tóm tắt hoặc nội dung bài viết.'); return; }
      state.posts.push({ id: uid(), title: t, summary: s, body: b, date: new Date().toLocaleDateString('vi-VN') });
      $('#pTitle').value = $('#pSummary').value = $('#pBody').value = '';
      persist(); renderPosts(); renderUserLists(); renderSize(); toast('Đã thêm bài viết.');
    });
    $('#panel').addEventListener('click', function (e) {
      var di = e.target.closest('[data-delimg]'), dp = e.target.closest('[data-delpost]');
      if (di) { state.images = state.images.filter(function (x) { return x.id !== di.getAttribute('data-delimg'); }); }
      else if (dp) { state.posts = state.posts.filter(function (x) { return x.id !== dp.getAttribute('data-delpost'); }); }
      else return;
      persist(); renderAll();
    });
    $('#dlBtn').addEventListener('click', download);
    $('#copyHtml').addEventListener('click', copyHtmlFile);
    $('#copyAll').addEventListener('click', function () { copyText(summaryText()).then(function (ok) { toast(ok ? 'Đã copy. Hãy dán vào Zalo/tin nhắn gửi cho anh.' : 'Không copy được, hãy dùng nút Tải File.'); }); });
    $('#resetBtn').addEventListener('click', resetAll);

    // bàn phím
    document.addEventListener('keydown', function (e) {
      if (!$('#lightbox').hidden) {
        if (e.key === 'Escape') lbClose(); else if (e.key === 'ArrowLeft') lbMove(-1); else if (e.key === 'ArrowRight') lbMove(1);
        return;
      }
      if (e.key === 'Escape') {
        if (!$('#panel').hidden) closePanel();
        else if (menu.classList.contains('open')) { setMenu(false); mb.focus(); }
      }
    });
  }
  init();
})();
