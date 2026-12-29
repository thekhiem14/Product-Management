const Product = require("../../models/product.model")

const productsHelper = require("../../helper/product")
const categoryView = require("../../helper/category-view")
// [GET] /
module.exports.index = async (req, res) => {     

    // Lấy ra sản phẩm nổi bật
    const productsFeatured = await Product.find({
        featured: "1",
        deleted: false,
        status: "active"
    }).sort({ position: "desc" }).limit(8)
    const newProductsFeatured = productsHelper.priceNewProducts(productsFeatured)
    
    // Hết lấy ra sản phẩm nổi bật


    // Lấy ra sản phẩm mới nhât
    const productsNew = await Product.find({
        deleted: false,
        status: "active"
    }).sort({ position: "desc" }).limit(8)
    
    const newProductsNew = productsHelper.priceNewProducts(productsNew)
    // Hết lấy ra sản phẩm mới nhât
    const active = await Product.find({ deleted: false, status: "active" }).select("product_category_id")

    res.render("client/pages/home/index", {
        categories: categoryView(res.locals.layoutProductsCategory, active),
        pageTitle: "Trang chủ",
        productsFeatured: newProductsFeatured,
        productsNew: newProductsNew
    }) 
}