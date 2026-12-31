/**
 * LOGIC TƯƠNG TÁC LADIPAGE & ĐỔ ĐƠN HÀNG VỀ GOOGLE SHEETS
 * Website: shoesbythao.online
 */
(function () {
  "use strict";

  const CFG = window.LADIPAGE_CONFIG || {};

  /* =========================================================================
   * 1. KHỞI TẠO PIXEL QUẢNG CÁO (TÙY CHỌN NẾU ĐIỀN TRONG CONFIG.JS)
   * ========================================================================= */
  function initPixels() {
    if (CFG.FACEBOOK_PIXEL_ID && !window.fbq) {
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", CFG.FACEBOOK_PIXEL_ID);
      window.fbq("track", "PageView");
      window.fbq("track", "ViewContent", {
        content_name: "Combo 2 Khay Đựng Bánh Kẹo Tết 2027",
        value: 159000,
        currency: "VND"
      });
    }
  }

  /* =========================================================================
   * 2. HIỂN THỊ TOAST THÔNG BÁO NHANH
   * ========================================================================= */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("sbtToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 3200);
  }

  /* =========================================================================
   * 3. GALLERY SLIDER 4 ẢNH + VUỐT CẢM ỨNG + LIGHTBOX PHÓNG TO
   * ========================================================================= */
  function initGallery() {
    const gallery = document.getElementById("GALLERY1");
    if (!gallery) return;

    const slides = Array.from(gallery.querySelectorAll(".ladi-gallery-view-item"));
    const thumbs = Array.from(gallery.querySelectorAll(".ladi-gallery-control-item"));
    const prevBtn = gallery.querySelector(".ladi-gallery-view-arrow-left");
    const nextBtn = gallery.querySelector(".ladi-gallery-view-arrow-right");
    const viewBox = gallery.querySelector(".ladi-gallery-view");

    const galleryImages = [
      "./assets/images/gallery-1.jpg",
      "./assets/images/gallery-2.jpg",
      "./assets/images/gallery-3.jpg",
      "./assets/images/gallery-4.jpg"
    ];

    let current = 0;
    let autoTimer = null;

    function goToSlide(idx) {
      current = (idx + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.classList.remove("selected", "next", "prev", "left", "right");
        if (i === current) s.classList.add("selected");
      });
      thumbs.forEach(function (t, i) {
        t.classList.toggle("selected", i === current);
      });
    }

    function startAuto() {
      stopAuto();
      autoTimer = setInterval(function () {
        goToSlide(current + 1);
      }, 4500);
    }

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        goToSlide(current - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        goToSlide(current + 1);
        startAuto();
      });
    }

    thumbs.forEach(function (thumb, idx) {
      thumb.addEventListener("click", function () {
        goToSlide(idx);
        startAuto();
      });
    });

    // Hỗ trợ vuốt trái/phải trên điện thoại
    let touchStartX = 0;
    let touchMoved = false;
    if (viewBox) {
      viewBox.addEventListener("touchstart", function (e) {
        stopAuto();
        touchMoved = false;
        touchStartX = e.touches[0].clientX;
      }, { passive: true });

      viewBox.addEventListener("touchmove", function () {
        touchMoved = true;
      }, { passive: true });

      viewBox.addEventListener("touchend", function (e) {
        const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
        if (Math.abs(dx) > 40) {
          goToSlide(dx < 0 ? current + 1 : current - 1);
        }
        startAuto();
      }, { passive: true });

      viewBox.addEventListener("click", function (e) {
        if (e.target.closest(".ladi-gallery-view-arrow")) return;
        if (!touchMoved) {
          openLightbox(galleryImages[current]);
        }
      });
    }

    goToSlide(0);
    startAuto();
  }

  /* =========================================================================
   * 4. LIGHTBOX PHÓNG TO ẢNH CHI TIẾT & ẢNH REVIEW
   * ========================================================================= */
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");

  function openLightbox(src) {
    if (!lightbox || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  function initLightboxTriggers() {
    if (lightbox) {
      lightbox.addEventListener("click", closeLightbox);
    }
    const zoomMap = {
      IMAGE17: "./assets/images/detail-dimension.jpg",
      IMAGE18: "./assets/images/detail-sub-1.jpg",
      IMAGE19: "./assets/images/detail-sub-2.jpg",
      IMAGE20: "./assets/images/review-1.jpg",
      IMAGE21: "./assets/images/review-2.jpg"
    };
    Object.keys(zoomMap).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("click", function () {
          openLightbox(zoomMap[id]);
        });
      }
    });
  }

  /* =========================================================================
   * 5. BỘ ĐẾM NGƯỢC FLASH SALE (#COUNTDOWN1)
   * ========================================================================= */
  function initCountdown() {
    const dayEl = document.querySelector("#COUNTDOWN_ITEM1 span");
    const hourEl = document.querySelector("#COUNTDOWN_ITEM2 span");
    const minEl = document.querySelector("#COUNTDOWN_ITEM3 span");
    const secEl = document.querySelector("#COUNTDOWN_ITEM4 span");
    if (!hourEl || !minEl || !secEl) return;

    const durationMs = (Number(CFG.COUNTDOWN_MINUTES) || 720) * 60 * 1000;
    const storageKey = "sbt_flash_sale_deadline";
    let deadline = Number(localStorage.getItem(storageKey) || 0);
    const now = Date.now();

    if (!deadline || deadline <= now + 60000) {
      deadline = now + durationMs;
      try { localStorage.setItem(storageKey, String(deadline)); } catch (e) {}
    }

    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function tick() {
      let diff = deadline - Date.now();
      if (diff <= 0) {
        deadline = Date.now() + durationMs;
        try { localStorage.setItem(storageKey, String(deadline)); } catch (e) {}
        diff = durationMs;
      }
      const totalSec = Math.floor(diff / 1000);
      const d = Math.floor(totalSec / 86400);
      const h = Math.floor((totalSec % 86400) / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;

      if (dayEl) dayEl.textContent = pad(d);
      hourEl.textContent = pad(h);
      minEl.textContent = pad(m);
      secEl.textContent = pad(s);
    }

    tick();
    setInterval(tick, 1000);
  }

  /* =========================================================================
   * 6. NÚT "MUA NGAY", CHỌN NHANH COMBO & LIÊN HỆ HOTLINE / MESSENGER
   * ========================================================================= */
  function scrollToOrderForm(preselectPackage) {
    const section5 = document.getElementById("SECTION5");
    if (!section5) return;

    if (preselectPackage) {
      document.querySelectorAll('select[name="form_item15"]').forEach(function (sel) {
        sel.value = preselectPackage;
        sel.setAttribute("data-selected", preselectPackage);
      });
      showToast("Đã chọn: " + preselectPackage);
    }

    const headerHeight = 60;
    const topPos = section5.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    window.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });

    setTimeout(function () {
      const firstInput = document.querySelector('#FORM4 input[name="name"]');
      if (firstInput) firstInput.focus({ preventScroll: true });
    }, 550);

    if (window.fbq) {
      window.fbq("track", "InitiateCheckout");
    }
  }

  function initButtonsAndLinks() {
    ["BUTTON2", "BUTTON4"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          scrollToOrderForm();
        });
      }
    });

    // Bấm vào khung giá Combo 2 khay hoặc Combo 4 khay để chọn nhanh gói và cuộn xuống form
    const box2 = document.getElementById("BOX2");
    if (box2) {
      box2.addEventListener("click", function () {
        scrollToOrderForm("Combo 2 khay 159k");
      });
    }
    const box20 = document.getElementById("BOX20");
    if (box20) {
      box20.addEventListener("click", function () {
        scrollToOrderForm("Combo 4 khay 299k Miễn ship");
      });
    }

    // Cập nhật số Hotline & nút Messenger từ config.js
    if (CFG.HOTLINE) {
      const cleanTel = "tel:" + CFG.HOTLINE.replace(/\s+/g, "");
      const hlLink = document.getElementById("HEADLINE35");
      const floatTel = document.getElementById("GROUP27");
      if (hlLink) hlLink.setAttribute("href", cleanTel);
      if (floatTel) floatTel.setAttribute("href", cleanTel);
    }

    const msgBtn = document.getElementById("SHAPE30");
    if (msgBtn) {
      msgBtn.addEventListener("click", function () {
        const targetUrl = CFG.MESSENGER_URL || CFG.ZALO_URL || ("tel:" + (CFG.HOTLINE || "0384760824"));
        window.open(targetUrl, "_blank", "noopener");
      });
    }
  }

  /* =========================================================================
   * 7. ĐỊA CHỈ HÀNH CHÍNH VIỆT NAM 3 CẤP (TỈNH -> QUẬN -> PHƯỜNG)
   * ========================================================================= */
  function initVietnamLocations() {
    const vnData = window.LadiLocation && window.LadiLocation["VN"] && window.LadiLocation["VN"].data;
    if (!vnData) return;

    document.querySelectorAll("form.ladi-form").forEach(function (form) {
      const stateSel = form.querySelector('select[name="state"]');
      const districtSel = form.querySelector('select[name="district"]');
      const wardSel = form.querySelector('select[name="ward"]');

      // Đổi màu chữ select khi có giá trị
      form.querySelectorAll("select.ladi-form-control").forEach(function (sel) {
        sel.addEventListener("change", function () {
          sel.setAttribute("data-selected", sel.value || "");
          const wrap = sel.closest(".ladi-form-item-container");
          if (wrap) wrap.classList.remove("field-error");
        });
      });

      form.querySelectorAll("input.ladi-form-control").forEach(function (inp) {
        inp.addEventListener("input", function () {
          const wrap = inp.closest(".ladi-form-item-container");
          if (wrap) wrap.classList.remove("field-error");
        });
      });

      if (!stateSel || !districtSel || !wardSel) return;

      stateSel.addEventListener("change", function () {
        const stateId = (stateSel.value || "").split(":")[0];
        districtSel.innerHTML = '<option value="">Quận/huyện</option>';
        districtSel.setAttribute("data-selected", "");
        wardSel.innerHTML = '<option value="">Phường/xã</option>';
        wardSel.setAttribute("data-selected", "");

        if (stateId && vnData[stateId] && vnData[stateId].data) {
          const districts = Object.values(vnData[stateId].data).sort(function (a, b) {
            return a.name.localeCompare(b.name, "vi");
          });
          districts.forEach(function (d) {
            const opt = document.createElement("option");
            opt.value = d.id + ":" + d.name;
            opt.textContent = d.name;
            districtSel.appendChild(opt);
          });
        }
      });

      districtSel.addEventListener("change", function () {
        const stateId = (stateSel.value || "").split(":")[0];
        const districtId = (districtSel.value || "").split(":")[0];
        wardSel.innerHTML = '<option value="">Phường/xã</option>';
        wardSel.setAttribute("data-selected", "");

        if (
          stateId &&
          districtId &&
          vnData[stateId] &&
          vnData[stateId].data &&
          vnData[stateId].data[districtId] &&
          vnData[stateId].data[districtId].data
        ) {
          const wards = Object.values(vnData[stateId].data[districtId].data).sort(function (a, b) {
            return a.name.localeCompare(b.name, "vi");
          });
          wards.forEach(function (w) {
            const opt = document.createElement("option");
            opt.value = w.id + ":" + w.name;
            opt.textContent = w.name;
            wardSel.appendChild(opt);
          });
        }
      });
    });
  }

  /* =========================================================================
   * 8. XỬ LÝ ĐẶT HÀNG & GỬI DỮ LIỆU VỀ GOOGLE SHEETS
   * ========================================================================= */
  function extractCleanLabel(val) {
    if (!val) return "";
    const idx = val.indexOf(":");
    return idx >= 0 ? val.slice(idx + 1).trim() : val.trim();
  }

  function normalizePhone(raw) {
    let p = (raw || "").replace(/[\s.\-()]/g, "");
    if (p.startsWith("+84")) p = "0" + p.slice(3);
    else if (p.startsWith("84") && p.length === 11) p = "0" + p.slice(2);
    return p;
  }

  function isValidVNPhone(phone) {
    return /^0(3|5|7|8|9)[0-9]{8}$/.test(phone);
  }

  function generateOrderId() {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(1000 + Math.random() * 9000);
    return "DH" + mm + dd + "-" + rand;
  }

  function getUtmInfo() {
    const params = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid", "ttclid"];
    const found = [];
    keys.forEach(function (k) {
      if (params.get(k)) found.push(k + "=" + params.get(k));
    });
    return found.join("&") || "Trực tiếp";
  }

  function markError(el, message) {
    if (el) {
      const wrap = el.closest(".ladi-form-item-container");
      if (wrap) wrap.classList.add("field-error");
      el.focus();
    }
    showToast(message);
  }

  async function sendToGoogleSheet(payload) {
    // Lưu bản dự phòng cục bộ trên trình duyệt
    try {
      const history = JSON.parse(localStorage.getItem("sbt_orders_history") || "[]");
      history.unshift({ ...payload, savedAt: new Date().toISOString() });
      localStorage.setItem("sbt_orders_history", JSON.stringify(history.slice(0, 50)));
    } catch (e) {}

    const scriptUrl = (CFG.GOOGLE_SCRIPT_URL || "").trim();
    if (!scriptUrl) {
      console.warn("[shoesbythao.online] Chưa cấu hình GOOGLE_SCRIPT_URL trong config.js. Đơn hàng đã lưu tạm tại localStorage:", payload);
      return { ok: true, mode: "local_demo" };
    }

    try {
      // Dùng text/plain để không bị lỗi CORS Preflight khi gọi tới Google Apps Script
      const res = await fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      if (res.ok || res.type === "opaque") {
        return { ok: true, mode: "sheet" };
      }
    } catch (err) {
      // Fallback sang mode no-cors đảm bảo request luôn tới được Apps Script
      try {
        await fetch(scriptUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
        return { ok: true, mode: "sheet_nocors" };
      } catch (err2) {
        console.error("Lỗi kết nối Google Sheet:", err2);
        return { ok: false, error: err2 };
      }
    }
    return { ok: true };
  }

  function showThankYouModal(order) {
    const modal = document.getElementById("thankyouModal");
    const box = document.getElementById("orderSummaryBox");
    if (!modal || !box) return;

    const rows = [
      ["Mã đơn hàng:", order.orderId, false],
      ["Khách hàng:", order.name, false],
      ["Số điện thoại:", order.phone, false],
      ["Sản phẩm:", order.quantity, false],
      ["Màu sắc:", order.color, false],
      ["Giao tới:", order.fullAddress, false],
      ["Thanh toán:", order.estimatedPrice, true]
    ];

    box.innerHTML = "";
    rows.forEach(function ([label, val, isHighlight]) {
      const row = document.createElement("div");
      row.className = "sbt-order-row";
      const lbl = document.createElement("span");
      lbl.className = "sbt-order-label";
      lbl.textContent = label;
      const v = document.createElement("span");
      v.className = "sbt-order-val" + (isHighlight ? " highlight" : "");
      v.textContent = val;
      row.appendChild(lbl);
      row.appendChild(v);
      box.appendChild(row);
    });

    modal.classList.add("open");
  }

  function initOrderForms() {
    const modal = document.getElementById("thankyouModal");
    ["closeThankyouBtn", "doneThankyouBtn"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn && modal) {
        btn.addEventListener("click", function () {
          modal.classList.remove("open");
        });
      }
    });
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) modal.classList.remove("open");
      });
    }

    const formPairs = [
      { formWrapId: "FORM4", btnId: "BUTTON7", btnTextId: "BUTTON_TEXT7" },
      { formWrapId: "FORM3", btnId: "BUTTON6", btnTextId: "BUTTON_TEXT6" }
    ];

    formPairs.forEach(function (pair) {
      const wrap = document.getElementById(pair.formWrapId);
      if (!wrap) return;
      const form = wrap.querySelector("form.ladi-form");
      const btn = document.getElementById(pair.btnId);
      const btnText = document.querySelector("#" + pair.btnTextId + " .ladi-headline");
      if (!form) return;

      let submitting = false;

      async function handleOrderSubmit(e) {
        if (e) e.preventDefault();
        if (submitting) return;

        const nameInp = form.querySelector('input[name="name"]');
        const phoneInp = form.querySelector('input[name="phone"]');
        const addrInp = form.querySelector('input[name="address"]');
        const stateSel = form.querySelector('select[name="state"]');
        const districtSel = form.querySelector('select[name="district"]');
        const wardSel = form.querySelector('select[name="ward"]');
        const colorSel = form.querySelector('select[name="form_item14"]');
        const qtySel = form.querySelector('select[name="form_item15"]');

        const name = (nameInp?.value || "").trim();
        const phone = normalizePhone(phoneInp?.value || "");
        const address = (addrInp?.value || "").trim();
        const province = extractCleanLabel(stateSel?.value || "");
        const district = extractCleanLabel(districtSel?.value || "");
        const ward = extractCleanLabel(wardSel?.value || "");
        const color = (colorSel?.value || "").trim();
        const quantity = (qtySel?.value || "").trim();

        if (!name) return markError(nameInp, "Vui lòng nhập Họ và Tên của bạn!");
        if (!phone || !isValidVNPhone(phone)) {
          return markError(phoneInp, "Vui lòng nhập đúng Số điện thoại 10 số (VD: 098xxxxxxx)!");
        }
        if (!address) return markError(addrInp, "Vui lòng nhập Địa chỉ nhận hàng (Số nhà / Thôn xóm)!");
        if (!province) return markError(stateSel, "Vui lòng chọn Tỉnh/thành phố!");
        if (!district) return markError(districtSel, "Vui lòng chọn Quận/huyện!");
        if (wardSel && wardSel.options.length > 1 && !ward) {
          return markError(wardSel, "Vui lòng chọn Phường/xã!");
        }
        if (!quantity) return markError(qtySel, "Vui lòng chọn Số lượng (Combo 2 khay hoặc Combo 4 khay)!");
        if (!color) return markError(colorSel, "Vui lòng chọn Màu sắc khay bánh kẹo bạn thích!");

        const isCombo4 = quantity.indexOf("299") >= 0 || quantity.indexOf("4") >= 0;
        const numericValue = isCombo4 ? 299000 : 159000;
        const estimatedPrice = isCombo4 ? "299.000đ (Miễn phí ship)" : "159.000đ (Kiểm tra hàng trước khi trả)";
        const fullAddress = [address, ward, district, province].filter(Boolean).join(", ");

        const orderPayload = {
          orderId: generateOrderId(),
          name: name,
          phone: phone,
          address: address,
          ward: ward,
          district: district,
          province: province,
          fullAddress: fullAddress,
          color: color,
          quantity: quantity,
          estimatedPrice: estimatedPrice,
          numericValue: numericValue,
          utm: getUtmInfo(),
          pageUrl: window.location.href
        };

        submitting = true;
        const originalBtnLabel = btnText ? btnText.textContent : "Mua ngay";
        if (btn) btn.querySelector(".ladi-button")?.classList.add("is-submitting");
        if (btnText) btnText.textContent = "ĐANG GỬI...";

        await sendToGoogleSheet(orderPayload);

        // Bắn sự kiện chuyển đổi Purchase cho Facebook / TikTok Ads
        if (window.fbq) {
          window.fbq("track", "Purchase", {
            value: numericValue,
            currency: "VND",
            content_name: quantity + " - " + color
          });
        }
        if (window.ttq && typeof window.ttq.track === "function") {
          window.ttq.track("CompletePayment", {
            value: numericValue,
            currency: "VND"
          });
        }

        submitting = false;
        if (btn) btn.querySelector(".ladi-button")?.classList.remove("is-submitting");
        if (btnText) btnText.textContent = originalBtnLabel;

        // Reset form sau khi đặt thành công
        form.reset();
        form.querySelectorAll("select.ladi-form-control").forEach(function (s) {
          s.setAttribute("data-selected", "");
        });

        showThankYouModal(orderPayload);
      }

      form.addEventListener("submit", handleOrderSubmit);
      if (btn) {
        btn.addEventListener("click", handleOrderSubmit);
      }
    });
  }

  /* =========================================================================
   * 9. HIỆU ỨNG THÔNG BÁO ĐƠN HÀNG MỚI (#NOTIFY1)
   * ========================================================================= */
  function initSalesNotify() {
    if (CFG.ENABLE_SALES_NOTIFY === false) return;
    const notifyEl = document.getElementById("NOTIFY1");
    const orders = CFG.RECENT_ORDERS;
    if (!notifyEl || !Array.isArray(orders) || orders.length === 0) return;

    notifyEl.classList.remove("ladi-hidden");
    const inner = notifyEl.querySelector(".ladi-notify");
    if (inner) inner.classList.remove("ladi-hidden");

    const titleEl = notifyEl.querySelector(".ladi-notify-title");
    const contentEl = notifyEl.querySelector(".ladi-notify-content");
    const timeEl = notifyEl.querySelector(".ladi-notify-time");

    let idx = 0;
    function showNext() {
      const item = orders[idx % orders.length];
      idx++;
      if (titleEl) titleEl.textContent = item.name;
      if (contentEl) contentEl.textContent = item.action;
      if (timeEl) timeEl.textContent = item.time;

      notifyEl.classList.add("notify-visible");
      setTimeout(function () {
        notifyEl.classList.remove("notify-visible");
      }, 4500);
    }

    setTimeout(function () {
      showNext();
      setInterval(showNext, Number(CFG.NOTIFY_INTERVAL_MS) || 9500);
    }, 3500);
  }

  /* =========================================================================
   * KHỞI CHẠY KHI TRANG TẢI XONG
   * ========================================================================= */
  document.addEventListener("DOMContentLoaded", function () {
    initPixels();
    initGallery();
    initLightboxTriggers();
    initCountdown();
    initButtonsAndLinks();
    initVietnamLocations();
    initOrderForms();
    initSalesNotify();

    // Nếu mở trang kèm tham số ?order=1 hoặc #dat-hang thì tự cuộn tới form điền thông tin
    if (window.location.hash === "#dat-hang" || new URLSearchParams(window.location.search).get("order") === "1") {
      setTimeout(function () {
        scrollToOrderForm();
      }, 300);
    }
  });
})();
