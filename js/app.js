/* ===========================================
   CyberShield Toolkit
   app.js
=========================================== */

// Prevent form submission with Enter
document.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        event.preventDefault();

    }

});

// Smooth focus effect after copying
const copyBtn = document.getElementById("copyBtn");

if (copyBtn) {

    copyBtn.addEventListener("click", () => {

        copyBtn.blur();

    });

}

// Smooth focus effect after generating
const generateBtn = document.getElementById("generateBtn");

if (generateBtn) {

    generateBtn.addEventListener("click", () => {

        generateBtn.blur();

    });

}

// Ensure page always starts from top
window.onload = () => {

    window.scrollTo(0, 0);

};