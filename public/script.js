let cart = [];
let total = 0;

fetch('/products')
.then(res => res.json())
.then(data => {

    const productsDiv = document.getElementById('products');

    data.forEach(product => {

        const div = document.createElement('div');
        div.className = "product";

        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button onclick="addToCart('${product.name}',${product.price})">
                Add to Cart
            </button>
        `;

        productsDiv.appendChild(div);
    });

});

function addToCart(name, price){

    cart.push({name, price});

    total += price;

    document.getElementById('total').innerText = total;

    const li = document.createElement('li');

    li.innerText = `${name} - ₹${price}`;

    document.getElementById('cart').appendChild(li);
}