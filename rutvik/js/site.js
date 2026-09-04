/* Rutvik International — site behaviour.
   Three small jobs: the mobile menu, the footer year, and the enquiry form.
   No dependencies. */
(function () {
  'use strict';

  /* ------------------------------------------------------- mobile menu -- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* -------------------------------------------------------- footer year -- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* -------------------------------------------------------- enquiry form -- */
  var form = document.getElementById('enquiry');
  if (!form) return;

  function fieldOf(el) {
    return el.closest ? el.closest('.field') : null;
  }

  function clear(el) {
    var f = fieldOf(el);
    if (f) f.classList.remove('bad');
  }

  function flag(el) {
    var f = fieldOf(el);
    if (f) f.classList.add('bad');
  }

  Array.prototype.forEach.call(form.elements, function (el) {
    if (el.tagName === 'BUTTON') return;
    el.addEventListener('input', function () { clear(el); });
    el.addEventListener('change', function () { clear(el); });
  });

  function validate() {
    var ok = true;
    var first = null;

    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.tagName === 'BUTTON' || !el.hasAttribute('required')) return;
      var value = (el.value || '').trim();
      var bad = !value;

      if (!bad && el.type === 'email') {
        bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      }
      if (!bad && el.type === 'tel') {
        bad = (value.replace(/\D/g, '').length < 8);
      }

      if (bad) {
        flag(el);
        ok = false;
        if (!first) first = el;
      } else {
        clear(el);
      }
    });

    if (first) first.focus();
    return ok;
  }

  /* When no form backend is configured (see README), hand the enquiry to
     WhatsApp with every field pre-filled. In this trade that is faster than
     email anyway, and it means the form is never a dead end. */
  function toWhatsApp() {
    var number = form.getAttribute('data-whatsapp') || '';
    var digits = number.replace(/\D/g, '');
    if (!digits) return false;

    var get = function (name) {
      var el = form.elements[name];
      return el && el.value ? el.value.trim() : '';
    };

    var lines = [
      'Enquiry via rutvikinternational.com',
      '',
      'Grade / application: ' + get('grade'),
      'Quantity (MT): ' + get('quantity'),
      'Delivery port / city: ' + get('destination'),
      'Incoterm: ' + get('incoterm'),
      'Required by: ' + get('timing'),
      '',
      'Company: ' + get('company'),
      'Name: ' + get('name'),
      'Phone: ' + get('phone'),
      'Email: ' + get('email')
    ];

    var notes = get('notes');
    if (notes) lines.push('', 'Notes: ' + notes);

    window.open(
      'https://wa.me/' + digits + '?text=' + encodeURIComponent(lines.join('\n')),
      '_blank',
      'noopener'
    );
    return true;
  }

  form.addEventListener('submit', function (e) {
    if (!validate()) {
      e.preventDefault();
      return;
    }
    // A real action attribute means a backend is wired up — let it post.
    var action = (form.getAttribute('action') || '').trim();
    if (action) return;

    e.preventDefault();
    if (toWhatsApp()) {
      var done = document.getElementById('sent');
      if (done) done.hidden = false;
    }
  });
})();
