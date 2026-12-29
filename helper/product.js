// Giá sau giảm; giá tiền đồng được làm tròn đến hàng nghìn
const priceNewProduct = (product) => {
  const value = (product.price * (100 - (product.discountPercentage || 0))) / 100
  return value >= 10000 ? Math.round(value / 1000) * 1000 : Math.round(value)
}

module.exports.priceNewProduct = priceNewProduct

module.exports.priceNewProducts = (products) => products.map((item) => {
  item.priceNew = priceNewProduct(item)
  return item
})