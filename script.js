// MOBILE MENU

var sidemenu = document.getElementById("sidemenu");

function openmenu() {
    sidemenu.style.right = "0";
}

function closemenu() {
    sidemenu.style.right = "-220px";
}


// ABOUT SECTION TABS

function opentab(tabname, event) {
    var tablinks = document.getElementsByClassName("tab-links");
    var tabcontents = document.getElementsByClassName("tab-contents");

    for (var tablink of tablinks) {
        tablink.classList.remove("active-link");
    }

    for (var tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }

    if (event) {
        event.currentTarget.classList.add("active-link");
    }

    document.getElementById(tabname).classList.add("active-tab");
}


// CONTACT FORM

document.addEventListener("DOMContentLoaded", function () {

    var contactForm = document.getElementById("contact-form");
    var formMessage = document.getElementById("form-message");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (formMessage) {
                formMessage.textContent =
                    "Thank you! This demo form is not connected yet. Please contact me through email.";
            }

            contactForm.reset();
        });
    }


    // CERTIFICATE IMAGE POPUP

    var certificateImages = document.querySelectorAll(".certificate-card img");

    certificateImages.forEach(function (img) {

        img.addEventListener("click", function () {

            var popup = document.createElement("div");

            popup.style.position = "fixed";
            popup.style.top = "0";
            popup.style.left = "0";
            popup.style.width = "100%";
            popup.style.height = "100%";
            popup.style.background = "rgba(0,0,0,0.95)";
            popup.style.display = "flex";
            popup.style.justifyContent = "center";
            popup.style.alignItems = "center";
            popup.style.zIndex = "1000";
            popup.style.padding = "20px";
            popup.style.cursor = "zoom-out";

            var largeImage = document.createElement("img");

            largeImage.src = img.src;
            largeImage.alt = img.alt;
            largeImage.style.maxWidth = "95%";
            largeImage.style.maxHeight = "90%";
            largeImage.style.objectFit = "contain";
            largeImage.style.borderRadius = "8px";

            popup.appendChild(largeImage);
            document.body.appendChild(popup);

            popup.addEventListener("click", function () {
                popup.remove();
            });

        });

    });

});