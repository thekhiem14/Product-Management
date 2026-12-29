const Product = require("../../models/product.model")

const productsHelper = require('../../helper/product')
// [GET] /search
module.exports.index = async (req, res) => {
  const keyword = String(req.query.keyword || "").trim()

  let newProducts = []

  if (keyword) {
    const regex = new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i")
    const products = await Product.find({
      title: regex,     
      deleted: false,
      status: "active",
    })
    
    newProducts = productsHelper.priceNewProducts(products)
  }

  res.render("client/pages/search/index", {
    pageTitle: "Kết quả tìm kiếm",
    products: newProducts,
    keyword: keyword
  });
}