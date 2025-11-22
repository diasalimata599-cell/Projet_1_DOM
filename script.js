

function updateTotal() {
  let total = 0;
  const items = document.querySelectorAll(".item");

  items.forEach(item => {
    const price = parseFloat(item.querySelector(".price").textContent);
    const qty = parseInt(item.querySelector(".qty").textContent);
    total += price * qty;
  });

  document.getElementById("total").textContent = total;
}

document.querySelectorAll(".item").forEach(item => {

  const plusBtn = item.querySelector(".plus");
  const minusBtn = item.querySelector(".minus");
  const deleteBtn = item.querySelector(".delete");
  const likeBtn = item.querySelector(".like");
  const qtyDisplay = item.querySelector(".qty");


plusBtn.addEvenListener("click",() => {
    qtyDisplay.textContent = parseInt(qtyDisplay.textContent) + 1;
    updateTotal();
});

minusBtn.addEvenListener("click", () => {
    let  qty = parseInt(qtyDisplay.textContent);
  if (qty > 1) {
    qtyDisplay.textContent = qty - 1;
    updateTotal();
  }
});
deleteBtn.addEvenListener("click", () =>{
    Item.remove();
    updateTotal();

})
likeBtn.addEventListener("click", () => {
  likeBtn.classList.toggle("liked");       // active ou désactive la classe
  likeBtn.textContent = likeBtn.classList.contains("liked") ? "❤️" : "🤍";
});
});

updateTotal();

