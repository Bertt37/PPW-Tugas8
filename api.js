const hasil = document.getElementById("hasil");

async function getData() {
    const url = "https://dummyjson.com/products?limit=12";

    try {
        const response = await fetch(url);
        const result = await response.json();

        let output = "";

        result.products.forEach((produk) => {
            output += `
                <div class="bg-white rounded-lg shadow-lg p-5 hover:scale-105 hover:shadow-xl transition duration-300">
                    <img src="${produk.thumbnail}" alt="${produk.title}" class="w-full h-48 object-contain mb-3">
                    <p class="text-sm text-gray-500 uppercase">
                        ${produk.category}
                    </p>
                    <h2 class="text-xl font-bold text-blue-600">
                        ${produk.title}
                    </h2>
                    <p class="text-gray-600 mt-2">
                        ${produk.description}
                    </p>
                    <p class="text-lg font-semibold mt-3">
                        $${produk.price}
                    </p>
                </div>
            `;
        });

        hasil.innerHTML = output;

    } catch (error) {
        hasil.innerHTML =
            "<p class='text-red-500'>Gagal mengambil data</p>";
        console.error(error);
    }
}

getData();
