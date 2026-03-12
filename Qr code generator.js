document.getElementById("generate-btn").addEventListener("click", function() {
    const input = document.getElementById("qr-input").value.trim();

    if (input==="") {
        alert("https://github.com/Ashusf90/PROJECTS/tree/main/WEB%20DEVELOPMENT/QR%20Code%20Generator");
        return;
    }
    document.getElementById("qr-code").innerHTML = "";

    new QRCode(document.getElementById("qr-code"), {
        text: input,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H,


    });
});