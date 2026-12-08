const input = document.getElementById('pfp-input');

input.addEventListener('change', () => {
    if (input.files.length > 0) {
        input.form.requestSubmit();
    }
});