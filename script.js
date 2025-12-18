// LOGIN DENGAN SANDI (SIMULASI)
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        alert("Username dan sandi harus diisi!");
    } else {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
    }
}

// ANALISIS FOTO (SIMULASI AI)
function analyze() {
    let input = document.getElementById("imageInput");
    let preview = document.getElementById("preview");
    let result = document.getElementById("result");

    if (input.files.length === 0) {
        alert("Silakan unggah foto terlebih dahulu!");
        return;
    }

    // Preview gambar
    let reader = new FileReader();
    reader.onload = function(e) {
        preview.innerHTML = `<img src="${e.target.result}">`;
    };
    reader.readAsDataURL(input.files[0]);

    // Simulasi hasil AI
    let data = [
        "Lingkungan Bersih 🌿",
        "Lingkungan Tercemar 🗑️",
        "Lingkungan Hijau 🌳"
    ];

    let hasil = data[Math.floor(Math.random() * data.length)];

    let edukasi = hasil.includes("Tercemar")
        ? "Edukasi Sosial: Kurangi sampah, lakukan daur ulang, dan kerja bakti."
        : "Edukasi Sosial: Pertahankan kebersihan dan kelestarian lingkungan.";

    result.innerHTML = `
        <h3>Hasil Klasifikasi</h3>
        <p><b>${hasil}</b></p>
        <p>${edukasi}</p>
    `;
}

// LOGOUT
function logout() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("loginPage").style.display = "block";
}
