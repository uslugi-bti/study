document.addEventListener("DOMContentLoaded", function () {
    function testWebP(callback) {
        var webP = new Image();
        webP.onload = webP.onerror = function () {
            callback(webP.height == 2);
        };
        webP.src =
            "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA";
    }
    testWebP(function (support) {
        document.body.classList.add(support ? "webp" : "no-webp");
    });

    const body = document.querySelector("body");
    const programForm = document.querySelector(".form__form form");
    const popup = document.querySelector(".popup");
    const closePopup = document.getElementById("close");

    const nameEmailFields = programForm.querySelectorAll(
        ".form-group:not(.grade-field):has(input)"
    );
    const gradeField = programForm.querySelector(".grade-field");
    const submitBtn = programForm.querySelector("button[type='submit']");
    const programTitle = document.querySelector(".form__title>h2");

    programForm.addEventListener("submit", function (e) {
        if (gradeField.style.display === "block") {
            return;
        }

        e.preventDefault();

        nameEmailFields.forEach(el => {
            el.style.transition = "opacity 0.3s ease";
            el.style.opacity = 0;
        });

        setTimeout(() => {
            nameEmailFields.forEach(el => el.remove());

            gradeField.style.display = "block";
            gradeField.style.opacity = 0;
            gradeField.style.transition = "opacity 0.3s ease";
            setTimeout(() => {
                gradeField.style.opacity = 1;
            }, 10);

            submitBtn.textContent = "Забрати";
            programTitle.innerHTML = "У якому класі вступник?";
        }, 300);
    });

    let inactivityTimer;

    function resetTimer() {
        clearTimeout(inactivityTimer);
        inactivityTimer = setTimeout(() => {
            popup.classList.add("open");
            body.classList.add("lock");
        }, 10000);
    }

    ["mousemove", "keydown", "click", "scroll"].forEach(evt => {
        document.addEventListener(evt, resetTimer, { passive: true });
    });

    resetTimer();

    document.addEventListener("keydown", function (event) {
        if (event.which == 27) {
            body.classList.remove("lock");
            popup.classList.remove("open");
            resetTimer();
        }
    });

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".popup__wrapper")) {
            body.classList.remove("lock");
            popup.classList.remove("open");
            resetTimer();
        }
    });

    if (closePopup) {
        closePopup.addEventListener("click", () => {
            body.classList.remove("lock");
            popup.classList.remove("open");
            resetTimer();
        });
    }

    function getParameterByName(name) {
        name = name.replace(/[\[\]]/g, "\\$&");
        const url = window.location.href;
        const regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)");
        const results = regex.exec(url);
        if (!results) return "";
        if (!results[2]) return "";
        return decodeURIComponent(results[2].replace(/\+/g, " "));
    }

    const utmParams = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

    const forms = document.querySelectorAll('form#program-form');

    forms.forEach(form => {
        utmParams.forEach(param => {
            const input = form.querySelector(`input[name="${param}"]`);
            if (input) {
                const value = getParameterByName(param);
                if (value) {
                    input.value = value;
                }
            }
        });
    });

});