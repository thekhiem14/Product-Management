# Product Management

## Application Overview
A product management web application built using the **MVC** architecture.  

## Technologies Used
- **Node.js**  
- **Express**  
- **MongoDB**  
- **Pug**  

# Features of the Product Management Web Application  

## Product Management  
- **Detailed product pages** for clients and admins.  
- **Search**, filter by status, and pagination.  
- **Reorder** and update product statuses.  
- **Create**, edit, delete products (supports batch creation).  

## Category Management  
- **Manage product categories**.  
- Integrated **TinyMCE rich-text editor**.  

## User and Role Management  
- **Login and logout** functionality.  
- **Role-based user access control**.  
- Added **middleware** for private route protection.  
- Integrated **authorization**.  

## User Interface and Experience  
- Display **notifications**.  
- **Checkout** and shopping cart pages.  

## Installation  

1. Clone the repository:  
   ```bash
   git clone https://github.com/thekhiem14/Product-Management.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm start
   ```
4. Access the application at:
   http://localhost:3000/

## Deployment on Vercel

The application is deployed on Vercel and can be accessed at: https://product-clc.vercel.app/

## Dữ liệu demo

Lần khởi động đầu tiên, web tự thêm 8 danh mục, 46 sản phẩm minh họa và chuyển sản phẩm, danh mục cũ sang "Dừng hoạt động" (không xóa, bật lại được trong trang admin). Muốn tắt: đặt `SEED_DEMO=off`.

Chạy bằng tay:

```bash
npm run seed                      # chỉ thêm
npm run seed -- --an-du-lieu-cu   # thêm và ẩn dữ liệu cũ
```
