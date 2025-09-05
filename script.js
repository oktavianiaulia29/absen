// Jam real-time
function updateClock() {
  const now = new Date();
  const jam = String(now.getHours()).padStart(2, '0');
  const menit = String(now.getMinutes()).padStart(2, '0');
  const detik = String(now.getSeconds()).padStart(2, '0');
  document.getElementById("clock").textContent = `${jam}:${menit}:${detik}`;
}
setInterval(updateClock, 1000);
updateClock();

// Tambah data ke tabel
let no = 1;
function tambahData() {
  const nama = document.getElementById("nama").value.trim();
  const status = document.getElementById("status").value;
  if (nama === "") {
    showNotif("Nama tidak boleh kosong!", "red");
    return;
  }

  const now = new Date();
  const tanggal = now.toLocaleDateString("id-ID");
  const jam = now.toLocaleTimeString("id-ID");

  const tbody = document.getElementById("tabel-body");
  const row = `<tr>
    <td>${no++}</td>
    <td>${nama}</td>
    <td>${status}</td>
    <td>${tanggal}</td>
    <td>${jam}</td>
  </tr>`;
  tbody.innerHTML += row;

  document.getElementById("nama").value = "";
  showNotif("Data berhasil ditambahkan!", "green");
}

// Reset data tabel
function resetData() {
  if (confirm("Yakin ingin menghapus semua data?")) {
    document.getElementById("tabel-body").innerHTML = "";
    no = 1;
    showNotif("Data berhasil direset!", "orange");
  }
}

// Notifikasi
function showNotif(pesan, warna) {
  const notif = document.getElementById("notif");
  notif.textContent = pesan;
  notif.style.background = warna;
  notif.style.display = "block";
  notif.style.animation = "slideIn 0.5s forwards";

  setTimeout(() => {
    notif.style.animation = "slideOut 0.5s forwards";
    setTimeout(() => {
      notif.style.display = "none";
    }, 500);
  }, 3000);
}
