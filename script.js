const pizzaSelect = document.getElementById('pizzaSelect');
const drinkSelect = document.getElementById('drinkSelect');
const toppingCheckboxes = document.querySelectorAll('.toppings input[type="checkbox"]');
const addToCartBtn = document.getElementById('addToCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

let total = 0;

addToCartBtn.addEventListener('click', () => {
  let pizzaPrice = parseFloat(pizzaSelect.value);
  let drinkPrice = parseFloat(drinkSelect.value);

  if (pizzaPrice === 0) {
    alert('Please select a pizza!');
    return;
  }

  let toppingCount = 0;
  toppingCheckboxes.forEach(box => {
    if (box.checked) toppingCount++;
  });

  let toppingCost = toppingCount * 1;
  let itemTotal = pizzaPrice + drinkPrice + toppingCost;

  const li = document.createElement('li');
  li.textContent = `${pizzaSelect.options[pizzaSelect.selectedIndex].text}, ${toppingCount} toppings, ${drinkSelect.options[drinkSelect.selectedIndex].text} — $${itemTotal.toFixed(2)}`;
  cartItems.appendChild(li);

  total += itemTotal;
  cartTotal.textContent = total.toFixed(2);

  pizzaSelect.value = "0";
  drinkSelect.value = "0";
  toppingCheckboxes.forEach(box => box.checked = false);
});

checkoutBtn.addEventListener('click', () => {
  if (total === 0) {
    alert('Your cart is empty!');
  } else {
    alert(`Thank you for your order from Ellwood City Pizza! Total: $${total.toFixed(2)} 🍕`);
    cartItems.innerHTML = '';
    total = 0;
    cartTotal.textContent = '0.00';
  }
});
