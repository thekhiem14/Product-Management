// Đổi số lượng sản phẩm trong giỏ
document.querySelectorAll('input[name="quantity"]').forEach((input) => {
  input.addEventListener("change", () => {
    const quantity = Math.max(1, parseInt(input.value, 10) || 1)
    window.location.href = `/cart/update/${input.getAttribute("item-id")}/${quantity}`
  })
})
