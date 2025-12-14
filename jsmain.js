document.addEventListener("DOMContentLoaded", function() {
  // Surat Masuk
  const btnMasuk = document.getElementById("btnSimpanMasuk");
  if (btnMasuk) {
    const tabelMasuk = document.querySelector("#tabelSuratMasuk tbody");
    btnMasuk.addEventListener("click", function() {
      const nomor = document.getElementById("nomorSurat").value;
      const tanggal = document.getElementById("tanggal").value;
      const pengirim = document.getElementById("pengirim").value;
      const perihal = document.getElementById("perihal").value;

      if (!nomor || !tanggal || !pengirim || !perihal) return alert("Isi semua field!");

      const row = tabelMasuk.insertRow();
      row.innerHTML = `
        <td>${tabelMasuk.rows.length + 1}</td>
        <td>${nomor}</td>
        <td>${tanggal}</td>
        <td>${pengirim}</td>
        <td>${perihal}</td>
        <td><button class="btn btn-danger btn-sm btn-hapus"><i class="fas fa-trash"></i></button></td>
      `;
      document.getElementById("formSuratMasuk").reset();
      $('#modalTambah').modal('hide');
    });
  }

  // Surat Keluar
  const btnKeluar = document.getElementById("btnSimpanKeluar");
  if (btnKeluar) {
    const tabelKeluar = document.querySelector("#tabelSuratKeluar tbody");
    btnKeluar.addEventListener("click", function() {
      const nomor = document.getElementById("nomorSuratKeluar").value;
      const tanggal = document.getElementById("tanggalKeluar").value;
      const tujuan = document.getElementById("tujuanKeluar").value;
      const perihal = document.getElementById("perihalKeluar").value;

      if (!nomor || !tanggal || !tujuan || !perihal) return alert("Isi semua field!");

      const row = tabelKeluar.insertRow();
      row.innerHTML = `
        <td>${tabelKeluar.rows.length + 1}</td>
        <td>${nomor}</td>
        <td>${tanggal}</td>
        <td>${tujuan}</td>
        <td>${perihal}</td>
        <td><button class="btn btn-danger btn-sm btn-hapus"><i class="fas fa-trash"></i></button></td>
      `;
      document.getElementById("formSuratKeluar").reset();
      $('#modalTambahKeluar').modal('hide');
    });
  }

  // Hapus baris
  document.addEventListener("click", function(e) {
    if (e.target.closest(".btn-hapus")) e.target.closest("tr").remove();
  });
});
