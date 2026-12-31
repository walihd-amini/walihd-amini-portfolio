// Resume request form: checks the entries, then either sends them (live) or
// prepares an email for the visitor to send.
// Live sending is on only when the form has an action address. See README.md.
(function () {
  const form = document.querySelector("[data-request-form]");
  if (!form) return;

  const INBOX = "walihdamini@gmail.com";
  const MIN_SECONDS = 3;
  const TIMEOUT_SECONDS = 20;
  const live = form.hasAttribute("action");
  const openedAt = Date.now();

  const button = form.querySelector("[data-submit]");
  const errorBox = form.querySelector("[data-form-error]");
  const ready = document.querySelector("[data-form-ready]");
  const success = document.querySelector("[data-form-success]");
  const emailLink = ready.querySelector("[data-email-link]");
  const copyButton = ready.querySelector("[data-copy]");
  const trap = form.elements._gotcha;
  const fields = [...form.querySelectorAll(".field :is(input, select, textarea)")];
  const buttonLabel = live ? "Send request" : "Continue";

  form.noValidate = true; // the messages below replace the browser's own
  button.textContent = buttonLabel;
  form.querySelectorAll("[data-when]").forEach((note) => {
    note.hidden = note.dataset.when !== (live ? "live" : "email");
  });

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

  function check(field) {
    const message = problem(field);
    const line = document.getElementById(field.id + "-error");
    line.textContent = message;
    line.hidden = !message;
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
    return !message;
  }

  fields.forEach((field) => {
    // Check a field when the visitor leaves it, then keep its message up to date.
    field.addEventListener("change", () => check(field));
    field.addEventListener("input", () => { if (field.hasAttribute("aria-invalid")) check(field); });
  });

  function requestText() {
    return fields
      .filter((field) => field.value.trim())
      .map((field) => `${field.type === "email" ? "Email" : field.name}: ${field.value.trim()}`)
      .join("\n");
  }

  function emailAddress() {
    const subject = `Resume request from ${form.elements.Company.value.trim()}`;
    return `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(requestText().replace(/\n/g, "\r\n"))}`;
  }

  function showError(message, offerEmail) {
    const text = document.createElement("p");
    text.textContent = message;
    errorBox.replaceChildren(text);
    if (offerEmail) {
      const line = document.createElement("p");
      const link = document.createElement("a");
      link.href = emailAddress();
      link.textContent = "Email the request instead";
      line.append(link);
      errorBox.append(line);
    }
    errorBox.hidden = false;
  }

  function swap(from, to) {
    from.hidden = true;
    to.hidden = false;
    to.focus();
  }

  async function send() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_SECONDS * 1000);
    button.disabled = true;
    button.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (response.ok) {
        form.reset();
        swap(form, success);
      } else if (response.status === 429) {
        showError("Too many requests are coming in right now. Wait a minute and try again. Your entries are still here.", true);
      } else {
        showError("Your request was not sent. Your entries are still here, so you can try again.", true);
      }
    } catch {
      showError("I could not confirm that your request was sent. Check your connection and try again. Your entries are still here.", true);
    } finally {
      clearTimeout(timer);
      button.disabled = false;
      button.textContent = buttonLabel;
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (button.disabled) return;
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

    if (live) {
      send();
    } else {
      emailLink.href = emailAddress();
      copyButton.dataset.copy = requestText();
      swap(form, ready);
    }
  });

  ready.querySelector("[data-edit]").addEventListener("click", () => {
    swap(ready, form);
    fields[0].focus();
  });
})();
