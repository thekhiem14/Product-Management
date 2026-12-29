// Nạp dữ liệu minh họa bằng tay vào database khai báo trong MONGO_URL (.env)
//   npm run seed                        chỉ thêm, không sửa hay xóa dữ liệu đang có
//   npm run seed -- --an-du-lieu-cu     đồng thời chuyển sản phẩm, danh mục cũ sang "Dừng hoạt động"
const path = require("path")
require("dotenv").config({ path: path.join(__dirname, "..", ".env") })
const mongoose = require("mongoose")
const seedDemo = require("./demo")

async function main() {
  const url = process.env.MONGODB_URI || process.env.MONGO_URL
  if (!url) throw new Error("Chưa có MONGO_URL trong file .env")
  await mongoose.connect(url)
  const result = await seedDemo({ hideOld: process.argv.includes("--an-du-lieu-cu"), force: true })
  console.log(`Đã thêm ${result.added} sản phẩm; ẩn ${result.hidden.products} sản phẩm và ${result.hidden.categories} danh mục cũ.`)
}

main()
  .catch((error) => {
    console.error("Nạp dữ liệu thất bại:", error.message)
    process.exitCode = 1
  })
  .finally(() => mongoose.disconnect())
