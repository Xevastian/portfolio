(function () {
  'use strict';

  const OWNER_EMAIL = 'sumangvex@gmail.com';
  const COPY_LABEL = 'Copy my Gmail';
  const COPY_SUCCESS_LABEL = 'Copied!';
  const COPY_RESET_MS = 2000;

  const form = document.getElementById('contact-form');
  const copyBtn = document.getElementById('copy-gmail-btn');
  const feedback = document.getElementById('contact-feedback');

  if (!form || !copyBtn) return;

  let copyResetTimer;

  function showFeedback(message, isError) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.hidden = false;
    feedback.classList.toggle('contact-form__feedback--error', Boolean(isError));
  }

  function hideFeedback() {
    if (!feedback) return;
    feedback.hidden = true;
    feedback.textContent = '';
    feedback.classList.remove('contact-form__feedback--error');
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        /* fall through to legacy fallback */
      }
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }

    document.body.removeChild(textarea);
    return copied;
  }

  function resetCopyButton() {
    copyBtn.textContent = COPY_LABEL;
    copyBtn.classList.remove('contact-form__copy--success');
  }

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || OWNER_EMAIL;
    clearTimeout(copyResetTimer);

    const copied = await copyToClipboard(email);
    if (copied) {
      copyBtn.textContent = COPY_SUCCESS_LABEL;
      copyBtn.classList.add('contact-form__copy--success');
      copyResetTimer = setTimeout(resetCopyButton, COPY_RESET_MS);
      return;
    }

    showFeedback('Could not copy email. Please copy it manually: ' + email, true);
  });

  function buildGmailComposeUrl(subject, body) {
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: OWNER_EMAIL,
      su: subject,
      body: body,
    });
    return 'https://mail.google.com/mail/?' + params.toString();
  }

  function buildMailtoUrl(subject, body) {
    const params = new URLSearchParams({ subject, body });
    return 'mailto:' + OWNER_EMAIL + '?' + params.toString();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    hideFeedback();

    const emailInput = form.querySelector('#contact-email');
    const messageInput = form.querySelector('#contact-message');

    if (!emailInput.reportValidity() || !messageInput.reportValidity()) {
      return;
    }

    const senderEmail = emailInput.value.trim();
    const message = messageInput.value.trim();
    const subject = 'Portfolio contact from ' + senderEmail;
    const body =
      message +
      '\n\n—\nSent via portfolio contact form\nReply to: ' +
      senderEmail;

    const gmailUrl = buildGmailComposeUrl(subject, body);
    const mailtoUrl = buildMailtoUrl(subject, body);

    const composeWindow = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    if (!composeWindow) {
      window.location.href = mailtoUrl;
    }

    showFeedback('Opening your email client — finish sending from there.');
    form.reset();
  });

  form.addEventListener('input', () => {
    if (feedback && !feedback.hidden) {
      hideFeedback();
    }
  });
})();
