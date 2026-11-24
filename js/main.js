/**
 * ĐỒ GỖ HÙNG HỒNG — MAIN INTERACTIVE SCRIPT (PURE VANILLA JS)
 */

// 1. Dự phòng lỗi ảnh (onerror): Hiển thị khung SVG nghệ thuật kèm đúng tên file nếu thiếu ảnh
window.handleImageError = function (imgEl, fileName) {
  if (!imgEl || imgEl.dataset.fallbackApplied === "true") return;
  imgEl.dataset.fallbackApplied = "true";
  imgEl.onerror = null;

  const safeName = (fileName || imgEl.getAttribute("src") || "image.jpg")
    .split("/")
    .pop()
    .replace(/[<>&"']/g, "");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3B2314"/>
          <stop offset="100%" stop-color="#24170E"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#bgGrad)"/>
      <rect x="24" y="24" width="752" height="552" rx="14" fill="none" stroke="#C59B27" stroke-width="2.5"/>
      <rect x="36" y="36" width="728" height="528" rx="10" fill="none" stroke="#C59B27" stroke-width="1" stroke-dasharray="6 6" opacity="0.65"/>
      <circle cx="400" cy="225" r="48" fill="none" stroke="#C59B27" stroke-width="2"/>
      <path d="M380 225 L400 200 L420 225 L400 250 Z" fill="#C59B27" opacity="0.85"/>
      <text x="400" y="320" text-anchor="middle" fill="#DFBC5B" font-family="Georgia, serif" font-size="28" font-weight="bold">
        ĐỒ GỖ HÙNG HỒNG
      </text>
      <text x="400" y="358" text-anchor="middle" fill="#FAF6F0" font-family="Arial, sans-serif" font-size="17">
        Tinh Hoa Làng Nghề Chuyên Mỹ • Phú Xuyên • Hà Nội
      </text>
      <rect x="210" y="392" width="380" height="44" rx="22" fill="#7A1C1C" stroke="#C59B27" stroke-width="1.5"/>
      <text x="400" y="420" text-anchor="middle" fill="#FFFFFF" font-family="Consolas, monospace" font-size="16">
        ${safeName}
      </text>
    </svg>
  `.trim();

  imgEl.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
};

(function () {
  const DATA = window.HUNG_HONG_DATA;
  if (!DATA) return;

  let currentCategory = "all";
  let currentSearch = "";
  let currentLightboxIndex = 0;

  // Helpers: Chuẩn hóa tiếng Việt không dấu để tìm kiếm thông minh
  function normalizeVi(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.__hungHongToastTimer);
    window.__hungHongToastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  async function copyTextToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  function buildZaloProductUrl(productName) {
    const msg = `Xin chào Đồ Gỗ Hùng Hồng! Tôi quan tâm đến sản phẩm "${productName}", nhờ cơ sở tư vấn chi tiết và báo giá giúp tôi.`;
    return {
      message: msg,
      url: `https://zalo.me/0936419168?text=${encodeURIComponent(msg)}`
    };
  }

  // Hỏi nhanh sản phẩm qua Zalo (tự động copy sẵn tin nhắn dự phòng cho Zalo PC)
  window.askProductViaZalo = async function (productName) {
    const { message, url } = buildZaloProductUrl(productName);
    await copyTextToClipboard(message);
    showToast("Đã chép sẵn nội dung hỏi sản phẩm & đang mở Zalo 0936 419 168...");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Chọn sản phẩm đưa xuống form báo giá thông minh
  window.selectProductForQuote = function (productName) {
    closeProductModal();
    const selectEl = document.getElementById("quote-product");
    if (selectEl) {
      let matched = false;
      for (let i = 0; i < selectEl.options.length; i++) {
        if (selectEl.options[i].value === productName) {
          selectEl.selectedIndex = i;
          matched = true;
          break;
        }
      }
      if (!matched) {
        selectEl.value = productName;
      }
      updateQuotePreview();
    }
    const formSection = document.getElementById("form-bao-gia");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    const nameInput = document.getElementById("quote-name");
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 550);
    }
  };

  // 2. Render Bộ lọc & Danh sách 8 sản phẩm tiêu biểu
  function renderFilterTabs() {
    const container = document.getElementById("filter-tabs");
    if (!container) return;

    container.innerHTML = DATA.categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat.id === currentCategory ? "active" : ""}"
          data-cat="${escapeHtml(cat.id)}"
        >
          ${escapeHtml(cat.label)}
        </button>
      `
      )
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCategory = btn.dataset.cat;
        renderFilterTabs();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    const queryNorm = normalizeVi(currentSearch);

    const filtered = DATA.products.filter((item) => {
      const matchCategory = currentCategory === "all" || item.category === currentCategory;
      if (!matchCategory) return false;
      if (!queryNorm) return true;

      const haystack = normalizeVi(
        `${item.name} ${item.categoryLabel} ${item.shortDesc} ${item.material} ${item.badge}`
      );
      return haystack.includes(queryNorm);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-products">
          <h3 style="font-family: var(--font-heading); color: var(--wood-dark); margin-bottom: 8px;">
            Không tìm thấy sản phẩm trùng khớp từ khóa "${escapeHtml(currentSearch)}"
          </h3>
          <p style="color: var(--text-muted); margin-bottom: 16px;">
            Đồ Gỗ Hùng Hồng nhận chế tác riêng mọi mẫu đồ gỗ chạm, khảm ốc trai và quà tặng theo yêu cầu.
          </p>
          <button type="button" class="btn btn-primary-heritage" id="reset-filter-btn">
            Xem lại toàn bộ 8 dòng sản phẩm
          </button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filter-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          currentCategory = "all";
          currentSearch = "";
          const searchInput = document.getElementById("product-search");
          if (searchInput) searchInput.value = "";
          renderFilterTabs();
          renderProducts();
        });
      }
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
        <article class="product-card">
          <div class="product-thumb-wrap" onclick="openProductModal('${escapeHtml(p.id)}')" style="cursor:pointer" title="Xem chi tiết ${escapeHtml(p.name)}">
            <img
              src="${escapeHtml(p.image)}"
              alt="${escapeHtml(p.name)} - Đồ Gỗ Hùng Hồng"
              loading="lazy"
              onerror="handleImageError(this, '${escapeHtml(p.imageFileName)}')"
            />
            <span class="product-badge">${escapeHtml(p.badge)}</span>
          </div>
          <div class="product-body">
            <span class="product-cat">${escapeHtml(p.categoryLabel)}</span>
            <h3 class="product-title">
              <a href="javascript:void(0)" onclick="openProductModal('${escapeHtml(p.id)}')">${escapeHtml(p.name)}</a>
            </h3>
            <p class="product-desc">${escapeHtml(p.shortDesc)}</p>
            <div class="product-meta-tag">
              <strong>Chất liệu:</strong> ${escapeHtml(p.material)}
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-outline-wood" onclick="openProductModal('${escapeHtml(p.id)}')">
                Chi tiết
              </button>
              <button type="button" class="btn btn-zalo" onclick="askProductViaZalo('${escapeHtml(p.name)}')">
                Hỏi qua Zalo
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 3. Modal Chi tiết Sản phẩm
  window.openProductModal = function (productId) {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;

    const modal = document.getElementById("product-modal");
    const content = document.getElementById("product-modal-content");
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="product-modal-grid">
        <div class="product-modal-img">
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.name)}"
            onerror="handleImageError(this, '${escapeHtml(product.imageFileName)}')"
          />
        </div>
        <div class="product-modal-info">
          <span class="section-eyebrow" style="margin-bottom: 10px;">${escapeHtml(product.categoryLabel)} • ${escapeHtml(product.badge)}</span>
          <h3 style="font-family: var(--font-heading); font-size: 1.6rem; color: var(--wood-dark); margin-bottom: 10px;">
            ${escapeHtml(product.name)}
          </h3>
          <p style="color: var(--text-muted); font-size: 0.95rem;">
            ${escapeHtml(product.shortDesc)}
          </p>
          <div class="spec-list">
            <div><strong style="color: var(--wood-dark);">Chất liệu:</strong> ${escapeHtml(product.material)}</div>
            <div><strong style="color: var(--wood-dark);">Kỹ thuật chế tác:</strong> ${escapeHtml(product.craftsmanship)}</div>
            <div><strong style="color: var(--wood-dark);">Hình thức cung cấp:</strong> ${escapeHtml(product.supplyMode)}</div>
          </div>
          <ul class="highlight-bullets">
            ${product.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <button type="button" class="btn btn-zalo" onclick="askProductViaZalo('${escapeHtml(product.name)}')">
              Hỏi qua Zalo
            </button>
            <button type="button" class="btn btn-primary-heritage" onclick="selectProductForQuote('${escapeHtml(product.name)}')">
              Tạo Yêu Cầu Báo Giá
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  window.closeProductModal = function () {
    const modal = document.getElementById("product-modal");
    if (modal) modal.classList.remove("open");
    restoreBodyScroll();
  };

  // Modal Liên hệ nhanh / Zalo từ nút Hero CTA phụ
  window.openQuickContactModal = function () {
    const modal = document.getElementById("quick-contact-modal");
    if (modal) {
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  };

  window.closeQuickContactModal = function () {
    const modal = document.getElementById("quick-contact-modal");
    if (modal) modal.classList.remove("open");
    restoreBodyScroll();
  };

  function restoreBodyScroll() {
    const anyOpen = document.querySelector(".modal-backdrop.open, .lightbox-backdrop.open");
    if (!anyOpen) {
      document.body.style.overflow = "";
    }
  }

  // 4. Thư viện Không gian Trưng bày (Gallery 6 ảnh) & Lightbox
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    grid.innerHTML = DATA.gallery
      .map(
        (img, idx) => `
        <figure class="gallery-card" onclick="openLightbox(${idx})" tabindex="0" role="button" aria-label="Phóng to ảnh ${escapeHtml(img.title)}">
          <div class="gallery-img-box">
            <img
              src="${escapeHtml(img.src)}"
              alt="${escapeHtml(img.title)}"
              loading="lazy"
              onerror="handleImageError(this, '${escapeHtml(img.fileName)}')"
            />
          </div>
          <figcaption class="gallery-info">
            <h3>${escapeHtml(img.title)}</h3>
            <p>${escapeHtml(img.caption)}</p>
          </figcaption>
        </figure>
      `
      )
      .join("");
  }

  function updateLightboxView() {
    const item = DATA.gallery[currentLightboxIndex];
    if (!item) return;

    const imgEl = document.getElementById("lightbox-img");
    const titleEl = document.getElementById("lightbox-title");
    const captionEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");

    if (imgEl) {
      delete imgEl.dataset.fallbackApplied;
      imgEl.onerror = function () {
        window.handleImageError(imgEl, item.fileName);
      };
      imgEl.src = item.src;
      imgEl.alt = item.title;
    }
    if (titleEl) titleEl.textContent = item.title;
    if (captionEl) captionEl.textContent = item.caption;
    if (counterEl) counterEl.textContent = `Ảnh ${currentLightboxIndex + 1} / ${DATA.gallery.length}`;
  }

  window.openLightbox = function (index) {
    currentLightboxIndex = (index + DATA.gallery.length) % DATA.gallery.length;
    updateLightboxView();
    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  };

  window.openLightboxByFile = function (fileName) {
    const idx = DATA.gallery.findIndex((g) => g.fileName === fileName);
    window.openLightbox(idx >= 0 ? idx : 0);
  };

  window.nextLightbox = function () {
    currentLightboxIndex = (currentLightboxIndex + 1) % DATA.gallery.length;
    updateLightboxView();
  };

  window.prevLightbox = function () {
    currentLightboxIndex = (currentLightboxIndex - 1 + DATA.gallery.length) % DATA.gallery.length;
    updateLightboxView();
  };

  window.closeLightbox = function () {
    const lb = document.getElementById("lightbox");
    if (lb) lb.classList.remove("open");
    restoreBodyScroll();
  };

  // 5. FAQ Accordion
  function renderFaqs() {
    const list = document.getElementById("faq-list");
    if (!list) return;

    list.innerHTML = DATA.faqs
      .map(
        (faq, idx) => `
        <div class="faq-item ${idx === 0 ? "active" : ""}">
          <button type="button" class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span>${escapeHtml(faq.question)}</span>
            <span class="faq-icon" aria-hidden="true">▾</span>
          </button>
          <div class="faq-answer">
            <p>${escapeHtml(faq.answer)}</p>
          </div>
        </div>
      `
      )
      .join("");

    list.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("active");
        list.querySelectorAll(".faq-item").forEach((el) => {
          el.classList.remove("active");
          const q = el.querySelector(".faq-question");
          if (q) q.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("active");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // 6. Form tạo yêu cầu báo giá thông minh (Client-side)
  function populateQuoteSelect() {
    const selectEl = document.getElementById("quote-product");
    if (!selectEl) return;

    const optionsHtml = [
      ...DATA.products.map(
        (p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`
      ),
      `<option value="Đặt chế tác đồ gỗ chạm / khảm ốc theo kích thước riêng">Đặt chế tác đồ gỗ chạm / khảm ốc theo kích thước riêng</option>`,
      `<option value="Nhập sỉ / Bán buôn Đũa gỗ & Quà tặng thủ công">Nhập sỉ / Bán buôn Đũa gỗ & Quà tặng thủ công</option>`
    ].join("");

    selectEl.innerHTML = optionsHtml;
  }

  function composeQuoteMessage() {
    const product = document.getElementById("quote-product")?.value || "Sản phẩm Đồ Gỗ Hùng Hồng";
    const orderType = document.getElementById("quote-type")?.value || "Mua lẻ / Gia đình";
    const name = document.getElementById("quote-name")?.value.trim() || "Quý khách hàng";
    const phone = document.getElementById("quote-phone")?.value.trim() || "(Chưa nhập SĐT)";
    const note = document.getElementById("quote-note")?.value.trim() || "Nhờ xưởng tư vấn mẫu mã, kích thước và báo giá chi tiết.";

    return [
      `[YÊU CẦU TƯ VẤN & BÁO GIÁ – ĐỒ GỖ HÙNG HỒNG]`,
      `• Khách hàng: ${name}`,
      `• Số điện thoại / Zalo: ${phone}`,
      `• Sản phẩm quan tâm: ${product}`,
      `• Nhu cầu đặt hàng: ${orderType}`,
      `• Ghi chú yêu cầu: ${note}`
    ].join("\n");
  }

  function updateQuotePreview() {
    const previewEl = document.getElementById("quote-preview-text");
    if (previewEl) {
      previewEl.textContent = composeQuoteMessage();
    }
  }

  function validateQuotePhone() {
    const nameEl = document.getElementById("quote-name");
    const phoneEl = document.getElementById("quote-phone");
    if (nameEl && !nameEl.value.trim()) {
      showToast("Vui lòng nhập tên của quý khách để xưởng tiện xưng hô tư vấn.");
      nameEl.focus();
      return false;
    }
    if (phoneEl && !phoneEl.value.trim()) {
      showToast("Vui lòng nhập số điện thoại / Zalo liên hệ của quý khách.");
      phoneEl.focus();
      return false;
    }
    return true;
  }

  function initQuoteForm() {
    populateQuoteSelect();
    updateQuotePreview();

    ["quote-product", "quote-type", "quote-name", "quote-phone", "quote-note"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", updateQuotePreview);
        el.addEventListener("change", updateQuotePreview);
      }
    });

    const btnZalo = document.getElementById("btn-quote-zalo");
    const btnEmail = document.getElementById("btn-quote-email");
    const btnCopy = document.getElementById("btn-quote-copy");

    if (btnZalo) {
      btnZalo.addEventListener("click", async () => {
        if (!validateQuotePhone()) return;
        const msg = composeQuoteMessage();
        await copyTextToClipboard(msg);
        showToast("Đã chép sẵn yêu cầu báo giá & đang mở Zalo Đồ Gỗ Hùng Hồng...");
        const zaloUrl = `https://zalo.me/0936419168?text=${encodeURIComponent(msg)}`;
        window.open(zaloUrl, "_blank", "noopener,noreferrer");
      });
    }

    if (btnEmail) {
      btnEmail.addEventListener("click", () => {
        if (!validateQuotePhone()) return;
        const product = document.getElementById("quote-product")?.value || "Sản phẩm";
        const subject = `Yêu cầu báo giá: ${product} - Đồ Gỗ Hùng Hồng`;
        const body = composeQuoteMessage();
        showToast("Đang mở ứng dụng Email tới duagohunghong@gmail.com...");
        window.location.href = `mailto:duagohunghong@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      });
    }

    if (btnCopy) {
      btnCopy.addEventListener("click", async () => {
        const msg = composeQuoteMessage();
        const ok = await copyTextToClipboard(msg);
        showToast(
          ok
            ? "Đã sao chép nội dung báo giá! Quý khách có thể dán gửi ngay qua Zalo hoặc SMS."
            : "Không thể tự động sao chép, vui lòng quét chọn nội dung ở khung xem trước."
        );
      });
    }
  }

  // 7. Điều hướng Sticky Menu, Mobile Drawer, Phím tắt & Nút cuộn đầu trang
  function initNavigationAndEvents() {
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Search input
    const searchInput = document.getElementById("product-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        currentSearch = e.target.value;
        renderProducts();
      });
    }

    // Đóng modal khi click ra nền ngoài
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          backdrop.classList.remove("open");
          restoreBodyScroll();
        }
      });
    });

    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLightbox();
      });
    }

    // Keyboard shortcuts: ESC, ArrowLeft, ArrowRight
    document.addEventListener("keydown", (e) => {
      const lbOpen = lb && lb.classList.contains("open");
      if (e.key === "Escape") {
        if (lbOpen) closeLightbox();
        closeProductModal();
        closeQuickContactModal();
      } else if (lbOpen && e.key === "ArrowRight") {
        nextLightbox();
      } else if (lbOpen && e.key === "ArrowLeft") {
        prevLightbox();
      }
    });

    // Scroll spy & Back-to-top button
    const scrollTopBtn = document.getElementById("btn-scroll-top");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener(
      "scroll",
      () => {
        const scrollY = window.scrollY;
        if (scrollTopBtn) {
          scrollTopBtn.classList.toggle("visible", scrollY > 420);
        }

        let currentId = "trang-chu";
        sections.forEach((sec) => {
          const top = sec.offsetTop - 130;
          if (scrollY >= top) {
            currentId = sec.getAttribute("id");
          }
        });

        navLinks.forEach((link) => {
          const href = link.getAttribute("href");
          link.classList.toggle("active", href === `#${currentId}`);
        });
      },
      { passive: true }
    );

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  // Khởi chạy toàn bộ ứng dụng khi DOM sẵn sàng
  document.addEventListener("DOMContentLoaded", () => {
    renderFilterTabs();
    renderProducts();
    renderGallery();
    renderFaqs();
    initQuoteForm();
    initNavigationAndEvents();
  });
})();
