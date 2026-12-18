// Tahun otomatis di footer
var t = document.getElementById("tahun");
if (t) t.textContent = new Date().getFullYear();

// Menu HP
var burger = document.querySelector(".burger"), menu = document.getElementById("menu");
if (burger) burger.addEventListener("click", function () { menu.classList.toggle("buka"); });

// Tandai menu halaman aktif
var file = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("#menu a").forEach(function (a) {
  if (a.getAttribute("href") === file) a.classList.add("on");
});

// Katalog: pencarian, filter kategori, dan popup detail
var rak = document.getElementById("rak");
if (rak) {
  var cari = document.getElementById("cari"), kat = document.getElementById("kat");
  var kosong = document.getElementById("kosong"), dlg = document.getElementById("dlg");
  var kartu = rak.querySelectorAll(".buku");

  function saring() {
    var q = cari.value.toLowerCase(), k = kat.value, n = 0;
    kartu.forEach(function (c) {
      var d = c.dataset;
      var cocok = (k === "Semua" || d.kategori === k) && (d.judul + " " + d.penulis).toLowerCase().indexOf(q) > -1;
      c.hidden = !cocok;
      if (cocok) n++;
    });
    kosong.hidden = n > 0;
  }
  cari.addEventListener("input", saring);
  kat.addEventListener("change", saring);

  kartu.forEach(function (c) {
    c.querySelector("button").addEventListener("click", function () {
      var d = c.dataset;
      var baris = [["Penulis", d.penulis], ["Penerbit", d.penerbit], ["Tahun", d.tahun], ["Kategori", d.kategori],
                   ["ISBN", d.isbn], ["Halaman", d.halaman], ["Bahasa", d.bahasa], ["Status", d.status]];
      dlg.innerHTML = '<button class="x" aria-label="Tutup">&times;</button><div class="dgrid"><div>' +
        c.querySelector(".cover").outerHTML + '</div><div><h2>' + d.judul + '</h2><p>' + d.sinopsis + '</p><table>' +
        baris.map(function (r) { return "<tr><th>" + r[0] + "</th><td>" + r[1] + "</td></tr>"; }).join("") +
        "</table></div></div>";
      dlg.querySelector(".x").addEventListener("click", function () { dlg.close(); });
      dlg.showModal();
    });
  });
}