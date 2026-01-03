let items = [];

function addItem() {
  const name = prompt("收藏名稱");
  const price = Number(prompt("目前市場價"));

  items.push({ name, price });
  render();
}

function render() {
  const list = document.getElementById("list");
  const total = document.getElementById("total");

  list.innerHTML = "";
  let sum = 0;

  items.forEach(item => {
    sum += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    list.appendChild(li);
  });

  total.textContent = `總市值：$${sum}`;
}