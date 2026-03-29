const grid = document.getElementById("productGrid");

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    data.slice(0, 12).forEach(product => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h4>${product.title.substring(0, 40)}</h4>
        <p>$${product.price}</p>
      `;

      grid.appendChild(card);
    });
  });