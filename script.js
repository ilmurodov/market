document.getElementById('year').textContent = new Date().getFullYear();

    let cart = [];
    function addToCart(name, price) {
      cart.push({name, price});
      renderCart();
    }
    function renderCart() {
      let cartItems = document.getElementById('cartItems');
      let cartCount = document.getElementById('cartCount');
      let cartTotal = document.getElementById('cartTotal');
      cartItems.innerHTML = '';
      cart.forEach((item, index) => {
        let li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.innerHTML = ${item.name} - $$ {item.price} <button class="btn btn-sm btn-outline-danger" onclick="removeItem(${index})">×</button>;
        cartItems.appendChild(li);
      });
      cartCount.textContent = cart.length;
      cartTotal.textContent = cart.reduce((sum, i)=>sum+i.price, 0);
    }
    function removeItem(i) {
      cart.splice(i,1);
      renderCart();
    }
    function checkout() {
      if(cart.length===0) return alert('Savatcha bo‘sh');
      alert('To‘lov jarayoni (demo). Jami: $' + cart.reduce((s,i)=>s+i.price,0));
    }
    function toggleCart() {
      document.getElementById('cartBox').classList.toggle('open');
    }