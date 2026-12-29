const Product = require("../../models/product.model")
const ProductCategory = require("../../models/product-category.model");
const productsHelper = require("../../helper/product");
const productsCategoryHelper = require("../../helper/products-category");
const categoryView = require("../../helper/category-view");

// Sắp xếp theo giá sau giảm hoặc theo mức giảm
const sortProducts = (products, sort) => {
    const compare = {
        "price-asc": (a, b) => a.priceNew - b.priceNew,
        "price-desc": (a, b) => b.priceNew - a.priceNew,
        "discount": (a, b) => b.discountPercentage - a.discountPercentage
    }[sort]
    return compare ? [...products].sort(compare) : products
}
// [GET] /product
module.exports.index = async (req, res) => {
    const products = await Product.find({
        status: "active",
        deleted: false
    }).sort({position: "desc"});

    const newProducts = productsHelper.priceNewProducts(products)

    res.render("client/pages/product/index", {
        pageTitle: "Danh sách sản phẩm",
        products: sortProducts(newProducts, req.query.sort),
        sort: req.query.sort || "",
        categories: categoryView(res.locals.layoutProductsCategory, products),
        total: products.length,
    });
    // gọi file pug
}

// [GET] /product/detail/:slugProduct
module.exports.detail = async (req, res) => {
    try {
        const key = req.params.slugProduct
        const find = {
            deleted: false,
            status: "active",
            // sản phẩm cũ chưa có slug thì tìm theo id
            ...(/^[a-f0-9]{24}$/i.test(key) ? { _id: key } : { slug: key })
        }
        const product = await Product.findOne(find);

        if (product.product_category_id) {
            const category = await ProductCategory.findOne({
                _id: product.product_category_id,
                status: "active",
                deleted: false
            })
            product.category = category
        }

        product.priceNew = productsHelper.priceNewProduct(product);

        let related = []
        if (product.product_category_id) {
            related = await Product.find({
                product_category_id: product.product_category_id,
                deleted: false,
                status: "active"
            }).sort({ position: "desc" }).limit(5)
            related = productsHelper.priceNewProducts(related.filter(item => item.id !== product.id).slice(0, 4))
        }

        res.render("client/pages/product/detail", {
            pageTitle: product.title,
            product: product,
            related: related

        });
    } catch (error) {
        res.redirect(`/product`);

    }
}

// [GET] /product/:slugCategory
module.exports.category = async (req, res) => {
    try {
        const category = await ProductCategory.findOne({
            slug: req.params.slugCategory,
            status: "active",
            deleted: false,
        })

        const listSubCategory = await productsCategoryHelper.getSubCategory(category.id);

        const listSubCategoryId = listSubCategory.map(item => item.id);


        const products = await Product.find({
            product_category_id: {$in: [category.id, ...listSubCategoryId]},
            status: "active",
            deleted: false
        }).sort({position: "desc"})

        const newProducts = productsHelper.priceNewProducts(products)
        const all = await Product.find({ status: "active", deleted: false }).select("product_category_id")

        res.render("client/pages/product/index", {
            pageTitle: category.title,
            categories: categoryView(res.locals.layoutProductsCategory, all),
            total: all.length,
            products: sortProducts(newProducts, req.query.sort),
            sort: req.query.sort || "",
            activeSlug: category.slug,
        });
    } catch (error) {
        console.error('Lỗi khi tìm kiếm danh mục');
        res.status(404).send("Không tìm thấy danh mục");
    }
}

