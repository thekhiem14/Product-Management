// Ảnh chụp thật từ Unsplash (giấy phép Unsplash, dùng miễn phí). Trình duyệt tải trực tiếp từ images.unsplash.com.
const url = (id, size) => `https://images.unsplash.com/photo-${id}?w=${size}&h=${size}&fit=crop&q=75&auto=format`

const products = {
  "Nova X5 Pro 256GB": "1787734081268-01a06df25f4a",
  "Nova X5 128GB": "1511707171634-5f897ff02aa9",
  "Nova Lite 3": "1598327105666-5b89351aff97",
  "Nova Fold 2": "1724323184361-539f7d8b3b01",
  "Nova Mini 2": "1634403665481-74948d815f03",
  "Nova Max 512GB": "1580910051074-3eb694886505",
  "Orion Air 13": "1496181133206-80ce9b88a853",
  "Orion Pro 16": "1541807084-5c52b6b3adef",
  "Orion Student 14": "1484788984921-03950022c9ef",
  "Orion Game 15": "1525547719571-a2d4ac8945e2",
  "Orion Flex 14": "1531297484001-80022131f5a1",
  "Orion Work 15": "1498050108023-c5249f4df085",
  "Vela Tab 11": "1637152736123-8a027366b07a",
  "Vela Tab Pro 13": "1623126908029-58cb08a2b272",
  "Vela Tab Kids": "1604399852419-f67ee7d5f2ef",
  "Vela Note 10": "1625864667534-aa5208d45a87",
  "Vela Read 7": "1662306477863-19133c2b2d39",
  "Tai nghe Aster Over 700": "1618366712010-f4ae9c647dcb",
  "Tai nghe Aster Buds 2": "1655560378428-7605bda51749",
  "Loa Aster Go": "1582978571763-2d039e56f0c3",
  "Loa thanh Aster Bar": "1650014803692-b7926660aacb",
  "Micro Aster Cast": "1660631228116-b3643559f611",
  "Tai nghe Aster Kids": "1613040809024-b4ef7ba99bc3",
  "Lumi Watch S3": "1546868871-7041f2a55e12",
  "Lumi Watch Sport": "1609096458733-95b38583ac4e",
  "Lumi Band 5": "1660844817855-3ecc7ef21f12",
  "Lumi Watch Classic": "1632794716789-42d9995fb5b6",
  "Lumi Watch Kid": "1617043983671-adaadcaa2460",
  "Bàn phím cơ Koru K75": "1618384887929-16ec33fab9ef",
  "Chuột Koru M2": "1658070429465-848c0796abf3",
  "Màn hình Koru View 27": "1587831990711-23ca6441447b",
  "Webcam Koru Cam": "1623949556303-b0d17d198863",
  "Ổ cứng Koru SSD 1TB": "1577538926210-fc6cc624fde2",
  "Hub Koru 7 trong 1": "1616578273461-3a99ce422de6",
  "Đèn bàn Mori Glow": "1526040652367-ac003a0475fe",
  "Ghế công thái học Mori Sit": "1776548759455-310ef8cd49ec",
  "Bình giữ nhiệt Mori 750ml": "1602143407151-7111542de6e8",
  "Ấm siêu tốc Mori 1,7L": "1738520420652-0c47cea3922b",
  "Máy lọc không khí Mori Air": "1765153155226-f617921051b3",
  "Quạt bàn Mori Breeze": "1665298455913-dd43714f5ad1",
  "Áo thun Rino Basic": "1651761179569-4ba2aa054997",
  "Áo hoodie Rino Cozy": "1620799140188-3b2a02fd9a77",
  "Balo Rino City 22L": "1553062407-98eeb64c6a62",
  "Giày Rino Run": "1608231387042-66d1773070a5",
  "Mũ lưỡi trai Rino": "1521369909029-2afed882baee",
  "Túi tote Rino Canvas": "1574365569389-a10d488ca3fb"
}

const categories = {
  "Điện thoại": "1523206489230-c012c64b2b48",
  "Laptop": "1525547719571-a2d4ac8945e2",
  "Máy tính bảng": "1628591459313-a64214c5bfac",
  "Âm thanh": "1609081219090-a6d81d3085bf",
  "Đồng hồ thông minh": "1579586337278-3befd40fd17a",
  "Phụ kiện máy tính": "1595044426077-d36d9236d54a",
  "Nhà cửa và đời sống": "1753932847231-7949af383b98",
  "Thời trang": "1489987707025-afc232f7ea0f"
}

module.exports.product = (title) => products[title] && url(products[title], 700)
module.exports.category = (title) => categories[title] && url(categories[title], 1000)
