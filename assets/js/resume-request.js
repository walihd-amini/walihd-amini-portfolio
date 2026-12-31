// Resume request form: checks the entries and sends them to Formspree, the address
// in the form's action. Without JavaScript the browser sends the form itself.
(function () {
  const form = document.querySelector("[data-request-form]");
  if (!form) return;

  const INBOX = "walihdamini@gmail.com";
  const MIN_SECONDS = 3;
  const TIMEOUT_SECONDS = 20;
  const openedAt = Date.now();

  const button = form.querySelector("[data-submit]");
  const buttonLabel = button.textContent;
  const status = form.querySelector("[data-form-status]");
  const errorBox = form.querySelector("[data-form-error]");
  const success = document.querySelector("[data-form-success]");
  const trap = form.elements._gotcha;
  const fields = [...form.querySelectorAll(".field :is(input, select, textarea)")];
  let sending = false;

  form.noValidate = true; // the messages below replace the browser's own

  function webAddress(value) {
    try {
      const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(value) ? value : "https://" + value);
      return /^https?:$/.test(url.protocol) && url.hostname.includes(".") ? url.href : null;
    } catch { return null; }
  }

  function problem(field) {
    const value = field.value.trim();
    if (!value) return field.required ? field.dataset.error : "";
    if (field.type === "email" && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>.]{2,}$/.test(value)) {
      return "Enter a full email address, such as name@company.com.";
    }
    if (field.type === "url" && !webAddress(value)) {
      return "Enter a full web address, such as https://company.com/jobs/123.";
    }
    return "";
  }

  function showProblem(field, message) {
    const line = document.getElementById(field.id + "-error");
    line.textContent = message;
    line.hidden = !message;
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  function check(field) {
    const message = problem(field);
    showProblem(field, message);
    return !message;
  }

  fields.forEach((field) => {
    // Check a field when the visitor leaves it, then keep its message up to date.
    field.addEventListener("change", () => check(field));
    field.addEventListener("input", () => { if (field.hasAttribute("aria-invalid")) check(field); });
  });

  // Only completed fields are sent. Formspree uses "email" as the reply-to address.
  function requestData() {
    const data = new FormData();
    new FormData(form).forEach((value, name) => {
      if (value.trim()) data.append(name, value.trim());
    });
    return data;
  }

  // A ready-written email, offered only when sending fails.
  function emailAddress() {
    const subject = `Resume request from ${form.elements.Company.value.trim()}`;
    const text = fields
      .filter((field) => field.value.trim())
      .map((field) => `${field.type === "email" ? "Email" : field.name}: ${field.value.trim()}`)
      .join("\r\n");
    return `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  }

  function showError(message, offerEmail) {
    const text = document.createElement("p");
    text.textContent = message;
    errorBox.replaceChildren(text);
    if (offerEmail) {
      const line = document.createElement("p");
      const link = document.createElement("a");
      link.href = emailAddress();
      link.textContent = `Email the request to ${INBOX} instead`;
      line.append(link);
      errorBox.append(line);
    }
    errorBox.hidden = false;
  }

  function setSending(on) {
    sending = on;
    button.disabled = on;
    button.textContent = on ? "Submitting…" : buttonLabel;
    status.textContent = on ? "Submitting your request" : "";
    form.setAttribute("aria-busy", String(on));
  }

  async function send() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_SECONDS * 1000);
    setSending(true);
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: requestData(),
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      const reply = await response.json().catch(() => null);
      const errors = reply?.errors ?? [];

      // Success is shown only when Formspree itself says the request was accepted.
      if (response.ok && !errors.length && (reply?.ok === true || reply?.next)) {
        form.reset();
        form.hidden = true;
        success.hidden = false;
        success.focus();
      } else if (response.status === 429) {
        showError("Too many requests are coming in right now. Wait a minute and try again. Your entries are still here.", true);
      } else if (errors.some((error) => error.field === "email")) {
        const email = form.elements.email;
        showProblem(email, "This email address was not accepted. Check it and try again.");
        showError("Your request was not sent. Check your email address and try again.", true);
        setSending(false);
        email.focus();
      } else {
        showError("Your request was not sent. Your entries are still here, so you can try again.", true);
      }
    } catch {
      showError("I could not confirm that your request was sent. Check your connection and try again. Your entries are still here.", true);
    } finally {
      clearTimeout(timer);
      setSending(false);
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (sending) return;
    errorBox.hidden = true;

    const invalid = fields.filter((field) => !check(field));
    if (invalid.length) {
      showError(invalid.length === 1 ? "One field needs your attention." : `${invalid.length} fields need your attention.`);
      invalid[0].focus();
      return;
    }
    if (trap.value) {
      showError("Your request was not sent because it looked automated.", true);
      return;
    }
    if (Date.now() - openedAt < MIN_SECONDS * 1000) {
      showError("That was very quick. Please wait a few seconds and try again.");
      return;
    }

    const posting = form.elements["Job posting URL"];
    if (posting.value.trim()) posting.value = webAddress(posting.value.trim());
    send();
  });
})();
