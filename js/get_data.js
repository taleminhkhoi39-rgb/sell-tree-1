fetch("http://localhost:3000/products")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    data.forEach(function (product) {
      let imageHTML = "";

      if (product.image) {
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
