(function () {
  const config = window.DHO || {};

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animateCounter = function (element) {
      if (element.dataset.counted === "true") return;
      element.dataset.counted = "true";
      const target = Number(element.getAttribute("data-count"));
      const formatted = element.getAttribute("data-format") === "comma"
        ? function (value) { return value.toLocaleString("en-KE"); }
        : function (value) { return String(value); };
      if (reducedMotion) {
        element.textContent = formatted(target) + "+";
        return;
      }
      const duration = 900;
      const started = performance.now();
      function tick(now) {
        const progress = Math.min((now - started) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = formatted(Math.round(target * eased)) + "+";
        if (progress < 1) window.requestAnimationFrame(tick);
      }
      window.requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.35 });
      counters.forEach(function (counter) { observer.observe(counter); });
    } else {
      counters.forEach(animateCounter);
    }
  }

  document.querySelectorAll("[data-faq]").forEach(function (item) {
    const button = item.querySelector("button");
    const panel = item.querySelector(".faq-panel");
    if (!button || !panel) return;
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      const mark = button.querySelector("span");
      if (mark) mark.textContent = expanded ? "+" : "–";
    });
  });

  const filters = document.querySelector(".filters");
  if (filters) {
    const cards = document.querySelectorAll("[data-category]");
    filters.addEventListener("click", function (event) {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;
      filters.querySelectorAll("button").forEach(function (item) {
        item.setAttribute("aria-pressed", "false");
      });
      button.setAttribute("aria-pressed", "true");
      const filter = button.getAttribute("data-filter");
      cards.forEach(function (card) {
        const show = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !show;
      });
    });
  }

  const dialog = document.querySelector(".lightbox");
  if (dialog && typeof dialog.showModal === "function") {
    const image = dialog.querySelector("img");
    const caption = dialog.querySelector("figcaption");
    document.querySelectorAll("[data-lightbox]").forEach(function (button) {
      button.addEventListener("click", function () {
        const source = button.querySelector("img");
        if (!source) return;
        image.src = source.currentSrc || source.src;
        image.alt = source.alt;
        caption.textContent = button.getAttribute("data-caption") || source.alt;
        dialog.showModal();
      });
    });
    dialog.querySelector(".lightbox-close").addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  const donation = config.donation;
  const root = document.querySelector("[data-donation-root]");
  if (donation && root) renderDonation(root, donation, config);

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const status = document.getElementById("form-status");
      const fields = ["name", "email", "phone", "subject", "message"];
      let valid = true;
      fields.forEach(function (name) {
        const input = form.elements[name];
        const error = form.querySelector('[data-error-for="' + name + '"]');
        const message = validateField(name, input.value.trim());
        input.setAttribute("aria-invalid", message ? "true" : "false");
        if (error) error.textContent = message;
        if (message) valid = false;
      });
      const trap = form.elements.company;
      if (trap && trap.value.trim()) {
        if (status) status.textContent = "The message could not be prepared. Please email us directly.";
        return;
      }
      if (!valid) {
        if (status) status.textContent = "Please correct the highlighted fields.";
        const firstInvalid = form.querySelector("[aria-invalid='true']");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      const email = config.email || "destinedheartsorganisation2026@gmail.com";
      const subject = encodeURIComponent("Website enquiry: " + form.elements.subject.value.trim());
      const body = encodeURIComponent(
        "Name: " + form.elements.name.value.trim() + "\n" +
        "Email: " + form.elements.email.value.trim() + "\n" +
        "Phone: " + (form.elements.phone.value.trim() || "Not provided") + "\n" +
        "Subject: " + form.elements.subject.value.trim() + "\n\n" +
        form.elements.message.value.trim()
      );
      if (status) {
        status.textContent = "Your email application should open with this message. Press send there to reach us. This website does not store or deliver the message.";
      }
      window.location.href = "mailto:" + email + "?subject=" + subject + "&body=" + body;
    });
  }

  function validateField(name, value) {
    if (name === "name") {
      if (value.length < 2) return "Enter your full name.";
    }
    if (name === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
    }
    if (name === "phone" && value) {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 9 || digits.length > 15 || !/^[+\d][\d\s()-]+$/.test(value)) {
        return "Enter a valid phone number, or leave this blank.";
      }
    }
    if (name === "subject" && !value) return "Choose a subject.";
    if (name === "message" && value.length < 10) return "Enter a message of at least 10 characters.";
    return "";
  }

  function renderDonation(container, settings, site) {
    const method = settings.paymentMethod;
    const currency = settings.currency || "KES";
    const amounts = settings.suggestedAmounts || [];
    let selected = amounts[2] || amounts[0] || 0;
    let custom = false;

    const methodBlock = paymentBlock(settings);
    container.innerHTML =
      '<p class="pay-method">' + escapeHtml(methodBlock.label) + "</p>" +
      "<p>" + escapeHtml(methodBlock.summary) + "</p>" +
      '<p class="pay-number" id="pay-number">' + escapeHtml(methodBlock.display) + "</p>" +
      '<button class="btn btn-outline" type="button" id="copy-number">Copy number</button>' +
      '<p id="copy-status" class="status" aria-live="polite"></p>' +
      recipientNote(settings) +
      "<h3>Suggested amounts</h3>" +
      '<div class="amount-grid" id="amount-grid">' +
      amounts.map(function (amount, index) {
        const pressed = index === 2 || (amounts.length < 3 && index === 0);
        return '<button type="button" data-amount="' + amount + '" aria-pressed="' + pressed + '">' + currency + " " + formatAmount(amount) + "</button>";
      }).join("") +
      '<label class="sr-only" for="custom-amount">Custom amount in ' + currency + "</label>" +
      '<input id="custom-amount" inputmode="numeric" pattern="[0-9]*" placeholder="Other amount" aria-describedby="donation-instruction">' +
      "</div>" +
      '<p class="instruction" id="donation-instruction"></p>' +
      (settings.paymentInstructions ? "<p>" + escapeHtml(settings.paymentInstructions) + "</p>" : "") +
      '<div class="button-row">' +
      '<a class="btn btn-green" id="donate-whatsapp" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>' +
      '<a class="btn btn-outline" id="donate-email">Email about a gift</a>' +
      "</div>" +
      '<p class="photo-note">Choosing an amount does not send money. This website cannot confirm that a payment was received.</p>';

    const instruction = container.querySelector("#donation-instruction");
    const whatsapp = container.querySelector("#donate-whatsapp");
    const emailLink = container.querySelector("#donate-email");
    const customInput = container.querySelector("#custom-amount");
    const copyStatus = container.querySelector("#copy-status");

    function currentAmount() {
      if (custom) {
        const value = Number(customInput.value);
        return Number.isFinite(value) && value > 0 ? Math.round(value) : 0;
      }
      return selected;
    }

    function update() {
      const amount = currentAmount();
      const amountText = amount > 0 ? currency + " " + formatAmount(amount) : "an amount you choose";
      instruction.textContent = methodBlock.instruction(amountText);
      const message = "Hello Destined Hearts Organisation, I would like to give " + amountText + " and confirm the M-PESA recipient name before I pay.";
      whatsapp.href = "https://wa.me/" + site.whatsappNumber + "?text=" + encodeURIComponent(message);
      emailLink.href = "mailto:" + site.email + "?subject=" + encodeURIComponent("Donation enquiry") + "&body=" + encodeURIComponent(message);
    }

    container.querySelectorAll("[data-amount]").forEach(function (button) {
      button.addEventListener("click", function () {
        custom = false;
        selected = Number(button.getAttribute("data-amount"));
        customInput.value = "";
        container.querySelectorAll("[data-amount]").forEach(function (item) {
          item.setAttribute("aria-pressed", "false");
        });
        button.setAttribute("aria-pressed", "true");
        update();
      });
    });

    customInput.addEventListener("input", function () {
      custom = customInput.value.trim() !== "";
      container.querySelectorAll("[data-amount]").forEach(function (item) {
        item.setAttribute("aria-pressed", "false");
      });
      update();
    });

    container.querySelector("#copy-number").addEventListener("click", function () {
      const value = methodBlock.copyValue;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          copyStatus.textContent = "Copied " + value;
        }).catch(function () {
          copyStatus.textContent = "Copy the number shown above: " + value;
        });
      } else {
        copyStatus.textContent = "Copy the number shown above: " + value;
      }
    });

    update();
  }

  function paymentBlock(settings) {
    if (settings.paymentMethod === "till" && settings.tillNumber) {
      return {
        label: "M-PESA Till Number",
        summary: "Pay with M-PESA Buy Goods and Services using the Till Number below.",
        display: settings.tillNumber,
        copyValue: settings.tillNumber,
        instruction: function (amountText) {
          return "On your phone, choose Lipa na M-PESA, then Buy Goods and Services. Enter Till Number " + settings.tillNumber + " and send " + amountText + ". Confirm the business name before you enter your PIN.";
        }
      };
    }
    if (settings.paymentMethod === "paybill" && settings.paybillNumber) {
      const account = settings.accountReference ? " Account number: " + settings.accountReference + "." : "";
      return {
        label: "M-PESA Paybill",
        summary: "Pay with M-PESA Paybill using the details below.",
        display: settings.paybillNumber,
        copyValue: settings.paybillNumber,
        instruction: function (amountText) {
          return "On your phone, choose Lipa na M-PESA, then Paybill. Enter business number " + settings.paybillNumber + " and send " + amountText + "." + account + " Confirm the business name before you enter your PIN.";
        }
      };
    }
    return {
      label: "M-PESA Send Money",
      summary: "Send money to the registered phone number below. This is not a Paybill or Till Number.",
      display: settings.phoneDisplay || settings.phoneNumber,
      copyValue: settings.phoneNumber,
      instruction: function (amountText) {
        return "On your phone, choose M-PESA, then Send Money. Enter " + (settings.phoneDisplay || settings.phoneNumber) + " and send " + amountText + ". Confirm the recipient name on the M-PESA screen before you enter your PIN.";
      }
    };
  }

  function recipientNote(settings) {
    if (settings.recipientName) {
      return '<div class="notice"><strong>Registered recipient name:</strong> ' + escapeHtml(settings.recipientName) + ". Check that the M-PESA screen shows this name before you complete the payment.</div>";
    }
    return '<div class="notice"><strong>Confirm the recipient name.</strong> The verified M-PESA name has not yet been published here. Read the name on the M-PESA confirmation screen. If it is not the name you expect, cancel and contact Destined Hearts Organisation before you pay.</div>';
  }

  function formatAmount(amount) {
    return Number(amount).toLocaleString("en-KE");
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
