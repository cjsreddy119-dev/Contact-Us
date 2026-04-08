
        document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('mainForm');
            const privacyCheckbox = document.getElementById('privacy');
            const captchaBox = document.getElementById("captchaBox");
            const tickBox = document.getElementById("tickBox");
            const captchaError = document.getElementById("captchaError");
            const nameInput = document.getElementById("name");

            let captchaChecked = false;

            
            captchaBox.addEventListener("click", function() {
                captchaChecked = true;
                this.classList.add("checked");
                tickBox.innerHTML = "✓";
                captchaError.innerText = ""; // Clear error message when clicked
            });

        
            form.addEventListener('submit', function(event) {
                let isValid = true;

               
                captchaError.innerText = "";

               
                if (!privacyCheckbox.checked) {
                    alert('Please agree to the Privacy Policy to submit the form.');
                    isValid = false;
                }

                
                if (!captchaChecked) {
                    captchaError.innerText = "Please verify captcha";
                    isValid = false;
                }

                
                if (!isValid) {
                    event.preventDefault(); 
                } else {
                    event.preventDefault(); 
                    alert(`Success! Thank you, ${nameInput.value}. Your inquiry has been sent.`);
                    form.reset();
                   
                    captchaChecked = false;
                    captchaBox.classList.remove("checked");
                    tickBox.innerHTML = "";
                }
            });
        });
    