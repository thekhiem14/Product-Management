// Thông báo nổi
document.querySelectorAll("[data-flash]").forEach((el) => {
  new bootstrap.Toast(el, { delay: 4000 }).show()
})

// Nút lên đầu trang
const backToTop = document.getElementById("back-to-top")
window.addEventListener("scroll", () => backToTop.classList.toggle("show", window.scrollY > 300))
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }))

// Nút tăng/giảm số lượng
document.querySelectorAll("[data-step]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input")
    const max = Number(input.max) || Infinity
    const value = Math.min(max, Math.max(1, (parseInt(input.value, 10) || 1) + Number(button.dataset.step)))
    if (value !== Number(input.value)) {
      input.value = value
      input.dispatchEvent(new Event("change"))
    }
  })
})

// Đổi cách sắp xếp thì tải lại danh sách
document.querySelectorAll("[data-autosubmit]").forEach((select) => {
  select.addEventListener("change", () => select.form.submit())
})
