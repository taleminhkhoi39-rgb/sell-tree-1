const list = document.getElementById("product-list");

// Đường dẫn tính từ trang product.html (nằm trong pages/)
fetch("../data.json")
  .then((res) => {
    if (!res.ok) throw new Error("Không tải được dữ liệu");
    return res.json();
  })
  .then((data) => {
    data.products.forEach((p) => {
      const card = document.createElement("div");
      card.className = "product";

      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}" />
        <h3>${p.name}</h3>
        <p class="price">${p.price}</p>
        <p>${p.description}</p>
        <p><b>Chăm sóc:</b> ${p.care}</p>
        <p><b>Xuất xứ:</b> ${p.origin}</p>
        <p><b>Chiều cao:</b> ${p.height}</p>
      `;

      list.appendChild(card);
    });
  })
  .catch((err) => {
    list.textContent = "Lỗi: " + err.message;
  });
