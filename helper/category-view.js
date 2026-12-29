// Thông tin hiển thị danh mục: biểu tượng và số sản phẩm (tính cả danh mục con)
const icons = {
  "dien-thoai": "fa-mobile-screen", "laptop": "fa-laptop", "may-tinh-bang": "fa-tablet-screen-button",
  "am-thanh": "fa-headphones", "dong-ho-thong-minh": "fa-clock", "phu-kien-may-tinh": "fa-keyboard",
  "nha-cua-va-doi-song": "fa-couch", "thoi-trang": "fa-shirt"
}

module.exports = (tree, products) => {
  const direct = {}
  products.forEach((p) => { direct[p.product_category_id] = (direct[p.product_category_id] || 0) + 1 })
  const total = (node) => (direct[node.id] || 0) + (node.children || []).reduce((sum, child) => sum + total(child), 0)
  return (tree || []).filter((c) => c.status != "inactive").map((c) => ({
    title: c.title,
    slug: c.slug,
    thumbnail: c.thumbnail,
    icon: icons[String(c.slug).replace(/-demo$/, "")] || "fa-tags",
    count: total(c)
  }))
}
