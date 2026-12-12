fetch("http://localhost:3000/products")// Lấy dữ liệu từ API
  .then(function (response) {// Chuyển dữ liệu về dạng JSON
    return response.json();// Chuyển dữ liệu về dạng JSON
  })
  .then(function (data) {// Xử lý dữ liệu JSON
    data.forEach(function (product) {// Duyệt qua từng sản phẩm trong dữ liệu JSON
      let imageHTML = "";// Khởi tạo biến imageHTML để chứa HTML của ảnh sản phẩm

      if (product.image) {// Nếu sản phẩm có ảnh thì tạo HTML để hiển thị ảnh
        imageHTML = `
                    <img src="${product.image}" style="width:170px; height:180px; object-fit:cover; display:block; margin:10px auto;">
                `;
      }

      document.getElementById("product-list").innerHTML += `
                <div class="product">
                    <h2>${product.name}</h2>

                    <p>Giá: ${product.price}</p>

                    ${imageHTML}

                    <p>Mô tả: ${product.description}</p>

                    <p>Cách chăm sóc: ${product.care}</p>

                    <p>Xuất xứ: ${product.origin}</p>

                    <p>Chiều cao: ${product.height}</p>

                    <hr>
                </div>
            `;
    });
  });
