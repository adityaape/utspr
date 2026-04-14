function setHarga(tipe) {
  if (tipe === 'bulan') {
    document.getElementById("harga1").innerText = "Rp100k";
    document.getElementById("harga2").innerText = "Rp200k";
  } else {
    document.getElementById("harga1").innerText = "Rp1jt";
    document.getElementById("harga2").innerText = "Rp2jt";
  }
}

function validasiForm() {
  let nama = document.getElementById("nama").value;
  let email = document.getElementById("email").value;
  let pesan = document.getElementById("pesan").value;

  let valid = true;

  document.getElementById("errNama").innerText = "";
  document.getElementById("errEmail").innerText = "";
  document.getElementById("errPesan").innerText = "";

  if (nama === "") {
    document.getElementById("errNama").innerText = "Nama wajib diisi";
    valid = false;
  }

  if (email === "" || !email.includes("@")) {
    document.getElementById("errEmail").innerText = "Email tidak valid";
    valid = false;
  }

  if (pesan === "") {
    document.getElementById("errPesan").innerText = "Pesan wajib diisi";
    valid = false;
  }

  return valid;
}