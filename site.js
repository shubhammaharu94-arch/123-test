document.querySelector('#brief').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const lines = Array.from(new FormData(form), ([field, value]) => field + ': ' + value);
  const file = new Blob(['Stelle Photographs\n\n' + lines.join('\n')], {type: 'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Stelle-Photography-Enquiry.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  form.querySelector('output').textContent = 'Enquiry downloaded. It has not been sent.';
});
