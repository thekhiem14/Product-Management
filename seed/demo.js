// Nạp dữ liệu minh họa. Chạy được nhiều lần mà không tạo trùng (ID cố định theo tên).
const crypto = require("crypto")
const mongoose = require("mongoose")
const catalog = require("./data")

const FLAG = "demo-v1"

const slugify = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
const image = (title) => `/images/seed/${slugify(title)}.svg`
const fixedId = (text) => new mongoose.Types.ObjectId(crypto.createHash("md5").update(FLAG + text).digest("hex").slice(0, 24))
const insertIfMissing = (doc) => ({ updateOne: { filter: { _id: doc._id }, update: { $setOnInsert: doc }, upsert: true } })

// Chỉ chạy một lần cho mỗi database (trừ khi force). hideOld: chuyển dữ liệu cũ sang "Dừng hoạt động", không xóa.
module.exports = async function seedDemo({ hideOld = false, force = false } = {}) {
  await mongoose.connection.asPromise()
  const db = mongoose.connection.db
  const flags = db.collection("seed-flags")
  if (!force && (await flags.findOne({ _id: FLAG }))) return { skipped: true }

  const products = db.collection("product")
  const categories = db.collection("product-category")
  const now = new Date()

  const oldCategories = await categories.find({ deleted: false }).toArray()
  const usedCategorySlugs = new Set((await categories.find({}).toArray()).map((c) => c.slug))
  const usedProductSlugs = new Set((await products.find({}).toArray()).map((p) => p.slug))
  const [last] = await products.find({}).sort({ position: -1 }).limit(1).toArray()
  const basePosition = (last && Number(last.position)) || 0

  const newCategories = []
  const newProducts = []
  const categoryIds = []
  const productIds = []

  catalog.forEach((group, index) => {
    // Danh mục trùng tên đã có sẵn thì dùng lại
    let category = oldCategories.find((c) => c.title === group.title)
    if (!category) {
      const slug = slugify(group.title)
      category = {
        _id: fixedId(group.title),
        title: group.title,
        parent_id: "",
        description: `Danh mục ${group.title} (dữ liệu minh họa)`,
        thumbnail: image(group.products[0][0]),
        status: "active",
        position: index + 1,
        slug: usedCategorySlugs.has(slug) ? `${slug}-demo` : slug,
        deleted: false,
        createdAt: now,
        updatedAt: now
      }
      newCategories.push(category)
    }
    categoryIds.push(category._id)

    group.products.forEach(([title, price, discountPercentage, stock, featured, , , features], order) => {
      const _id = fixedId(title)
      const slug = slugify(title)
      productIds.push(_id)
      newProducts.push({
        _id: _id,
        title: title,
        product_category_id: String(category._id),
        description: `<ul>${features.split("|").map((f) => `<li>${f}</li>`).join("")}</ul><p><em>Sản phẩm minh họa cho dự án demo.</em></p>`,
        price: price,
        discountPercentage: discountPercentage,
        stock: stock,
        thumbnail: image(title),
        status: "active",
        featured: featured ? "1" : "0",
        // Xếp xen kẽ giữa các danh mục để mục "mới nhất" không toàn một loại
        position: basePosition + order * catalog.length + (catalog.length - index),
        slug: usedProductSlugs.has(slug) ? `${slug}-demo` : slug,
        createdBy: { createdAt: now },
        updatedBy: [],
        deleted: false,
        createdAt: now,
        updatedAt: now
      })
    })
  })

  if (newCategories.length) await categories.bulkWrite(newCategories.map(insertIfMissing))
  const result = await products.bulkWrite(newProducts.map(insertIfMissing))

  let hidden = { products: 0, categories: 0 }
  if (hideOld) {
    const p = await products.updateMany({ _id: { $nin: productIds }, deleted: false }, { $set: { status: "inactive" } })
    const c = await categories.updateMany({ _id: { $nin: categoryIds }, deleted: false }, { $set: { status: "inactive" } })
    hidden = { products: p.modifiedCount, categories: c.modifiedCount }
  }

  await flags.updateOne({ _id: FLAG }, { $set: { at: now } }, { upsert: true })
  return { added: result.upsertedCount, hidden }
}

module.exports.image = image
