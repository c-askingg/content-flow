const formContainer = document.querySelector('div._form_96');
const fallback = document.querySelector('#signup-fallback');
const embed = document.createElement('script');

embed.src = 'https://schreibrebellen.activehosted.com/f/embed.php?id=96';
embed.addEventListener('load', () => {
  const form = formContainer.querySelector('form');
  if (!form) return;

  const name = form.elements.fullname;
  const email = form.elements.email;
  name.autocomplete = 'name';
  email.autocomplete = 'email';
  email.type = 'email';
  name.removeAttribute('placeholder');
  email.removeAttribute('placeholder');
  form.querySelector('label[for="fullname"]').textContent = 'Name';
  form.querySelector('label[for="email"]').textContent = 'E-Mail-Adresse';
  form.querySelector('[type="submit"]').textContent = 'Kostenlose Anleitung holen';
  fallback.hidden = true;
});

document.head.append(embed);
