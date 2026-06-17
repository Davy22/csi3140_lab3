function register(){
    var form = document.getElementById('registration-form');
    var confirmation = document.getElementById('confirmation');
    if (!form || !confirmation) return;
    
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        form.style.display = 'none';
        confirmation.style.display = 'block';
        confirmation.focus();
    });
}