// =======================================================
// PROYEK SMART VOUCHER - TeFa TKJ SMKN 1 GARUT
// =======================================================

const PERSEN_DISKON = 0.05;
const BIAYA_ADMIN = 1000;
const PREFIX_KODE = "SV-SMKN1GRT-";

const form = document.getElementById("form-voucher");
const pesanForm = document.getElementById("pesan-form");
let nomorTransaksi = 1;

function formatRupiah(nilai) {
    return "Rp" + Math.round(nilai).toLocaleString("id-ID");
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const namaBersih = document.getElementById("nama").value.trim();
    const kelasBersih = document.getElementById("kelas").value.trim();
    const jurusan = document.getElementById("jurusan").value;
    const pilihanVoucher = document.getElementById("jenis-voucher").value;
    const jumlahBeli = Number(document.getElementById("jumlah").value);
    const uangPembayaran = Number(document.getElementById("bayar").value);

    if (!namaBersih || !kelasBersih || !jurusan || !pilihanVoucher) {
        pesanForm.textContent = "Semua data siswa dan pilihan voucher wajib diisi.";
        pesanForm.className = "pesan-form error";
        return;
    }

    if (!Number.isInteger(jumlahBeli) || jumlahBeli < 1) {
        pesanForm.textContent = "Jumlah voucher minimal 1.";
        pesanForm.className = "pesan-form error";
        return;
    }

    const [jenisVoucher, hargaString] = pilihanVoucher.split("|");
    const hargaVoucher = Number(hargaString);
    const namaKapital = namaBersih.toUpperCase();
    const kelasKapital = kelasBersih.toUpperCase();
    const panjangNama = namaBersih.length;
    const kodeTransaksi = PREFIX_KODE + String(nomorTransaksi).padStart(3, "0");

    const subtotal = hargaVoucher * jumlahBeli;
    const diskon = subtotal * PERSEN_DISKON;
    const totalPembayaran = subtotal - diskon + BIAYA_ADMIN;
    const uangKembalian = uangPembayaran - totalPembayaran;

    if (uangPembayaran < totalPembayaran) {
        pesanForm.textContent =
            "Uang pembayaran kurang " + formatRupiah(totalPembayaran - uangPembayaran) + ".";
        pesanForm.className = "pesan-form error";
        return;
    }

    document.getElementById("out-kode").textContent = kodeTransaksi;
    document.getElementById("out-nama").textContent = namaKapital;
    document.getElementById("out-panjang-nama").textContent = panjangNama + " karakter";
    document.getElementById("out-kelas").textContent = kelasKapital;
    document.getElementById("out-jurusan").textContent = jurusan;
    document.getElementById("out-voucher").textContent = jenisVoucher;
    document.getElementById("out-harga").textContent = formatRupiah(hargaVoucher);
    document.getElementById("out-jumlah").textContent = jumlahBeli + " pcs";
    document.getElementById("out-subtotal").textContent = formatRupiah(subtotal);
    document.getElementById("out-diskon").textContent = "- " + formatRupiah(diskon);
    document.getElementById("out-admin").textContent = formatRupiah(BIAYA_ADMIN);
    document.getElementById("out-total").textContent = formatRupiah(totalPembayaran);
    document.getElementById("out-bayar").textContent = formatRupiah(uangPembayaran);
    document.getElementById("out-kembali").textContent = formatRupiah(uangKembalian);

    const ringkasan =
        `Terima kasih ${namaKapital} (${kelasKapital} - ${jurusan}) telah membeli ` +
        `${jumlahBeli} voucher (${jenisVoucher}) di Kantin SMKN 1 Garut.`;
    document.getElementById("ringkasan-teks").textContent = ringkasan;

    pesanForm.textContent = "Transaksi berhasil dibuat.";
    pesanForm.className = "pesan-form success";
    nomorTransaksi++;

    console.log("==========================================");
    console.log("   LAPORAN TRANSAKSI SMART VOUCHER");
    console.log("        TeFa TKJ - SMKN 1 GARUT");
    console.log("==========================================");
    console.log("Kode Transaksi   :", kodeTransaksi);
    console.log("Nama Pelanggan   :", namaKapital);
    console.log("Panjang Karakter :", panjangNama, "karakter");
    console.log("Kelas            :", kelasKapital);
    console.log("Jurusan          :", jurusan);
    console.log("Jenis Voucher    :", jenisVoucher);
    console.log("------------------------------------------");
    console.log("Harga Voucher    :", formatRupiah(hargaVoucher));
    console.log("Jumlah Beli      :", jumlahBeli);
    console.log("Subtotal         :", formatRupiah(subtotal));
    console.log("Diskon (5%)      :", formatRupiah(diskon));
    console.log("Biaya Admin      :", formatRupiah(BIAYA_ADMIN));
    console.log("Total Pembayaran :", formatRupiah(totalPembayaran));
    console.log("Uang Pembayaran  :", formatRupiah(uangPembayaran));
    console.log("Uang Kembalian   :", formatRupiah(uangKembalian));
    console.log("------------------------------------------");
    console.log("PENGECEKAN TIPE DATA (typeof):");
    console.log("Tipe data namaKapital   :", typeof namaKapital);
    console.log("Tipe data hargaVoucher  :", typeof hargaVoucher);
    console.log("Tipe data jumlahBeli    :", typeof jumlahBeli);
    console.log("Tipe data totalBayar    :", typeof totalPembayaran);
    console.log("==========================================");

    document.getElementById("area-kasir").scrollIntoView({ behavior: "smooth" });
});
