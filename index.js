function updateTotal() {
  const tariff = document.querySelector('input[name="tariff"]:checked').value;
  const months = document.getElementById('months').value;
  const total = tariff * months;
  document.getElementById('total').textContent = total.toLocaleString('ru-RU');
}

document.querySelectorAll('input[name="tariff"]').forEach(input => {
  input.addEventListener('change', updateTotal);
});

function checkout() {
  alert('Заказ успешно оформлен');
}

updateTotal();
