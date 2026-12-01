const hasil = document.getElementById("hasil");

// Data produk Indonesia (harga contoh, dalam rupiah)
const dataProduk = [
    {
        nama: "Batik Tulis Pekalongan",
        kategori: "Fashion",
        asal: "Pekalongan, Jawa Tengah",
        deskripsi: "Kain batik tulis dengan motif klasik, dibuat tangan oleh pengrajin lokal.",
        harga: 450000,
        ikon: "👘"
    },
    {
        nama: "Kopi Gayo Arabika",
        kategori: "Minuman",
        asal: "Aceh Tengah, Aceh",
        deskripsi: "Biji kopi arabika dengan aroma harum dan rasa yang seimbang.",
        harga: 95000,
        ikon: "☕"
    },
    {
        nama: "Keripik Tempe Malang",
        kategori: "Makanan Ringan",
        asal: "Malang, Jawa Timur",
        deskripsi: "Keripik tempe renyah dengan bumbu gurih khas Malang.",
        harga: 25000,
        ikon: "🍘"
    },
    {
        nama: "Songket Palembang",
        kategori: "Fashion",
        asal: "Palembang, Sumatera Selatan",
        deskripsi: "Kain tenun songket dengan benang emas yang mewah dan elegan.",
        harga: 1250000,
        ikon: "🧵"
    },
    {
        nama: "Dodol Garut",
        kategori: "Makanan Ringan",
        asal: "Garut, Jawa Barat",
        deskripsi: "Dodol manis dan kenyal dengan berbagai pilihan rasa.",
        harga: 35000,
        ikon: "🍬"
    },
    {
        nama: "Sambal Roa",
        kategori: "Bumbu",
        asal: "Manado, Sulawesi Utara",
        deskripsi: "Sambal pedas dari ikan roa asap, cocok untuk teman nasi hangat.",
        harga: 55000,
        ikon: "🌶️"
    },
    {
        nama: "Tas Rotan Anyaman",
        kategori: "Kerajinan",
        asal: "Lombok, Nusa Tenggara Barat",
        deskripsi: "Tas anyaman rotan ringan dan kuat, cocok untuk gaya santai.",
        harga: 175000,
        ikon: "👜"
    },
    {
        nama: "Kopi Toraja",
        kategori: "Minuman",
        asal: "Tana Toraja, Sulawesi Selatan",
        deskripsi: "Kopi khas pegunungan Toraja dengan cita rasa yang kaya.",
        harga: 110000,
        ikon: "☕"
    },
    {
        nama: "Gula Aren Cetak",
        kategori: "Bumbu",
        asal: "Tomohon, Sulawesi Utara",
        deskripsi: "Gula aren murni dari nira pohon aren, manis alami dan legit.",
        harga: 30000,
        ikon: "🍯"
    }
];

// Mengubah angka menjadi format rupiah, contoh: Rp450.000
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

function getData() {
    try {
        let output = "";

        dataProduk.forEach((produk) => {
            output += `
                <div class="bg-white rounded-lg shadow-lg p-5 hover:scale-105 hover:shadow-xl transition duration-300">
                    <div class="bg-gray-50 rounded-lg h-40 flex items-center justify-center text-7xl mb-3">
                        ${produk.ikon}
                    </div>
                    <p class="text-sm text-gray-500 uppercase">
                        ${produk.kategori}
                    </p>
                    <h2 class="text-xl font-bold text-blue-600">
                        ${produk.nama}
                    </h2>
                    <p class="text-sm text-gray-500 mt-1">
                        📍 ${produk.asal}
                    </p>
                    <p class="text-gray-600 mt-2">
                        ${produk.deskripsi}
                    </p>
                    <p class="text-lg font-semibold mt-3">
                        ${formatRupiah(produk.harga)}
                    </p>
                </div>
            `;
        });

        hasil.innerHTML = output;

    } catch (error) {
        hasil.innerHTML =
            "<p class='text-red-500'>Gagal menampilkan data</p>";
        console.error(error);
    }
}

getData();
