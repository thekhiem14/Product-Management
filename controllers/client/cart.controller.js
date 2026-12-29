const Cart = require("../../models/cart.model")
const Product = require("../../models/product.model")
const productHelper = require("../../helper/product")

const toQuantity = (value) => {
  const quantity = parseInt(value, 10)
  return quantity > 0 ? quantity : 1
}

// [GET] /cart
module.exports.index = async (req, res) => {
  const cart = (await Cart.findOne({ _id: req.cookies.cartId })) || res.locals.miniCart || { products: [] }

  const items = []
  for (const item of cart.products) {
    const product = await Product.findOne({ _id: item.product_id, deleted: false })
      .select("title thumbnail slug price discountPercentage")
    if (!product) continue // sản phẩm đã bị xóa

    product.priceNew = productHelper.priceNewProduct(product)
    items.push({ product_id: item.product_id, quantity: item.quantity, productInfo: product })
  }

  const totalPrice = items.reduce((sum, item) => sum + item.quantity * item.productInfo.priceNew, 0)

  res.render("client/pages/cart/index", {
    pageTitle: "Giỏ hàng",
    cartDetail: { products: items, totalPrice: totalPrice }
  })
}

// [POST] /cart/add/:productId
module.exports.add = async (req, res) => {
  const productId = req.params.productId
  const quantity = toQuantity(req.body.quantity)
  const cartId = req.cookies.cartId

  const cart = await Cart.findOne({ _id: cartId })
  if (!cart) {
    req.flash("error", "Chưa có giỏ hàng, vui lòng tải lại trang")
    return res.redirect("back")
  }

  const existProductInCart = cart.products.find(item => item.product_id == productId)
  if (existProductInCart) {
    await Cart.updateOne(
      { _id: cartId, "products.product_id": productId },
      { $set: { "products.$.quantity": quantity + existProductInCart.quantity } }
    )
  } else {
    await Cart.updateOne(
      { _id: cartId },
      { $push: { products: { product_id: productId, quantity: quantity } } }
    )
  }
  req.flash("success", "Đã thêm sản phẩm vào giỏ hàng")
  res.redirect("back")
}

// [GET] /cart/delete/:productId
module.exports.delete = async (req, res) => {
  await Cart.updateOne(
    { _id: req.cookies.cartId },
    { $pull: { products: { product_id: req.params.productId } } }
  )

  req.flash("success", "Xóa sản phẩm thành công")
  res.redirect("back")
}

// [GET] /cart/update/:productId/:quantity
module.exports.update = async (req, res) => {
  await Cart.updateOne(
    { _id: req.cookies.cartId, "products.product_id": req.params.productId },
    { $set: { "products.$.quantity": toQuantity(req.params.quantity) } }
  )

  req.flash("success", "Cập nhật số lượng sản phẩm thành công")
  res.redirect("back")
}
