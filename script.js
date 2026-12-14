/* ========================================================================
   ALIXA — Dynamic Website Engine
   Note: Business owners do NOT need to edit this file.
   Edit config.js for business info and products.js for products.
   ======================================================================== */

(function () {
    "use strict";

    // ==========================================
    // SAFE DEFAULTS & FALLBACKS
    // ==========================================
    const config = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : {};
    const rawProducts = typeof products !== "undefined" && Array.isArray(products) ? products : [];

    // Crisp SVG placeholder shown automatically if a product image file is missing
    const FALLBACK_PRODUCT_IMAGE =
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
            '<rect width="800" height="600" fill="#F4F2EE"/>' +
            '<rect x="330" y="210" width="140" height="120" rx="14" fill="none" stroke="#C4BFB6" stroke-width="6"/>' +
            '<circle cx="372" cy="252" r="12" fill="#C4BFB6"/>' +
            '<path d="M342 312 L386 272 L416 298 L436 280 L458 312 Z" fill="#C4BFB6"/>' +
            '<text x="400" y="375" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="600" fill="#8C857B">Image Preview Unavailable</text>' +
            '</svg>'
        );

    const FALLBACK_LOGO_IMAGE =
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">' +
            '<rect width="100" height="100" rx="18" fill="#09090B"/>' +
            '<circle cx="50" cy="40" r="16" fill="#EAB308"/>' +
            '<path d="M28 74 L50 48 L72 74 Z" fill="#FFFFFF"/>' +
            '</svg>'
        );

    // ==========================================
    // APPLICATION STATE
    // ==========================================
    const state = {
        statusFilter: "all",
        categoryFilter: "all",
        searchQuery: "",
        activeModalProductId: null,
        lastFocusedElement: null
    };

    // ==========================================
    // TOAST NOTIFICATIONS
    // ==========================================
    function showToast(message, type) {
        const container = document.getElementById("toast-container");
        if (!container || !message) return;

        const toast = document.createElement("div");
        const variant = type === "error" ? "is-error" : type === "success" ? "is-success" : "is-info";
        toast.className = "toast " + variant;
        toast.setAttribute("role", type === "error" ? "alert" : "status");

        const textSpan = document.createElement("span");
        textSpan.textContent = message;

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "toast-close";
        closeBtn.setAttribute("aria-label", "Dismiss notification");
        closeBtn.innerHTML = "&times;";

        let timerId = null;
        function dismiss() {
            if (timerId) clearTimeout(timerId);
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        }

        closeBtn.addEventListener("click", dismiss);
        toast.appendChild(textSpan);
        toast.appendChild(closeBtn);
        container.appendChild(toast);

        timerId = setTimeout(dismiss, 4200);
    }

    // ==========================================
    // UTILITY HELPERS
    // ==========================================
    function escapeHtml(value) {
        if (value === null || value === undefined) return "";
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function normalizeStatus(rawStatus) {
        const cleaned = String(rawStatus || "available").trim().toLowerCase().replace(/\s+/g, "-");
        if (cleaned === "out-of-stock" || cleaned === "outofstock") return "out-of-stock";
        if (cleaned === "coming-soon" || cleaned === "comingsoon") return "coming-soon";
        return "available";
    }

    function normalizeProduct(item, index) {
        const rawStatusStr = String(item.status || "available").trim().toLowerCase().replace(/\s+/g, "-");
        const isNewFromStatus = rawStatusStr === "new-arrival" || rawStatusStr === "newarrival";
        const badgeText = item.badge ? String(item.badge).trim() : "";
        const isNewFromBadge = badgeText.toLowerCase() === "new arrival";

        return {
            id: item.id !== undefined ? item.id : index + 1,
            name: String(item.name || "Untitled Product").trim(),
            description: String(item.description || "No description provided.").trim(),
            price: Number(item.price),
            category: String(item.category || "General").trim(),
            image: String(item.image || "").trim() || FALLBACK_PRODUCT_IMAGE,
            status: isNewFromStatus ? "available" : normalizeStatus(item.status),
            featured: Boolean(item.featured),
            newArrival: Boolean(item.newArrival) || isNewFromStatus || isNewFromBadge,
            badge: isNewFromBadge ? "" : badgeText
        };
    }

    const catalog = rawProducts.map(normalizeProduct);

    function formatPrice(price) {
        const symbol = config.currencySymbol !== undefined ? config.currencySymbol : "₹";
        if (Number.isNaN(price)) return symbol + "0";
        return symbol + price.toLocaleString(undefined, { maximumFractionDigits: 2 });
    }

    function getWhatsAppDigits() {
        return String(config.whatsappNumber || "").replace(/\D/g, "");
    }

    function buildWhatsAppUrl(message) {
        const rawNumber = getWhatsAppDigits();
        if (!rawNumber) return "";
        return "https://wa.me/" + rawNumber + "?text=" + encodeURIComponent(message);
    }

    function getProductWhatsAppMessage(product) {
        if (product.status === "out-of-stock") {
            return "Hello, I am interested in " + product.name + " (currently Out of Stock). Please notify me when it is available again.";
        }
        if (product.status === "coming-soon") {
            return "Hello, I am interested in " + product.name + " (Coming Soon). Please share launch details.";
        }
        return "Hello, I am interested in " + product.name + ". Please share more details.";
    }

    function getStatusMeta(status) {
        switch (status) {
            case "out-of-stock":
                return {
                    label: "Out of Stock",
                    badgeClass: "badge-out-of-stock",
                    actionLabel: "Notify / Enquire",
                    actionClass: "btn-notify",
                    modalNote: "This item is currently out of stock. Direct purchase is disabled, but you can request a restock alert via WhatsApp."
                };
            case "coming-soon":
                return {
                    label: "Coming Soon",
                    badgeClass: "badge-coming-soon",
                    actionLabel: "Enquire About Launch",
                    actionClass: "btn-launch",
                    modalNote: "Launching soon. Message us on WhatsApp to ask about the release date or pre-order availability."
                };
            default:
                return {
                    label: "Available",
                    badgeClass: "badge-available",
                    actionLabel: "Enquire on WhatsApp",
                    actionClass: "btn-whatsapp",
                    modalNote: "Currently in stock and available for enquiry. Message us directly on WhatsApp for pricing or ordering."
                };
        }
    }

    function getCategories() {
        const counts = new Map();
        catalog.forEach(function (product) {
            counts.set(product.category, (counts.get(product.category) || 0) + 1);
        });
        return Array.from(counts.entries()).map(function (entry) {
            return { name: entry[0], count: entry[1] };
        });
    }

    function attachImageFallback(imgElement, fallbackSrc, onFallbackApplied) {
        if (!imgElement) return;
        let triedJpgSibling = false;

        function handleError() {
            const currentSrc = imgElement.getAttribute("src") || "";
            if (!triedJpgSibling && /\.webp(\?.*)?$/i.test(currentSrc)) {
                triedJpgSibling = true;
                imgElement.src = currentSrc.replace(/\.webp(\?.*)?$/i, ".jpg$1");
                return;
            }
            imgElement.removeEventListener("error", handleError);
            imgElement.src = fallbackSrc;
            imgElement.setAttribute("data-fallback-applied", "true");
            if (typeof onFallbackApplied === "function") {
                onFallbackApplied();
            }
        }

        imgElement.addEventListener("error", handleError);
    }

    // ==========================================
    // THEME & BUSINESS CONFIG HYDRATION
    // ==========================================
    function applyThemeColors() {
        const colors = config.themeColors || {};
        const root = document.documentElement;
        if (colors.primary) root.style.setProperty("--light-primary", colors.primary);
        if (colors.primaryDark) root.style.setProperty("--light-primary-dark", colors.primaryDark);
        if (colors.ink) root.style.setProperty("--light-ink", colors.ink);
        if (colors.background) root.style.setProperty("--light-bg", colors.background);
        if (colors.surface) root.style.setProperty("--light-surface", colors.surface);
    }

    function initThemeToggle() {
        const btn = document.getElementById("theme-toggle-btn");
        const root = document.documentElement;

        function getActiveTheme() {
            return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
        }

        function syncButton(theme) {
            if (!btn) return;
            const isDark = theme === "dark";
            btn.setAttribute("aria-pressed", String(isDark));
            btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
            btn.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
        }

        syncButton(getActiveTheme());

        if (btn) {
            btn.addEventListener("click", function () {
                const next = getActiveTheme() === "dark" ? "light" : "dark";
                root.setAttribute("data-theme", next);
                try {
                    localStorage.setItem("alixa-theme", next);
                } catch (e) {}
                syncButton(next);
                showToast(next === "dark" ? "Dark theme enabled." : "Light theme enabled.", "info");
            });
        }
    }

    function renderBusinessConfig() {
        const businessName = config.businessName || "ALIXA";
        const tagline = config.tagline || "Product Showcase";

        document.title = businessName + " — " + tagline;

        // Browser Favicon
        const faviconEl = document.getElementById("site-favicon");
        if (faviconEl && (config.faviconImage || config.logoImage)) {
            faviconEl.href = config.faviconImage || config.logoImage;
        }

        // Brand Header Icon & Footer Overall Logo
        const brandLogo = document.getElementById("brand-logo");
        if (brandLogo) {
            brandLogo.src = config.logoImage || FALLBACK_LOGO_IMAGE;
            brandLogo.alt = businessName + " emblem logo";
            attachImageFallback(brandLogo, FALLBACK_LOGO_IMAGE);
        }

        const footerLogo = document.getElementById("footer-logo");
        const footerLogoWebp = document.getElementById("footer-logo-webp");
        if (footerLogo) {
            const fullLogoPath = config.fullLogoImage || config.logoImage || FALLBACK_LOGO_IMAGE;
            if (footerLogoWebp && /\.webp$/i.test(fullLogoPath)) {
                footerLogoWebp.srcset = fullLogoPath;
                footerLogo.src = fullLogoPath.replace(/\.webp$/i, ".jpg");
            } else {
                if (footerLogoWebp) footerLogoWebp.removeAttribute("srcset");
                footerLogo.src = fullLogoPath;
            }
            footerLogo.alt = businessName + " full brand logo";
            attachImageFallback(footerLogo, FALLBACK_LOGO_IMAGE);
        }

        setText("brand-name", businessName);
        setText("brand-tagline", tagline);
        setText("footer-brand-name", businessName);
        setText("footer-tagline", tagline);

        // Hero Wordmark Showcase (if owner changes businessName from ALIXA, animate custom letters)
        const waveContainer = document.getElementById("alixa-wave");
        if (waveContainer) {
            waveContainer.setAttribute("aria-label", businessName);
            if (businessName.trim().toUpperCase() !== "ALIXA") {
                waveContainer.innerHTML = Array.from(businessName.trim())
                    .map(function (ch, idx) {
                        if (ch === " ") return '<span style="width:14px"></span>';
                        return '<span class="alixa-letter alixa-wave-text-char" style="--i:' + idx + ';">' + escapeHtml(ch) + '</span>';
                    })
                    .join("");
            }
        }

        setText("hero-eyebrow", businessName + " • Premium Mobile Accessories");
        setText("hero-headline", config.heroHeadline || "Power. Connect. Perform.");
        setText("hero-subheadline", config.heroSubheadline || "Explore our latest collection and check live availability.");
        setText("hero-cta-text", config.heroButtonText || "Explore Products");

        renderHeroStats();

        // About Section
        setText("about-title", "Why Choose " + businessName);
        setText("about-description", config.businessDescription || "");

        const highlightsEl = document.getElementById("about-highlights");
        if (highlightsEl && Array.isArray(config.highlights)) {
            highlightsEl.innerHTML = config.highlights
                .map(function (item, idx) {
                    return (
                        '<article class="value-card">' +
                        '  <span class="value-index" aria-hidden="true">0' + (idx + 1) + '</span>' +
                        '  <div>' +
                        '    <h3>' + escapeHtml(item.title) + '</h3>' +
                        '    <p>' + escapeHtml(item.text) + '</p>' +
                        '  </div>' +
                        '</article>'
                    );
                })
                .join("");
        }

        // Contact Section
        const phone = config.phone || "";
        const secondaryPhone = config.secondaryPhone || "";
        const email = config.email || "";
        const address = config.address || "";
        const hours = config.businessHours || "";

        setText("contact-phone", phone);
        const phoneLink = document.getElementById("contact-phone-link");
        if (phoneLink) phoneLink.href = "tel:" + phone.replace(/[^\d+]/g, "");

        const secPhoneLink = document.getElementById("contact-phone-secondary-link");
        if (secPhoneLink) {
            if (secondaryPhone) {
                secPhoneLink.hidden = false;
                secPhoneLink.href = "tel:" + secondaryPhone.replace(/[^\d+]/g, "");
                setText("contact-phone-secondary", secondaryPhone);
            } else {
                secPhoneLink.hidden = true;
            }
        }

        setText("contact-email", email);
        const emailLink = document.getElementById("contact-email-link");
        if (emailLink) emailLink.href = "mailto:" + email;

        setText("contact-address", address);
        setText("contact-hours", hours);

        const generalWaUrl = buildWhatsAppUrl("Hello " + businessName + "! I would like to know more about your products.");
        const contactWaLink = document.getElementById("contact-whatsapp-link");
        const contactPanelWa = document.getElementById("contact-panel-whatsapp");
        [contactWaLink, contactPanelWa].forEach(function (linkEl) {
            if (!linkEl) return;
            linkEl.href = generalWaUrl || "#contact";
            linkEl.setAttribute("data-wa-enquiry", businessName);
        });

        if (config.phone) {
            setText("contact-whatsapp-text", "Message " + config.phone);
        }

        // Footer contact (clickable links) & automatic current copyright year
        const footerPhoneEl = document.getElementById("footer-phone");
        if (footerPhoneEl) {
            let phoneHtml = "";
            if (phone) {
                phoneHtml += '<a href="tel:' + escapeHtml(phone.replace(/[^\d+]/g, "")) + '">' + escapeHtml(phone) + '</a>';
            }
            if (secondaryPhone) {
                phoneHtml += (phoneHtml ? " / " : "") + '<a href="tel:' + escapeHtml(secondaryPhone.replace(/[^\d+]/g, "")) + '">' + escapeHtml(secondaryPhone) + '</a>';
            }
            footerPhoneEl.innerHTML = phoneHtml;
        }

        const footerEmailEl = document.getElementById("footer-email");
        if (footerEmailEl && email) {
            footerEmailEl.innerHTML = '<a href="mailto:' + escapeHtml(email) + '">' + escapeHtml(email) + '</a>';
        }

        setText("footer-address", address);

        const currentYear = new Date().getFullYear();
        const suffix = config.copyrightSuffix
            ? config.copyrightSuffix
            : (config.copyrightText
                ? String(config.copyrightText).replace(/^©\s*\d{4}\s*/i, "")
                : businessName + ". All rights reserved.");
        setText("footer-copyright", "© " + currentYear + " " + suffix);

        renderSocialLinks();
    }

    function setText(id, text) {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    }

    function renderHeroStats() {
        const statsEl = document.getElementById("hero-stats");
        if (!statsEl) return;

        const availableCount = catalog.filter(function (p) { return p.status === "available"; }).length;
        const categoryCount = getCategories().length;
        const comingSoonCount = catalog.filter(function (p) { return p.status === "coming-soon"; }).length;

        statsEl.innerHTML =
            '<div class="hero-stat-item">' +
            '  <span class="hero-stat-value">' + catalog.length + '</span>' +
            '  <span class="hero-stat-label">Curated Products</span>' +
            '</div>' +
            '<div class="hero-stat-item">' +
            '  <span class="hero-stat-value">' + availableCount + '</span>' +
            '  <span class="hero-stat-label">Ready to Enquire</span>' +
            '</div>' +
            '<div class="hero-stat-item">' +
            '  <span class="hero-stat-value">' + categoryCount + '</span>' +
            '  <span class="hero-stat-label">Categories</span>' +
            '</div>' +
            (comingSoonCount > 0
                ? '<div class="hero-stat-item">' +
                  '  <span class="hero-stat-value">' + comingSoonCount + '</span>' +
                  '  <span class="hero-stat-label">Launching Soon</span>' +
                  '</div>'
                : "");
    }

    function renderSocialLinks() {
        const links = [];
        if (config.instagramUrl) {
            links.push({
                name: "Instagram",
                url: config.instagramUrl,
                icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>'
            });
        }
        if (config.facebookUrl) {
            links.push({
                name: "Facebook",
                url: config.facebookUrl,
                icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>'
            });
        }

        const contactSocialRow = document.getElementById("contact-social-row");
        const contactSocialEl = document.getElementById("contact-social-links");
        const footerSocialEl = document.getElementById("footer-social-links");

        if (links.length === 0) {
            if (contactSocialRow) contactSocialRow.hidden = true;
            if (footerSocialEl) footerSocialEl.innerHTML = '<span style="font-size:0.86rem;color:rgba(255,255,255,0.75);">Direct enquiry via WhatsApp &amp; Email</span>';
            return;
        }

        if (contactSocialRow) contactSocialRow.hidden = false;

        if (contactSocialEl) {
            contactSocialEl.innerHTML = links
                .map(function (item) {
                    return (
                        '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer" class="social-pill">' +
                        item.icon +
                        '<span>' + escapeHtml(item.name) + '</span>' +
                        '</a>'
                    );
                })
                .join("");
        }

        if (footerSocialEl) {
            footerSocialEl.innerHTML = links
                .map(function (item) {
                    return (
                        '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer" class="footer-social-btn" aria-label="' + escapeHtml(item.name) + '" title="' + escapeHtml(item.name) + '">' +
                        item.icon +
                        '</a>'
                    );
                })
                .join("");
        }
    }

    // ==========================================
    // BADGES & PRODUCT CARD RENDERING
    // ==========================================
    function buildBadgesHtml(product) {
        const statusMeta = getStatusMeta(product.status);
        const statusBadge =
            '<span class="badge ' + statusMeta.badgeClass + '">' +
            '  <span class="badge-dot" aria-hidden="true"></span>' +
            escapeHtml(statusMeta.label) +
            '</span>';

        const extraBadges = [];
        if (product.featured) {
            extraBadges.push('<span class="badge badge-featured">★ Featured</span>');
        }
        if (product.newArrival) {
            extraBadges.push('<span class="badge badge-new-arrival">New Arrival</span>');
        }
        if (product.badge) {
            extraBadges.push('<span class="badge badge-custom">' + escapeHtml(product.badge) + '</span>');
        }

        return {
            statusBadge: statusBadge,
            extraBadgesHtml: extraBadges.join("")
        };
    }

    function createProductCardElement(product, useLazyLoad) {
        const statusMeta = getStatusMeta(product.status);
        const badges = buildBadgesHtml(product);
        const waUrl = buildWhatsAppUrl(getProductWhatsAppMessage(product));
        const altText = product.name + " — " + product.category + " product photo";

        const card = document.createElement("article");
        card.className = "product-card";
        if (product.featured) card.classList.add("is-featured");
        if (product.status === "out-of-stock") card.classList.add("is-out-of-stock");

        card.innerHTML =
            '<div class="product-card-media" data-view-id="' + escapeHtml(product.id) + '" role="button" tabindex="0" aria-label="View details for ' + escapeHtml(product.name) + '">' +
            '  <div class="card-badges">' + badges.statusBadge + badges.extraBadgesHtml + '</div>' +
            '  <img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(altText) + '" class="product-card-img" width="800" height="600"' + (useLazyLoad ? ' loading="lazy"' : '') + '>' +
            '</div>' +
            '<div class="product-card-body">' +
            '  <div class="product-card-meta">' +
            '    <span class="product-category">' + escapeHtml(product.category) + '</span>' +
            '    <span class="product-price">' + escapeHtml(formatPrice(product.price)) + '</span>' +
            '  </div>' +
            '  <h3 class="product-title" data-view-id="' + escapeHtml(product.id) + '">' + escapeHtml(product.name) + '</h3>' +
            '  <p class="product-desc">' + escapeHtml(product.description) + '</p>' +
            '  <div class="product-card-actions">' +
            (product.status === "out-of-stock"
                ? '<span class="product-unavailable-note" aria-disabled="true">Purchase Unavailable — Restocking Soon</span>'
                : '') +
            '    <button type="button" class="btn btn-outline" data-view-id="' + escapeHtml(product.id) + '">View Details</button>' +
            '    <a href="' + escapeHtml(waUrl || "#contact") + '" target="_blank" rel="noopener noreferrer" class="btn ' + statusMeta.actionClass + '" data-wa-enquiry="' + escapeHtml(product.name) + '">' +
            '      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>' +
            '      <span>' + escapeHtml(statusMeta.actionLabel) + '</span>' +
            '    </a>' +
            '  </div>' +
            '</div>';

        const imgEl = card.querySelector(".product-card-img");
        attachImageFallback(imgEl, FALLBACK_PRODUCT_IMAGE);

        card.querySelectorAll("[data-view-id]").forEach(function (trigger) {
            trigger.addEventListener("click", function () {
                openProductModal(product.id, trigger);
            });
            if (trigger.getAttribute("role") === "button") {
                trigger.addEventListener("keydown", function (event) {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openProductModal(product.id, trigger);
                    }
                });
            }
        });

        return card;
    }

    // ==========================================
    // FEATURED & COMING SOON SECTIONS
    // ==========================================
    function renderFeaturedProducts() {
        const sectionEl = document.getElementById("featured");
        const gridEl = document.getElementById("featured-products-grid");
        const mobileFeaturedLink = document.getElementById("mobile-featured-link");
        if (!sectionEl || !gridEl) return;

        const featuredItems = catalog.filter(function (p) { return p.featured; });
        if (featuredItems.length === 0) {
            sectionEl.hidden = true;
            if (mobileFeaturedLink && mobileFeaturedLink.parentElement) mobileFeaturedLink.parentElement.hidden = true;
            return;
        }

        sectionEl.hidden = false;
        if (mobileFeaturedLink && mobileFeaturedLink.parentElement) mobileFeaturedLink.parentElement.hidden = false;
        gridEl.innerHTML = "";
        featuredItems.forEach(function (product) {
            gridEl.appendChild(createProductCardElement(product, true));
        });
    }

    function renderComingSoonProducts() {
        const sectionEl = document.getElementById("coming-soon");
        const gridEl = document.getElementById("coming-soon-grid");
        const mobileLink = document.getElementById("mobile-coming-soon-link");
        const footerLink = document.getElementById("footer-coming-soon-link");
        if (!sectionEl || !gridEl) return;

        const upcoming = catalog.filter(function (p) { return p.status === "coming-soon"; });
        if (upcoming.length === 0) {
            sectionEl.hidden = true;
            if (mobileLink && mobileLink.parentElement) mobileLink.parentElement.hidden = true;
            if (footerLink && footerLink.parentElement) footerLink.parentElement.hidden = true;
            return;
        }

        sectionEl.hidden = false;
        if (mobileLink && mobileLink.parentElement) mobileLink.parentElement.hidden = false;
        if (footerLink && footerLink.parentElement) footerLink.parentElement.hidden = false;
        gridEl.innerHTML = "";

        upcoming.forEach(function (product) {
            const waUrl = buildWhatsAppUrl(getProductWhatsAppMessage(product));
            const altText = product.name + " — " + product.category + " upcoming product preview";
            const card = document.createElement("article");
            card.className = "coming-soon-card";

            card.innerHTML =
                '<div class="coming-soon-media" data-view-id="' + escapeHtml(product.id) + '" role="button" tabindex="0" aria-label="Preview details for ' + escapeHtml(product.name) + '">' +
                '  <img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(altText) + '" width="800" height="600" loading="lazy">' +
                '</div>' +
                '<div class="coming-soon-body">' +
                '  <div>' +
                '    <span class="badge badge-coming-soon"><span class="badge-dot" aria-hidden="true"></span>Coming Soon</span>' +
                '    <h3 class="coming-soon-title">' + escapeHtml(product.name) + '</h3>' +
                '    <p class="coming-soon-desc">' + escapeHtml(product.description) + '</p>' +
                '  </div>' +
                '  <div class="coming-soon-footer">' +
                '    <button type="button" class="btn btn-sm btn-outline" data-view-id="' + escapeHtml(product.id) + '">Preview Details</button>' +
                '    <a href="' + escapeHtml(waUrl || "#contact") + '" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-launch" data-wa-enquiry="' + escapeHtml(product.name) + '">Enquire About Launch</a>' +
                '  </div>' +
                '</div>';

            const imgEl = card.querySelector("img");
            attachImageFallback(imgEl, FALLBACK_PRODUCT_IMAGE);

            card.querySelectorAll("[data-view-id]").forEach(function (trigger) {
                trigger.addEventListener("click", function () {
                    openProductModal(product.id, trigger);
                });
                if (trigger.getAttribute("role") === "button") {
                    trigger.addEventListener("keydown", function (event) {
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            openProductModal(product.id, trigger);
                        }
                    });
                }
            });

            gridEl.appendChild(card);
        });
    }

    // ==========================================
    // CATEGORY MENUS, FILTERS & SEARCH
    // ==========================================
    function renderCategoryFilters() {
        const categories = getCategories();
        const pillsEl = document.getElementById("category-filter-pills");
        const navMenuEl = document.getElementById("nav-category-menu");
        const mobilePillsEl = document.getElementById("mobile-category-pills");

        if (pillsEl) {
            const allBtn = '<button type="button" class="filter-pill ' + (state.categoryFilter === "all" ? "active" : "") + '" data-category="all">All Categories</button>';
            const catBtns = categories
                .map(function (cat) {
                    const isActive = state.categoryFilter === cat.name ? "active" : "";
                    return (
                        '<button type="button" class="filter-pill ' + isActive + '" data-category="' + escapeHtml(cat.name) + '">' +
                        escapeHtml(cat.name) + ' (' + cat.count + ')' +
                        '</button>'
                    );
                })
                .join("");

            pillsEl.innerHTML = allBtn + catBtns;

            pillsEl.querySelectorAll(".filter-pill").forEach(function (btn) {
                btn.addEventListener("click", function () {
                    setCategoryFilter(btn.getAttribute("data-category"));
                });
            });
        }

        if (navMenuEl) {
            navMenuEl.innerHTML =
                '<li><button type="button" class="nav-dropdown-item" data-nav-category="all"><span>All Categories</span><span class="nav-dropdown-count">' + catalog.length + '</span></button></li>' +
                categories
                    .map(function (cat) {
                        return (
                            '<li><button type="button" class="nav-dropdown-item" data-nav-category="' + escapeHtml(cat.name) + '">' +
                            '<span>' + escapeHtml(cat.name) + '</span>' +
                            '<span class="nav-dropdown-count">' + cat.count + '</span>' +
                            '</button></li>'
                        );
                    })
                    .join("");

            navMenuEl.querySelectorAll("[data-nav-category]").forEach(function (btn) {
                btn.addEventListener("click", function () {
                    setCategoryFilter(btn.getAttribute("data-nav-category"));
                    scrollToCatalog();
                });
            });
        }

        if (mobilePillsEl) {
            mobilePillsEl.innerHTML =
                '<button type="button" class="filter-pill" data-mobile-category="all">All</button>' +
                categories
                    .map(function (cat) {
                        return '<button type="button" class="filter-pill" data-mobile-category="' + escapeHtml(cat.name) + '">' + escapeHtml(cat.name) + '</button>';
                    })
                    .join("");

            mobilePillsEl.querySelectorAll("[data-mobile-category]").forEach(function (btn) {
                btn.addEventListener("click", function () {
                    setCategoryFilter(btn.getAttribute("data-mobile-category"));
                    closeMobileDrawer();
                    scrollToCatalog();
                });
            });
        }
    }

    function setCategoryFilter(category) {
        state.categoryFilter = category || "all";
        updateActiveFilterButtons();
        renderFilteredProducts();
    }

    function setStatusFilter(status) {
        state.statusFilter = status || "all";
        updateActiveFilterButtons();
        renderFilteredProducts();
    }

    function setSearchQuery(query) {
        state.searchQuery = String(query || "");
        const mainSearch = document.getElementById("product-search-input");
        const headerSearch = document.getElementById("header-search-input");
        const clearBtn = document.getElementById("clear-search-btn");

        if (mainSearch && mainSearch.value !== state.searchQuery) {
            mainSearch.value = state.searchQuery;
        }
        if (headerSearch && headerSearch.value !== state.searchQuery) {
            headerSearch.value = state.searchQuery;
        }
        if (clearBtn) {
            clearBtn.hidden = state.searchQuery.trim().length === 0;
        }

        renderFilteredProducts();
    }

    function resetAllFilters() {
        state.statusFilter = "all";
        state.categoryFilter = "all";
        setSearchQuery("");
        updateActiveFilterButtons();
        renderFilteredProducts();
    }

    function updateActiveFilterButtons() {
        document.querySelectorAll("#status-filter-pills .filter-pill").forEach(function (btn) {
            btn.classList.toggle("active", btn.getAttribute("data-status") === state.statusFilter);
        });
        document.querySelectorAll("#category-filter-pills .filter-pill").forEach(function (btn) {
            btn.classList.toggle("active", btn.getAttribute("data-category") === state.categoryFilter);
        });
    }

    function renderFilteredProducts() {
        const gridEl = document.getElementById("all-products-grid");
        const emptyEl = document.getElementById("empty-state");
        const countEl = document.getElementById("results-count");
        const resetBtn = document.getElementById("reset-filters-btn");
        if (!gridEl) return;

        const query = state.searchQuery.trim().toLowerCase();

        const filtered = catalog.filter(function (product) {
            const matchesStatus = state.statusFilter === "all" || product.status === state.statusFilter;
            const matchesCategory = state.categoryFilter === "all" || product.category === state.categoryFilter;
            const matchesQuery =
                !query ||
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query);

            return matchesStatus && matchesCategory && matchesQuery;
        });

        const hasActiveFilters =
            state.statusFilter !== "all" || state.categoryFilter !== "all" || query.length > 0;

        if (resetBtn) {
            resetBtn.hidden = !hasActiveFilters;
        }

        if (countEl) {
            countEl.textContent =
                "Showing " + filtered.length + " of " + catalog.length + " product" + (catalog.length === 1 ? "" : "s");
        }

        gridEl.innerHTML = "";
        if (filtered.length === 0) {
            gridEl.hidden = true;
            if (emptyEl) emptyEl.hidden = false;
            return;
        }

        gridEl.hidden = false;
        if (emptyEl) emptyEl.hidden = true;
        filtered.forEach(function (product) {
            gridEl.appendChild(createProductCardElement(product, true));
        });
    }

    function scrollToCatalog() {
        const catalogSection = document.getElementById("products");
        if (catalogSection) {
            catalogSection.scrollIntoView({ behavior: "smooth" });
        }
    }

    // ==========================================
    // PRODUCT DETAILS MODAL
    // ==========================================
    function openProductModal(productId, triggerEl) {
        const product = catalog.find(function (p) { return String(p.id) === String(productId); });
        if (!product) {
            showToast("Unable to load details for this product.", "error");
            return;
        }

        state.activeModalProductId = product.id;
        state.lastFocusedElement = triggerEl || document.activeElement;

        const modalEl = document.getElementById("product-modal");
        const imgWrapEl = modalEl ? modalEl.querySelector(".modal-image-wrap") : null;
        const imgEl = document.getElementById("modal-product-image");
        const badgesEl = document.getElementById("modal-badges");
        const categoryEl = document.getElementById("modal-product-category");
        const titleEl = document.getElementById("modal-product-title");
        const priceEl = document.getElementById("modal-product-price");
        const descEl = document.getElementById("modal-product-description");
        const noteEl = document.getElementById("modal-status-note");
        const actionsEl = document.getElementById("modal-actions");

        if (!modalEl) return;

        // Clean up any prior fallback notice
        if (imgWrapEl) {
            const oldNote = imgWrapEl.querySelector(".modal-image-fallback-note");
            if (oldNote) oldNote.remove();
        }

        const statusMeta = getStatusMeta(product.status);
        const badges = buildBadgesHtml(product);
        const waUrl = buildWhatsAppUrl(getProductWhatsAppMessage(product));

        if (imgEl) {
            // Replace element node to clear old error listeners cleanly
            const freshImg = imgEl.cloneNode(false);
            freshImg.src = product.image;
            freshImg.alt = product.name + " — " + product.category + " detailed view";
            imgEl.parentNode.replaceChild(freshImg, imgEl);

            attachImageFallback(freshImg, FALLBACK_PRODUCT_IMAGE, function () {
                if (imgWrapEl && !imgWrapEl.querySelector(".modal-image-fallback-note")) {
                    const fallbackNote = document.createElement("div");
                    fallbackNote.className = "modal-image-fallback-note";
                    fallbackNote.textContent = "Product image unavailable — showing preview placeholder.";
                    imgWrapEl.appendChild(fallbackNote);
                }
            });
        }

        if (badgesEl) badgesEl.innerHTML = badges.statusBadge + badges.extraBadgesHtml;
        if (categoryEl) categoryEl.textContent = product.category;
        if (titleEl) titleEl.textContent = product.name;
        if (priceEl) priceEl.textContent = formatPrice(product.price);
        if (descEl) descEl.textContent = product.description;

        if (noteEl) {
            noteEl.textContent = statusMeta.modalNote;
            noteEl.className = "modal-status-note is-" + product.status;
        }

        if (actionsEl) {
            let html = "";
            if (product.status === "out-of-stock") {
                html += '<button type="button" class="btn btn-disabled" disabled>Purchase Disabled (Out of Stock)</button>';
            }
            html +=
                '<a href="' + escapeHtml(waUrl || "#contact") + '" target="_blank" rel="noopener noreferrer" class="btn ' + statusMeta.actionClass + '" data-wa-enquiry="' + escapeHtml(product.name) + '">' +
                '  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>' +
                '  <span>' + escapeHtml(statusMeta.actionLabel) + '</span>' +
                '</a>';

            actionsEl.innerHTML = html;
        }

        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = scrollbarWidth + "px";
        }
        modalEl.hidden = false;
        document.documentElement.classList.add("modal-open");
        document.body.classList.add("modal-open");

        const closeBtn = document.getElementById("modal-close-btn");
        if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function closeProductModal() {
        const modalEl = document.getElementById("product-modal");
        if (!modalEl || modalEl.hidden) return;
        modalEl.hidden = true;
        document.documentElement.classList.remove("modal-open");
        document.body.classList.remove("modal-open");
        document.body.style.paddingRight = "";
        state.activeModalProductId = null;

        if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
            state.lastFocusedElement.focus({ preventScroll: true });
            state.lastFocusedElement = null;
        }
    }

    // ==========================================
    // COPY CONTACT INFO & ENQUIRY FORM
    // ==========================================
    function execCommandCopy(text) {
        return new Promise(function (resolve, reject) {
            try {
                const ta = document.createElement("textarea");
                ta.value = text;
                ta.setAttribute("readonly", "");
                ta.style.position = "fixed";
                ta.style.left = "-9999px";
                document.body.appendChild(ta);
                ta.focus();
                ta.select();
                const ok = document.execCommand("copy");
                document.body.removeChild(ta);
                if (ok) resolve();
                else reject(new Error("Copy command failed"));
            } catch (err) {
                reject(err);
            }
        });
    }

    function copyTextToClipboard(text) {
        if (!text) return Promise.reject(new Error("Nothing to copy"));
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(function () {
                return execCommandCopy(text);
            });
        }
        return execCommandCopy(text);
    }

    function bindContactUtilities() {
        document.querySelectorAll("[data-copy-field]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const field = btn.getAttribute("data-copy-field");
                let valueToCopy = "";
                let label = "Contact info";

                if (field === "phone") {
                    valueToCopy = [config.phone, config.secondaryPhone].filter(Boolean).join(" / ");
                    label = "Phone number";
                } else if (field === "email") {
                    valueToCopy = config.email || "";
                    label = "Email address";
                } else if (field === "address") {
                    valueToCopy = config.address || "";
                    label = "Business address";
                }

                if (!valueToCopy) {
                    showToast(label + " is not available to copy.", "error");
                    return;
                }

                copyTextToClipboard(valueToCopy)
                    .then(function () {
                        btn.textContent = "Copied!";
                        showToast(label + " copied to clipboard.", "success");
                        setTimeout(function () {
                            btn.textContent = "Copy";
                        }, 1800);
                    })
                    .catch(function () {
                        showToast("Could not copy automatically. Please copy manually.", "error");
                    });
            });
        });

        const form = document.getElementById("enquiry-form");
        if (!form) return;

        const nameInput = document.getElementById("enquiry-name");
        const contactInput = document.getElementById("enquiry-contact");
        const msgInput = document.getElementById("enquiry-message");
        const feedbackEl = document.getElementById("enquiry-form-feedback");

        function clearFieldErrors() {
            [
                { input: nameInput, errId: "error-enquiry-name" },
                { input: contactInput, errId: "error-enquiry-contact" },
                { input: msgInput, errId: "error-enquiry-message" }
            ].forEach(function (pair) {
                if (pair.input) pair.input.classList.remove("is-invalid");
                setText(pair.errId, "");
            });
            if (feedbackEl) {
                feedbackEl.hidden = true;
                feedbackEl.textContent = "";
                feedbackEl.className = "form-feedback";
            }
        }

        function setFieldError(input, errId, message) {
            if (input) input.classList.add("is-invalid");
            setText(errId, message);
        }

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            clearFieldErrors();

            const nameVal = nameInput ? nameInput.value.trim() : "";
            const contactVal = contactInput ? contactInput.value.trim() : "";
            const msgVal = msgInput ? msgInput.value.trim() : "";
            let firstInvalid = null;

            if (nameVal.length < 2) {
                setFieldError(nameInput, "error-enquiry-name", "Please enter your name (at least 2 characters).");
                firstInvalid = firstInvalid || nameInput;
            }

            const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
            const digitsCount = contactVal.replace(/\D/g, "").length;
            if (!contactVal || (!isEmail && digitsCount < 7)) {
                setFieldError(contactInput, "error-enquiry-contact", "Enter a valid phone number or email address.");
                firstInvalid = firstInvalid || contactInput;
            }

            if (msgVal.length < 5) {
                setFieldError(msgInput, "error-enquiry-message", "Please enter a brief message or product name.");
                firstInvalid = firstInvalid || msgInput;
            }

            if (firstInvalid) {
                if (feedbackEl) {
                    feedbackEl.hidden = false;
                    feedbackEl.className = "form-feedback is-error";
                    feedbackEl.textContent = "Please complete all required fields correctly.";
                }
                showToast("Please check the highlighted enquiry fields.", "error");
                firstInvalid.focus();
                return;
            }

            const waMessage =
                "Hello " + (config.businessName || "ALIXA") + "!\n" +
                "Name: " + nameVal + "\n" +
                "Contact: " + contactVal + "\n" +
                "Enquiry: " + msgVal;

            const waUrl = buildWhatsAppUrl(waMessage);
            if (!waUrl) {
                if (feedbackEl) {
                    feedbackEl.hidden = false;
                    feedbackEl.className = "form-feedback is-error";
                    feedbackEl.textContent = "WhatsApp enquiry number is not configured. Please reach us by email or phone.";
                }
                showToast("WhatsApp number is not configured. Please contact us via phone or email.", "error");
                return;
            }

            if (feedbackEl) {
                feedbackEl.hidden = false;
                feedbackEl.className = "form-feedback is-success";
                feedbackEl.textContent = "Enquiry prepared! Opening WhatsApp with your message.";
            }
            showToast("Enquiry sent! Opening WhatsApp chat.", "success");
            window.open(waUrl, "_blank", "noopener,noreferrer");
            form.reset();
        });
    }

    // ==========================================
    // NAVIGATION, SEARCH BAR & MOBILE MENU
    // ==========================================
    function closeMobileDrawer() {
        const drawer = document.getElementById("mobile-nav-drawer");
        const menuBtn = document.getElementById("mobile-menu-btn");
        if (drawer) {
            drawer.classList.remove("is-open");
            drawer.setAttribute("aria-hidden", "true");
        }
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }

    function openMobileDrawer() {
        const drawer = document.getElementById("mobile-nav-drawer");
        const menuBtn = document.getElementById("mobile-menu-btn");
        if (drawer) {
            drawer.classList.add("is-open");
            drawer.setAttribute("aria-hidden", "false");
        }
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "true");
    }

    function bindEvents() {
        // Availability status filter pills
        document.querySelectorAll("#status-filter-pills .filter-pill").forEach(function (btn) {
            btn.addEventListener("click", function () {
                setStatusFilter(btn.getAttribute("data-status"));
            });
        });

        // Main catalog search input
        const mainSearchInput = document.getElementById("product-search-input");
        if (mainSearchInput) {
            mainSearchInput.addEventListener("input", function () {
                setSearchQuery(mainSearchInput.value);
            });
        }

        const clearSearchBtn = document.getElementById("clear-search-btn");
        if (clearSearchBtn) {
            clearSearchBtn.addEventListener("click", function () {
                setSearchQuery("");
                if (mainSearchInput) mainSearchInput.focus();
            });
        }

        // Reset filter buttons
        const resetBtn = document.getElementById("reset-filters-btn");
        const emptyResetBtn = document.getElementById("empty-reset-btn");
        [resetBtn, emptyResetBtn].forEach(function (btn) {
            if (btn) btn.addEventListener("click", resetAllFilters);
        });

        // Header search toggle & sync (with smooth open/close animation)
        const headerSearchBtn = document.getElementById("header-search-btn");
        const headerSearchBar = document.getElementById("header-search-bar");
        const headerSearchInput = document.getElementById("header-search-input");
        const headerSearchGo = document.getElementById("header-search-go");
        const headerSearchClose = document.getElementById("header-search-close");

        function openHeaderSearch() {
            if (!headerSearchBar) return;
            closeMobileDrawer();
            headerSearchBar.classList.add("is-open");
            headerSearchBar.setAttribute("aria-hidden", "false");
            if (headerSearchBtn) headerSearchBtn.setAttribute("aria-expanded", "true");
            if (headerSearchInput) {
                setTimeout(function () {
                    headerSearchInput.focus({ preventScroll: true });
                }, 60);
            }
        }

        function closeHeaderSearch() {
            if (!headerSearchBar) return;
            headerSearchBar.classList.remove("is-open");
            headerSearchBar.setAttribute("aria-hidden", "true");
            if (headerSearchBtn) headerSearchBtn.setAttribute("aria-expanded", "false");
        }

        if (headerSearchBtn && headerSearchBar) {
            headerSearchBtn.addEventListener("click", function () {
                if (headerSearchBar.classList.contains("is-open")) {
                    closeHeaderSearch();
                } else {
                    openHeaderSearch();
                }
            });
        }

        if (headerSearchClose && headerSearchBar) {
            headerSearchClose.addEventListener("click", function () {
                closeHeaderSearch();
                if (headerSearchBtn) headerSearchBtn.focus({ preventScroll: true });
            });
        }

        if (headerSearchInput) {
            headerSearchInput.addEventListener("input", function () {
                setSearchQuery(headerSearchInput.value);
            });
            headerSearchInput.addEventListener("keydown", function (event) {
                if (event.key === "Enter") {
                    event.preventDefault();
                    scrollToCatalog();
                }
            });
        }

        if (headerSearchGo) {
            headerSearchGo.addEventListener("click", function () {
                if (headerSearchInput) setSearchQuery(headerSearchInput.value);
                scrollToCatalog();
            });
        }

        // Mobile navigation drawer
        const mobileMenuBtn = document.getElementById("mobile-menu-btn");
        const mobileDrawer = document.getElementById("mobile-nav-drawer");
        if (mobileMenuBtn && mobileDrawer) {
            mobileMenuBtn.addEventListener("click", function () {
                const isOpen = mobileDrawer.classList.contains("is-open");
                if (isOpen) {
                    closeMobileDrawer();
                } else {
                    closeHeaderSearch();
                    openMobileDrawer();
                }
            });

            mobileDrawer.querySelectorAll(".mobile-nav-link").forEach(function (link) {
                link.addEventListener("click", closeMobileDrawer);
            });
        }

        // Delegated WhatsApp click validation + toast feedback
        document.addEventListener("click", function (event) {
            const waTrigger = event.target.closest("[data-wa-enquiry]");
            if (!waTrigger) return;
            const targetProduct = waTrigger.getAttribute("data-wa-enquiry");
            if (!getWhatsAppDigits()) {
                event.preventDefault();
                showToast("WhatsApp number is not configured yet. Please call or email us.", "error");
                return;
            }
            showToast("Opening WhatsApp enquiry for " + targetProduct + ".", "success");
        });

        // Modal close interactions
        const modalEl = document.getElementById("product-modal");
        const modalCloseBtn = document.getElementById("modal-close-btn");

        if (modalCloseBtn) {
            modalCloseBtn.addEventListener("click", closeProductModal);
        }

        if (modalEl) {
            modalEl.addEventListener("click", function (event) {
                if (event.target === modalEl) {
                    closeProductModal();
                }
            });
            modalEl.addEventListener("wheel", function (event) {
                if (event.target === modalEl) {
                    event.preventDefault();
                }
            }, { passive: false });
            modalEl.addEventListener("touchmove", function (event) {
                if (event.target === modalEl) {
                    event.preventDefault();
                }
            }, { passive: false });
        }

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeProductModal();
                closeMobileDrawer();
                closeHeaderSearch();
            }
        });

        bindContactUtilities();
    }

    // ==========================================
    // CLEAN EXTENSIONLESS URLS (ON WEB SERVERS)
    // ==========================================
    function cleanExtensionlessUrl() {
        if (window.location.protocol === "file:" || !window.history || !window.history.replaceState) {
            return;
        }
        var path = window.location.pathname;
        var cleanPath = path;
        if (/\/index\.html$/i.test(path)) {
            cleanPath = path.replace(/index\.html$/i, "");
        } else if (/\.html$/i.test(path)) {
            cleanPath = path.replace(/\.html$/i, "");
        }
        if (cleanPath !== path) {
            window.history.replaceState(null, "", cleanPath + window.location.search + window.location.hash);
        }
    }

    // ==========================================
    // DYNAMIC PRODUCT STRUCTURED DATA (SEO)
    // ==========================================
    function injectProductStructuredData() {
        if (!catalog.length) return;
        const baseUrl = String(config.siteUrl || "https://alixa.dpdns.org").replace(/\/+$/, "");
        const currency = config.currencyCode || "INR";
        const brandName = config.businessName || "ALIXA";

        const schema = {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": brandName + " Product Catalog",
            "url": baseUrl + "/",
            "numberOfItems": catalog.length,
            "itemListElement": catalog.map(function (product, index) {
                let availability = "https://schema.org/InStock";
                if (product.status === "out-of-stock") availability = "https://schema.org/OutOfStock";
                if (product.status === "coming-soon") availability = "https://schema.org/PreOrder";

                const imageUrl = /^https?:\/\//i.test(product.image)
                    ? product.image
                    : (product.image.startsWith("data:") ? baseUrl + "/images/logo-full.jpg" : baseUrl + "/" + product.image.replace(/^\/+/, ""));

                return {
                    "@type": "ListItem",
                    "position": index + 1,
                    "item": {
                        "@type": "Product",
                        "name": product.name,
                        "description": product.description,
                        "category": product.category,
                        "image": imageUrl,
                        "brand": {
                            "@type": "Brand",
                            "name": brandName
                        },
                        "offers": {
                            "@type": "Offer",
                            "url": baseUrl + "/#products",
                            "priceCurrency": currency,
                            "price": Number.isFinite(product.price) ? product.price : 0,
                            "availability": availability
                        }
                    }
                };
            })
        };

        let scriptEl = document.getElementById("dynamic-catalog-jsonld");
        if (!scriptEl) {
            scriptEl = document.createElement("script");
            scriptEl.id = "dynamic-catalog-jsonld";
            scriptEl.type = "application/ld+json";
            document.head.appendChild(scriptEl);
        }
        scriptEl.textContent = JSON.stringify(schema);
    }

    // ==========================================
    // INITIALIZE WEBSITE
    // ==========================================
    function init() {
        cleanExtensionlessUrl();
        applyThemeColors();
        initThemeToggle();
        renderBusinessConfig();
        renderFeaturedProducts();
        renderCategoryFilters();
        renderFilteredProducts();
        renderComingSoonProducts();
        injectProductStructuredData();
        bindEvents();
    }

    cleanExtensionlessUrl();

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
