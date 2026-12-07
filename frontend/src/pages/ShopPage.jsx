import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ShopPage.css';
import Footer from '../Component/Footer';

const PRODUCTS = [
  { id: 1, name: 'Nokia 105 4G', rawPrice: 650000, price: '650.000đ', image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTBtN9-g0MDhfDqgv9PXu-KZAKVHJKSLv5eGe766Y86V2qP0g8T8NffCOlYgdkyonBScZiSv2nrh_yLO3QjB0kb6J7DcVnPhCII3t6E0uUcFHBdFFad9SUUee-lxKGMKUT227x_RA&usqp=CAc', category: 'Phím bấm', specs: 'Màn hình 1.8 inch, 2 SIM 4G VoLTE, Nghe đài FM không cần tai nghe, Pin 1450 mAh.',
  variants: [
      { color: 'Xanh', image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTBtN9-g0MDhfDqgv9PXu-KZAKVHJKSLv5eGe766Y86V2qP0g8T8NffCOlYgdkyonBScZiSv2nrh_yLO3QjB0kb6J7DcVnPhCII3t6E0uUcFHBdFFad9SUUee-lxKGMKUT227x_RA&usqp=CAc' },
      { color: 'Đen', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSinXYNW7wuIiz_WII4qdsOoUxXOZT-QCxqwIcUpMg2ag&s=10' },
      { color: 'Đỏ', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6GonirpOy6aTov-s5Nx6ySqd5xjpjvu_omTvIxb8K8w&s=10' }
    ]},
  { id: 2, name: 'Nokia 3310 (2017)', rawPrice: 1050000, price: '1.050.000đ', image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ1OEAmUcSguANzs4b-okwzd5126sleLlx8M8Nw-_jV4gHAU77UT-Qs0U2K14yH8odEOKhJTiI-KNpy3jqXQUzDAF1P-CWOOLi35fDQ4GiPSrBGwlTc4w_g0qmUDR6KL_2RgE4gyOs&usqp=CAc', category: 'Phím bấm', specs: 'Màn hình màu 2.4 inch, Camera 2MP, Game Rắn săn mồi huyền thoại, Pin chờ cả tháng.',
    variants: [
      { color: 'Trắng đen', image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ1OEAmUcSguANzs4b-okwzd5126sleLlx8M8Nw-_jV4gHAU77UT-Qs0U2K14yH8odEOKhJTiI-KNpy3jqXQUzDAF1P-CWOOLi35fDQ4GiPSrBGwlTc4w_g0qmUDR6KL_2RgE4gyOs&usqp=CAc' },
      { color: 'Xanh', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNbZ1PE-fnIZQwEgzqB6ka2L50l9BWNmFl0GE2aYGj_w&s=10' },
      { color: 'Vàng', image: 'https://bizweb.dktcdn.net/100/655/213/products/3310-vang.png?v=1773313856163' }
    ]
  },
  { id: 3, name: 'Nokia 8210 4G', rawPrice: 1290000, price: '1.290.000đ', image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcReEOTYBlyijtWAui8OOxy_w7xS0MdMX1g1fv3ZUeyM1QLzOvtqI2S3Fyj4BdxQ8_x8ydeeFEHcESyDARzOgnHTCVM6bNtfjBUZAE-nvjp-ofsnxbpYEpX6zGAi3Lw2rorV0TYFQEg&usqp=CAc', category: 'Phím bấm', specs: 'Thiết kế cổ điển tái sinh, Màn hình 2.8 inch, Trình phát nhạc MP3, Kết nối 4G siêu nhanh.',
    variants: [
      { color: 'Trắng đen', image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcReEOTYBlyijtWAui8OOxy_w7xS0MdMX1g1fv3ZUeyM1QLzOvtqI2S3Fyj4BdxQ8_x8ydeeFEHcESyDARzOgnHTCVM6bNtfjBUZAE-nvjp-ofsnxbpYEpX6zGAi3Lw2rorV0TYFQEg&usqp=CAc' },
      { color: 'Nâu đỏ', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRYXmSOt6ffFNQDgkLDLn1wavEacI_WtwS88CD8YZ4lw&s=10' },
      { color: 'Xanh', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1opzdyZc8zrTu5rMHwRdAzLb94H992LYnI_H3950JcQ&s=10' }
    ]
  },
  { id: 4, name: 'Nokia 220', rawPrice: 890000, price: '890.000đ', image: 'https://cdn2.cellphones.com.vn/x/media/catalog/product/n/o/nokia-220-4g_9_.png', category: 'Phím bấm', specs: 'Loa ngoài cực to, Phím bấm số lớn, Đèn pin siêu sáng, Thích hợp cho người lớn tuổi.',
    variants: [
      { color: 'Cam', image: 'https://cdn2.cellphones.com.vn/x/media/catalog/product/n/o/nokia-220-4g_9_.png' },
      { color: 'Đen', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh-AK_gMZkq2pUPTh67jIuq8_hnDQJiHPfBw3Tj9gsNQ&s' },
    ]
  },
  
  { id: 5, name: 'Iphone XS', rawPrice: 4500000, price: '4.500.000đ', image: 'https://apple.ngocnguyen.vn/cdn/images/202304/goods_img/iphone-xs-max-quoc-te-99-P3660-1680950352358.jpg', category: 'Apple', specs: 'Màn hình OLED 5.8 inch, Chip Apple A12 Bionic, Camera kép 12MP, Face ID, Chống nước IP68',
    variants: [
      { color: 'Trắng', image: 'https://apple.ngocnguyen.vn/cdn/images/202304/goods_img/iphone-xs-max-quoc-te-99-P3660-1680950352358.jpg' },
      { color: 'Vàng gold', image: 'https://techland.com.vn/public_folder/folder_image/uploads/upload/san_pham/iphone/iphone-xs-xsmax-xr/xs/iphone-xs-gold.jpg' },
    ]
  },
  { id: 6, name: 'Iphone 12 Pro max', rawPrice: 7800000, price: '7.800.000đ', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpjvZnKMRpfdXhYpivnOKlVEzesX_HrvLRBzGIcJc3TA&s=10', category: 'Apple', specs: 'Màn hình OLED Super Retina XDR 6.7 inch, Chip Apple A14 Bionic, Camera ba 12MP, Face ID, Chống nước IP68.',
    variants: [
      { color: 'Xám', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpjvZnKMRpfdXhYpivnOKlVEzesX_HrvLRBzGIcJc3TA&s=10' },
      { color: 'Xanh', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR96VxTXNIEwKTauigrt1kNVozka7H1YM_s-cL0M-FUxg&s=10' },
      { color: 'Vàng Gold', image: 'https://bizweb.dktcdn.net/thumb/1024x1024/100/517/334/products/iphone-12-promaxvang.jpg?v=1716524802260'},
    ]
  },

  { id: 7, name: 'Xiaomi Redmi 13C', rawPrice: 3090000, price: '3.090.000đ', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS85bvWkuZIL5Y_zg3fdh9WOpaafj5RcX1ooNYHDrii1w&s', category: 'Xiaomi', specs: 'Màn hình 6.74 inch 90Hz, Camera AI 50MP, Chip MediaTek Helio G85, Pin 5000 mAh sạc 18W.',
    variants: [
      { color: 'Đen', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS85bvWkuZIL5Y_zg3fdh9WOpaafj5RcX1ooNYHDrii1w&s' },
      { color: 'Trắng', image: 'https://clickbuy.com.vn/uploads/pro/xiaomi-redmi-13chtml-8352-mlvg-1024x1024-197464.jpg' },
      { color: 'Xanh lá', image: 'https://dungmobi.com/wp-content/uploads/2024/07/15200556/dien-thoai-xiaomi-redmi-13c-6gb-128gb-xanh-la-300x300.png'},
    ]
  },
  { id: 8, name: 'Realme Note 50', rawPrice: 2490000, price: '2.490.000đ', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdo62YRaXLfzbEowNJYAZR-ReKZMCpZA7KZ-ckvj-mwA&s=10', category: 'Realme', specs: 'Kháng nước bụi IP54, Màn hình 90Hz mượt mà, Thân máy siêu mỏng 7.99mm, Pin 5000 mAh.',
    variants: [
      { color: 'Đen', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdo62YRaXLfzbEowNJYAZR-ReKZMCpZA7KZ-ckvj-mwA&s=10' },
      { color: 'Xanh', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ87lTTEpTmcJYXgT1jx-7E0a9P2Ernrmpjo6XTET05wA&s=10'},
    ]
  },
  { id: 9, name: 'OPPO Reno 16', rawPrice: 3190000, price: '3.190.000đ', image: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-reno16f-pop-white-9.jpg', category: 'OPPO', specs: 'Màn hình AMOLED 6.32 inch 120Hz, Chip Snapdragon 7 Gen 4, RAM 8GB, Camera ba 50MP, Pin 6700mAh, Sạc nhanh 80W.',
    variants: [
      { color: 'Trắng', image: 'https://cdn.viettablet.com/images/news/78/oppo-reno16-gia-bao-nhieu-1.jpg' },
      { color: 'Tím', image: 'https://cdn.hstatic.net/products/1000063620/163_4a99b97886614ef7834f12923d8ddc88_1024x1024.png'},
      { color: 'Xanh', image: 'https://www.duchuymobile.com/images/detailed/93/oppo-reno16-pro_nwld-ua.jpg'},
    ]
  },
  { id: 10, name: 'Samsung Galaxy A05', rawPrice: 2890000, price: '2.890.000đ', image: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/a/0/a05trang.jpg', category: 'Samsung', specs: 'Màn hình 6.7 inch HD+, Camera 50MP sắc nét, Chip MediaTek Helio G85, Hỗ trợ sạc nhanh 25W.',
    variants: [
      { color: 'Trắng', image: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/a/0/a05trang.jpg' },
      { color: 'Đen', image: 'https://minhtuanmobile.com/uploads/products/240518031322-samsung-galaxy-a05-4gb-128gb-black.png'},
    ]
  },

  { id: 11, name: 'Samsung Galaxy A55 5G', rawPrice: 9990000, price: '9.990.000đ', image: 'https://image.anhducdigital.vn/di-dong/dien-thoai/samsung/galaxy-a55/samsung-galaxy-a55-11.jpg', category: 'Samsung', specs: 'Khung kim loại sang trọng, Màn hình Super AMOLED 120Hz, Chip Exynos 1480, Kháng nước IP67.',
    variants: [
      { color: 'Hồng nhạt', image: 'https://image.anhducdigital.vn/di-dong/dien-thoai/samsung/galaxy-a55/samsung-galaxy-a55-11.jpg' },
      { color: 'Trắng', image: 'https://minhtuanmobile.com/uploads/products/240325043628-samsung-galaxy-a55-5g-8gb-128gb-1.png'},
    ]
  },
  { id: 12, name: 'iPhone 13 128GB', rawPrice: 13990000, price: '13.990.000đ', image: 'https://cdn2.fptshop.com.vn/unsafe/828x0/filters:format(webp):quality(75)/2022_3_30_637842470242656074_iphone-13-white.jpg', category: 'Apple', specs: 'Màn hình Super Retina XDR OLED 6.1 inch, Chip Apple A15 Bionic, Chế độ quay phim Điện ảnh Cinematic.',
    variants: [
      { color: 'Trắng', image: 'https://cdn2.fptshop.com.vn/unsafe/828x0/filters:format(webp):quality(75)/2022_3_30_637842470242656074_iphone-13-white.jpg' },
      { color: 'Vàng gold', image: 'https://cdn2.fptshop.com.vn/unsafe/828x0/filters:format(webp):quality(75)/2022_4_19_637859769705793853_iPhone%2013%20Promax%20(2).jpg'},
      { color: 'Hồng', image: 'https://cdn2.fptshop.com.vn/unsafe/828x0/filters:format(webp):quality(75)/2022_3_30_637842470238437307_iphone-13-pink.jpg'},
    ]
  },
  { id: 13, name: 'Xiaomi Redmi Note 13', rawPrice: 9400000, price: '9.490.000đ', image: 'https://clickbuy.com.vn/uploads/product-variant/2_55209.jpg', category: 'Xiaomi', specs: 'Màn hình cong AMOLED 120Hz 1.5K, Camera 200MP OIS, Sạc siêu tốc HyperCharge 120W.',
    variants: [
      { color: 'Xanh', image: 'https://clickbuy.com.vn/uploads/product-variant/2_55209.jpg' },
      { color: 'Vàng nhạt', image: 'https://cdn.clickbuy.com.vn/uploads/pro/2_52992.jpg'},
    ]
  },
  { id: 14, name: 'Realme GT8 Pro', rawPrice: 8490000, price: '8.490.000đ', image: 'https://sonpixel.vn/wp-content/uploads/2025/10/realme-gt8-pro.webp', category: 'Realme', specs: 'Màn hình AMOLED 6.79 inch 144Hz, Chip Snapdragon 8 Elite Gen 5, RAM 16GB, Camera ba 50MP/50MP/200MP, Pin 7000mAh, Sạc nhanh 120W.',
    variants: [
      { color: 'Trắng', image: 'https://sonpixel.vn/wp-content/uploads/2025/10/realme-gt8-pro.webp' },
      { color: 'Xanh than', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiH2m-xNaws5tH1edsIRtGujESjKIfMsvCz6U30izCAYsIzUHzgcEdbS4i&s=10'},
    ]
  },

  { id: 15, name: 'Iphone 14 Pro Max', rawPrice: 24990000, price: '24.990.000đ', image: 'https://product.hstatic.net/200000032816/product/14pm-purple_14a9f4c868fa4f14890c648ef044be3d_master.png', category: 'Apple', specs: 'Màn hình OLED Super Retina XDR 6.1 inch 120Hz, Chip Apple A16 Bionic, Camera ba 48MP, Dynamic Island, Face ID, Chống nước IP68.',
    variants: [
      { color: 'Đen', image: 'https://product.hstatic.net/200000032816/product/14pm-purple_14a9f4c868fa4f14890c648ef044be3d_master.png' },
      { color: 'Trắng', image: 'https://irepair-mobiles.co.uk/wp-content/uploads/2023/08/iPhone-14-Pro-Max-New-A-Grade-Unlocked-128GB-Silver.jpg'},
    ]
  },
  { id: 16, name: 'iPhone 15 Pro Max', rawPrice: 29990000, price: '29.990.000đ', image: 'https://www.itoo.it/cdn/shop/files/iPhone15ProTitanioBianco.jpg?v=1747561089&width=1920', category: 'Apple', specs: 'Màn hình 6.7 inch Super Retina XDR, Chip A17 Pro, Khung Titanium, Camera Zoom 5x, Pin 4422 mAh.',
    variants: [
      { color: 'Trắng', image: 'https://www.itoo.it/cdn/shop/files/iPhone15ProTitanioBianco.jpg?v=1747561089&width=1920' },
      { color: 'Đen', image: 'https://bizweb.dktcdn.net/thumb/1024x1024/100/517/334/products/ip-15-pro-max-mhm-xanh-9a4ac8db5bb34883956fc0704320830f-grande-f3c2eec1-29c9-4d80-804d-95b2dd812f46.jpg?v=1716308540803' },
      { color: 'Titanium', image: 'https://www.phonemart.ng/wp-content/uploads/2024/06/15-promax2.jpeg' },
      ]
  },
  { id: 17, name: 'Samsung Galaxy S24 Ultra', rawPrice: 26990000, price: '26.990.000đ', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcgQwKfwzGqSYMM_gR9wOwCNNg2cI0HxelwuMWdu573g&s=10', category: 'Samsung', specs: 'Dynamic AMOLED 2X 6.8 inch 120Hz, Snapdragon 8 Gen 3, Bút S-Pen tích hợp, Camera 200MP AI.',
    variants: [
      { color: 'Xám', image: 'https://images.samsung.com/is/image/samsung/p6pim/vn/2401/gallery/vn-galaxy-s24-s928-sm-s928bztqxxv-539307591?$624_624_PNG$' },
      { color: 'Đen', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcgQwKfwzGqSYMM_gR9wOwCNNg2cI0HxelwuMWdu573g&s=10' },
      { color: 'Vàng',image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGIIrjkdTBGoY-YRUsWH1ZJzpattNdNbatCTPlUbtiC5TK7c60UtSkzAk&s=10' },
      ]
  },
  { id: 18, name: 'Vivo V50 Lite 5G', rawPrice: 22490000, price: '22.490.000đ', image: 'https://cdn1.viettelstore.vn/Images/Product/ProductImage/543593845.jpeg', category: 'Vivo', specs: 'Màn hình AMOLED 6.77 inch 120Hz, Chip MediaTek Dimensity 6300, RAM 8GB, Camera sau 50MP + 8MP, Pin 6500mAh, Sạc nhanh 90W.',
    variants: [
      { color: 'Đen', image: 'https://bizweb.dktcdn.net/100/312/636/products/2-55248.jpg?v=1760705946910' },
      { color: 'Tím', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYKsLgNws9fyVQGPsHcn2aGuZIByIdM_ocNoX3l_g5yA&s=10' },
      { color: 'Vàng',image: 'https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1744103027626/e506c9820501690dd40ff9088c16f833.png' },
      ]
  },
  { id: 19, name: 'Xiaomi 14 Ultra', rawPrice: 24990000, price: '24.990.000đ', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh9qKdQwH_zhfq0vxF1QZ_r8kpZ59zlxL8hoWexKUB4A&s=10', category: 'Xiaomi', specs: 'Ống kính quang học Leica 4 camera, Cảm biến 1-inch Sony LYT-900, Sạc siêu nhanh 90W.',
    variants: [
      { color: 'Xanh', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh9qKdQwH_zhfq0vxF1QZ_r8kpZ59zlxL8hoWexKUB4A&s=10' },
      { color: 'Trắng', image: 'https://cdn2.cellphones.com.vn/x/media/catalog/product/x/i/xiaomi-14-ultra.png' },
      { color: 'Đen',image: 'https://wmw-eshop-prod.s3.amazonaws.com/images/products/5239/larges/Xiaomi_14_Ultra_Black.jpg?1718006088' },
      ]
  },
  { id: 20, name: 'Iphone 17 Pro Max', rawPrice: 39990000, price: '39.990.000đ', image: 'https://halomobile.vn/wp-content/uploads/2025/09/iPhone-17-Pro-Max-mau-cam-min.png', category: 'Apple', specs: 'Màn hình OLED Super Retina XDR 6.9 inch 120Hz, Chip Apple A19 Pro, Camera ba 48MP, Dynamic Island, Face ID, Chống nước IP68.',
    variants: [
      { color: 'Cam', image: 'https://halomobile.vn/wp-content/uploads/2025/09/iPhone-17-Pro-Max-mau-cam-min.png' },
      { color: 'Bạc Titanium', image: 'https://cdn2.fptshop.com.vn/unsafe/iphone_17_pro_max_silver_1_7b25d56e26.png' },
      { color: 'Xanh than',image: 'https://minhtuanmobile.com/uploads/products/251227020957-iphone-17-pro-max-1tb.jpg' },
      ]
  }
];
export default function ShopPage() {
  const [userOrders, setUserOrders] = useState([]);
  const [notification, setNotification] = useState(null);
  // State Lịch sử mua hàng
  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [customerOrders, setCustomerOrders] = useState([]);
  // State quản lý Modal Đánh giá sản phẩm (1-5 sao)
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewProductId, setReviewProductId] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  // Hàm tải danh sách đơn hàng thực tế từ Backend MySQL
  const fetchUserOrders = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/orders');
      const data = await res.json();
      if (Array.isArray(data)) {
        const savedUser = localStorage.getItem('user');
        const currentUser = savedUser ? JSON.parse(savedUser) : null;
        const userEmail = currentUser?.email || currentUser?.username || '';
        // Lọc các đơn hàng thuộc về người dùng VÀ LOẠI BỎ ĐƠN ĐÃ HỦY
        const myOrders = data.filter(order => {
          const orderCustomer = order.customer || order.email || order.customerName;
          const isMyOrder =
            (order.email && order.email === userEmail) ||
            (orderCustomer && userEmail && orderCustomer.toLowerCase().includes(userEmail.split('@')[0].toLowerCase()));
          return isMyOrder && order.status !== 'Đã hủy';
        });
        setUserOrders(myOrders);
        setCustomerOrders(myOrders);
        return myOrders;
      } else {
        setUserOrders([]);
        setCustomerOrders([]);
      }
    } catch (err) {
      console.error('Lỗi lấy lịch sử đơn hàng từ MySQL:', err);
      setUserOrders([]);
      setCustomerOrders([]);
    }
  };
  // Hàm xử lý khi bấm nút Lịch Sử Đơn Hàng trên Header
  const handleOpenOrderHistory = async () => {
    const dbOrders = await fetchUserOrders();
    if (!dbOrders || dbOrders.length === 0) {
      try {
        const savedOrders = localStorage.getItem('orders');
        const allOrders = savedOrders ? JSON.parse(savedOrders) : [];
        const savedUser = localStorage.getItem('user');
        const currentUser = savedUser ? JSON.parse(savedUser) : null;
        if (currentUser) {
          const userIdentifier = currentUser.email || currentUser.username || currentUser.name;
          const myLocalOrders = allOrders.filter((order) => {
            const orderCustomer = order.customer || order.email || order.username;
            return orderCustomer && userIdentifier && 
                (orderCustomer === userIdentifier || orderCustomer === currentUser.email?.split('@')[0]);
          });
          setCustomerOrders(myLocalOrders);
        }
      } catch (error) {
        console.error('Lỗi đọc localStorage:', error);
      }
    }
    setShowOrderHistory(true);
  };
  // --- HÀM GỬI ĐÁNH GIÁ SẢN PHẨM ---
  const handleSendReview = async (e) => {
  e.preventDefault();
  
  // Đảm bảo luôn lấy được user_id chuẩn hoặc ID mặc định
  const savedUser = localStorage.getItem('user');
  const currentUser = savedUser ? JSON.parse(savedUser) : null;
  const currentUserId = currentUser?.id || currentUser?.user_id || 1; 
  // Lấy product_id hợp lệ (nếu chưa có thì lấy mặc định 1)
  const finalProductId = reviewProductId || 1;
  try {
    const res = await fetch('http://localhost:5000/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        product_id: Number(finalProductId),
        user_id: Number(currentUserId),
        rating: Number(reviewRating),
        comment: reviewComment,
        order_id: selectedOrderId
      })
    });
    const data = await res.json();
    if (res.ok) {
      alert('🌟 Cảm ơn bạn đã đánh giá sản phẩm!');
      setShowReviewModal(false);
      setReviewComment('');
      setReviewRating(5);
      if (typeof fetchCustomerOrders === 'function') {
        fetchCustomerOrders();
      }
    } else {
      alert(`Gửi thất bại: ${data.message || 'Lỗi dữ liệu'}`);
    }
  } catch (err) {
    console.error('Lỗi kết nối API đánh giá:', err);
    alert('Không thể kết nối đến máy chủ Backend (Lỗi mạng)!');
  }
};
  // --- HÀM HỦY ĐƠN HÀNG ---
  const handleCancelOrder = async (orderId) => {
    if (window.confirm(`Bạn có chắc chắn muốn hủy đơn hàng #${orderId}?`)) {
      try {
        const res = await fetch(`http://localhost:5000/api/orders/${orderId}/cancel`, {
          method: 'PUT'
        });
        if (res.ok) {
          if (typeof fetchUserOrders === 'function') {
            await fetchUserOrders();
          }
          setCustomerOrders((prevOrders) =>
            prevOrders.filter((order) => {
              const currentId = order.id || order.order_code;
              return currentId !== orderId;
            })
          );
          alert('Đã hủy đơn hàng thành công!');
        } else {
          alert('Hủy đơn hàng thất bại!');
        }
      } catch (error) {
        console.error('Lỗi khi hủy đơn hàng:', error);
        alert('Không thể kết nối đến máy chủ Backend!');
      }
    }
  };
 // 3. Effect quản lý Thông báo
useEffect(() => {
  const checkAndShowNotification = () => {
    const savedNotice = localStorage.getItem('latest_notification');
    if (savedNotice) {
      try {
        const parsedNotice = JSON.parse(savedNotice);
        setNotification(parsedNotice.message);
        localStorage.removeItem('latest_notification');
        setTimeout(() => {
          setNotification(null);
        }, 4000);
      } catch (e) {
        console.error("Lỗi parse notification:", e);
      }
    }
  };
  checkAndShowNotification();
  const handleCustomEvent = (e) => {
    if (e.detail?.message) {
      setNotification(e.detail.message);
      setTimeout(() => setNotification(null), 4000);
    } else {
      checkAndShowNotification();
    }
  };
  const handleStorageEvent = (e) => {
    if (e.key === 'latest_notification') {
      checkAndShowNotification();
    }
  };
  window.addEventListener('order_status_updated', handleCustomEvent);
  window.addEventListener('storage', handleStorageEvent);
  return () => {
    window.removeEventListener('order_status_updated', handleCustomEvent);
    window.removeEventListener('storage', handleStorageEvent);
  };
}, []);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')) || { email: 'Khách hàng' };
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [products, setProducts] = useState([]);
  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/products');
      const data = await res.json();
      setProducts([...data].reverse()); 
    } catch (err) {
      console.error('Lỗi tải sản phẩm từ CSDL MySQL:', err);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [currentInvoice, setCurrentInvoice] = useState(null);
  const [shippingInfo, setShippingInfo] = useState({
    fullName: user.email ? user.email.split('@')[0] : '',
    phone: '',
    address: '',
    paymentMethod: 'COD'
  });
  const categories = ['Tất cả', 'Phím bấm', 'Apple', 'Samsung', 'Xiaomi', 'Khác'];
  const confirmLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/'); 
  };
  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    if (product.variants && product.variants.length > 0) {
      setSelectedVariant(product.variants[0]);
    } else {
      setSelectedVariant({ color: 'Tiêu chuẩn', image: product.image || '' });
    }
  };
  const handleAddToCart = (product, variantChosen) => {
    const variant = variantChosen || (
      product.variants && product.variants.length > 0 
        ? product.variants[0] 
        : { color: 'Tiêu chuẩn', image: product.image || '' }
    );
    const rawPrice = product.price ?? product.rawPrice ?? product.gia ?? 0;
    const cleanPrice = typeof rawPrice === 'string'
      ? Number(rawPrice.replace(/[^0-9]/g, ''))
      : Number(rawPrice);
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === product.id && item.color === variant.color
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id && item.color === variant.color
            ? { ...item, quantity: item.quantity + 1, price: cleanPrice }
            : item
        );
      } else {
        return [
          ...prevCart,
          {
            ...product,
            price: cleanPrice,
            color: variant.color,
            image: variant.image || product.image,
            quantity: 1
          }
        ];
      }
    });
  };
  const updateQuantity = (id, color, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id && item.color === color) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };
  const removeFromCart = (id, color) => {
    setCart((prevCart) => prevCart.filter((item) => !(item.id === id && item.color === color)));
  };
  const totalCartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const totalPrice = cart.reduce((sum, item) => {
    const priceNum = typeof item.price === 'string'
      ? Number(item.price.replace(/[^0-9]/g, ''))
      : Number(item.price || item.rawPrice || 0);
    return sum + priceNum * (item.quantity || 1);
  }, 0);
  const handleOpenCheckout = () => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };
  const handleFinalPayment = async (e) => {
    e.preventDefault();
    const cleanTotalPrice = typeof totalPrice === 'number' ? totalPrice : Number(totalPrice.toString().replace(/[^0-9]/g, ''));
    const formattedItems = cart.map(item => {
      const itemPrice = item.price || item.rawPrice || 0;
      const cleanPrice = typeof itemPrice === 'number' ? itemPrice : Number(itemPrice.toString().replace(/[^0-9]/g, ''));
      return {
        product_id: item.id,
        quantity: item.quantity,
        price: cleanPrice,
        color: item.color || 'Tiêu chuẩn'
      };
    });
    const newOrderData = {
      user_id: user?.id || 1,
      recipient_name: shippingInfo.fullName || user.email || 'Khách hàng',
      customerName: shippingInfo.fullName || user.email || 'Khách hàng',
      email: user.email || 'khach@gmail.com',
      phone: shippingInfo.phone || '0900000000',
      shipping_address: shippingInfo.address || 'Đà Nẵng',
      total_amount: cleanTotalPrice,
      totalAmount: cleanTotalPrice,
      items: formattedItems
    };
    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrderData)
      });
      const data = await response.json();
      if (response.ok) {
        const newInvoice = {
          id: 'HD' + (data.orderId || Date.now().toString().slice(-6)),
          date: new Date().toLocaleString('vi-VN'),
          customer: shippingInfo.fullName || user.email || 'Khách hàng',
          phone: shippingInfo.phone,
          address: shippingInfo.address,
          paymentMethod: shippingInfo.paymentMethod === 'COD' ? 'Thanh toán khi nhận hàng (COD)' : 'Chuyển khoản ngân hàng',
          items: [...cart],
          totalAmount: cleanTotalPrice,
        };
        setCurrentInvoice(newInvoice);
        setCart([]);
        setIsCheckoutOpen(false);
        fetchProducts(); 
        fetchUserOrders();
        alert('🎉 Đặt hàng thành công!');
      } else {
        alert(data.message || 'Đặt hàng thất bại!');
      }
    } catch (error) {
      console.error('Lỗi khi đặt hàng:', error);
      alert('Không thể kết nối đến máy chủ Backend!');
    }
  };
  const filteredProducts = products.filter((item) => {
    const keyword = searchTerm.toLowerCase();
    const matchesSearch = item.name.toLowerCase().includes(keyword) || (item.specs && item.specs.toLowerCase().includes(keyword)); 
    if (selectedCategory === 'Tất cả') return matchesSearch;
    if (selectedCategory === 'Khác') return matchesSearch && !['Phím bấm', 'Apple', 'Samsung', 'Xiaomi'].includes(item.category);
    return matchesSearch && item.category === selectedCategory;
  });
  return (
    <div className="shop-container">
      {/* Thông báo nổi */}
      {notification && (
        <div style={{ position: 'fixed', top: '20px', right: '20px', backgroundColor: '#059669', color: '#fff', padding: '12px 20px', borderRadius: '8px', zIndex: 1000, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          🔔 {notification}
        </div>
      )}
      {/* Header */}
      <header className="shop-header">
        <div className="logo-section">
          <h2>📱 PHONE STORE</h2>
        </div>
        <div className="search-section">
          <input
            type="text"
            placeholder="Tìm kiếm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="user-section">
          <div className="user-greeting">
            <span className="greeting-text">Xin chào,</span>
            <strong className="username">{user.email ? user.email.split('@')[0] : 'Khách'}</strong>
          </div>
          <button className="cart-btn" onClick={() => setIsCartOpen(!isCartOpen)}>
            🛒 Giỏ hàng ({totalCartCount})
          </button>
          <button className="btn-order-history" onClick={handleOpenOrderHistory}>
            📜 Lịch sử
          </button>
          <button className="logout-btn" onClick={() => setShowLogoutConfirm(true)}>
            🚪 Đăng xuất
          </button>
        </div>
      </header>
      {/* Banner Chuyên Nghiệp */}
      <section className="shop-banner">
        <div className="banner-content">
          <h1>Thế Giới Điện Thoại<br/>Từ Cổ Điển Đến Hiện Đại</h1>
          <p>Chọn sắc màu ưa thích - Đa dạng sản phẩm chính hãng!</p>
        </div>
        <div className="banner-images">
          {/* Dùng trực tiếp ảnh từ Unsplash/Pexels để hiển thị 3 chiếc điện thoại cực xịn */}
          <img
            src="https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&q=80"
            alt="Nokia Vintage"
            className="img-vintage"
          />
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80"
            alt="Feature Phone"
            className="img-feature"
          />
          <img
            src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80"
            alt="iPhone Modern"
            className="img-modern"
          />
        </div>
      </section>
      {/* Thanh lọc danh mục */}
      <div className="category-filter">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    {/* Grid sản phẩm */}
<main className="shop-main">
  <h3>
    {searchTerm ? `Kết quả tìm kiếm cho "${searchTerm}" (${filteredProducts.length})` : `Danh Sách Sản Phẩm (${filteredProducts.length})`}
  </h3>
  {filteredProducts.length > 0 ? (
    <div className="product-grid">
      {filteredProducts.map((item) => {
        const localProduct = PRODUCTS.find(p =>
          p.name.trim().toLowerCase() === item.name.trim().toLowerCase()
        );
        const itemVariants = (item.variants && item.variants.length > 0)
          ? item.variants
          : (localProduct?.variants || []);
        const defaultImg =
          item.image ||
          (item.variants && item.variants.length > 0 && item.variants[0].image) ||
          localProduct?.image ||
          'https://via.placeholder.com/200';
        const formattedPrice = item.price
          ? Number(item.price).toLocaleString('vi-VN') + 'đ'
          : (localProduct?.price || '0đ');

        const isOutOfStock =
          item.stock !== undefined &&
          item.stock !== null &&
          Number(item.stock) <= 0;

        return (
          <div
            key={item.id}
            className="product-card"
            onClick={() => handleOpenModal({
              ...localProduct,
              ...item,
              price: formattedPrice,
              variants: itemVariants
            })}
          >
            {item.badge === 'hot' && (
              <span className="product-badge hot">🔥 HOT</span>
            )}
            {item.badge === 'new' && (
              <span className="product-badge new">✨ MỚI</span>
            )}
            <img src={defaultImg} alt={item.name} onError={(e) => { e.target.src = 'https://via.placeholder.com/200'; }} />
            <h4>{item.name}</h4>

            {/* ⭐ Hiển thị số sao ngẫu nhiên theo ID sản phẩm và căn giữa cân đối */}
            {(() => {
              const seed = Number(item.id) || 1;
              const randomRating = (4.3 + (seed % 8) * 0.1).toFixed(1);
              const randomCount = 5 + (seed * 3) % 41;
              return (
                <div style={{ fontSize: '13px', color: '#f59e0b', margin: '6px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  <span>⭐ {randomRating}</span>
                  <span style={{ color: '#94a3b8', fontSize: '12px' }}>({randomCount} đánh giá)</span>
                </div>
              );
            })()}

            <p className="price">{formattedPrice}</p>
            {itemVariants.length > 0 && (
              <span className="color-count-tag">{itemVariants.length} màu sắc</span>
            )}
            <button
              className="add-cart-btn"
              disabled={isOutOfStock}
              style={isOutOfStock ? { backgroundColor: '#94a3b8', cursor: 'not-allowed' } : {}}
              onClick={(e) => {
                e.stopPropagation();
                if (isOutOfStock) {
                  alert(`Sản phẩm "${item.name}" hiện đã hết hàng!`);
                  return;
                }
                handleAddToCart({ ...item, price: formattedPrice });
              }}
            >
              {isOutOfStock ? 'Hết hàng' : '+ Thêm Vào Giỏ'}
            </button>
          </div>
        );
      })}
    </div>
  ) : (
    <p style={{ textAlign: 'center', marginTop: '30px', color: '#64748b' }}>
      Không tìm thấy sản phẩm nào phù hợp.
    </p>
  )}
</main>

{/* Modal Chi Tiết Sản Phẩm */}
{selectedProduct && selectedVariant && (() => {
  const isModalOutOfStock =
    selectedProduct.stock !== undefined &&
    selectedProduct.stock !== null &&
    Number(selectedProduct.stock) <= 0;

  return (
    <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={() => setSelectedProduct(null)}>✕</button>
        <div className="modal-body">
          <div className="modal-img-container">
            <img src={selectedVariant.image} alt={selectedVariant.color} className="modal-img" />
          </div>
          <div className="modal-info">
            <span className="badge">{selectedProduct.category}</span>
            <h2>{selectedProduct.name}</h2>
            <p className="modal-price">{selectedProduct.price}</p>
            {selectedProduct.variants && selectedProduct.variants.length > 0 && (
              <div className="color-selector">
                <h4>Màu sắc đã chọn: <strong>{selectedVariant.color}</strong></h4>
                <div className="color-options">
                  {selectedProduct.variants.map((v) => (
                    <button
                      key={v.color}
                      className={`color-btn ${selectedVariant.color === v.color ? 'selected' : ''}`}
                      onClick={() => setSelectedVariant(v)}
                    >
                      {v.color}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="specs-box">
              <h4>Thông số kỹ thuật:</h4>
              <p>{selectedProduct.specs}</p>
            </div>
            <div className="modal-actions">
              <button
                className="buy-now-btn"
                disabled={isModalOutOfStock}
                style={isModalOutOfStock ? { backgroundColor: '#94a3b8', cursor: 'not-allowed' } : {}}
                onClick={() => {
                  if (isModalOutOfStock) {
                    alert(`Sản phẩm "${selectedProduct.name}" hiện đã hết hàng!`);
                    return;
                  }
                  handleAddToCart(selectedProduct, selectedVariant);
                  setSelectedProduct(null);
                }}
              >
                {isModalOutOfStock ? 'Sản phẩm đã hết hàng' : `🛒 Thêm Vào Giỏ (Màu ${selectedVariant.color})`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
})()}
      {/* MODAL ĐẶT HÀNG */}
      {isCheckoutOpen && (
        <div className="modal-overlay" onClick={() => setIsCheckoutOpen(false)}>
          <div className="checkout-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setIsCheckoutOpen(false)}>✕</button>
            <h2>📝 THÔNG TIN ĐẶT HÀNG</h2>
            <div className="checkout-summary">
              <h4>Tổng số lượng: <span>{totalCartCount} sản phẩm</span></h4>
              <h3>Tổng thanh toán: <strong>{totalPrice.toLocaleString('vi-VN')}đ</strong></h3>
            </div>
            <form onSubmit={handleFinalPayment} className="checkout-form">
              <div className="form-group">
                <label>Họ và tên người nhận:</label>
                <input
                  type="text"
                  required
                  placeholder="Nhập họ và tên"
                  value={shippingInfo.fullName}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Số điện thoại:</label>
                <input
                  type="tel"
                  required
                  placeholder="Nhập số điện thoại liên hệ"
                  value={shippingInfo.phone}
                  maxLength={11}
                  onChange={(e) => {
                    const onlyNums = e.target.value.replace(/\D/g, '');
                    setShippingInfo({ ...shippingInfo, phone: onlyNums });
                  }}
                />
              </div>
              <div className="form-group">
                <label>Địa chỉ nhận hàng:</label>
                <textarea
                  required
                  rows="2"
                  placeholder="Nhập địa chỉ giao hàng chi tiết"
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                />
              </div>
              <button type="submit" className="payment-btn">Thanh toán</button>
            </form>
          </div>
        </div>
      )}
      {/* MODAL HÓA ĐƠN */}
{currentInvoice && (
  <div className="modal-overlay" onClick={() => setCurrentInvoice(null)}>
    <div className="invoice-modal-box" onClick={(e) => e.stopPropagation()}>
      <button className="close-btn" onClick={() => setCurrentInvoice(null)}>✕</button>

      <div className="invoice-header">
        <h2>HÓA ĐƠN BÁN HÀNG</h2>
        <p className="invoice-id">Mã đơn: <strong>#{currentInvoice.id}</strong></p>
        <p className="invoice-date">Ngày tạo: {currentInvoice.date}</p>
      </div>

      <div className="invoice-user-info">
        <p><strong>Khách hàng:</strong> {currentInvoice.customer}</p>
        <p><strong>SĐT:</strong> {currentInvoice.phone}</p>
        <p><strong>Địa chỉ:</strong> {currentInvoice.address}</p>
      </div>

      <table className="invoice-table">
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th>Màu</th>
            <th>SL</th>
            <th>Đơn giá</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(currentInvoice.items) &&
            currentInvoice.items.map((item, idx) => {
              const rawVal = item.rawPrice ?? item.price ?? 0;
              const unitPrice =
                typeof rawVal === 'number'
                  ? rawVal
                  : Number(String(rawVal).replace(/[^\d.-]/g, '')) || 0;
              const qty = Number(item.quantity) || 1;
              const lineTotal = unitPrice * qty;

              return (
                <tr key={idx}>
                  <td>{item.name}</td>
                  <td>{item.color || 'Tiêu chuẩn'}</td>
                  <td>{qty}</td>
                  <td>{lineTotal.toLocaleString('vi-VN')}đ</td>
                </tr>
              );
            })}
        </tbody>
      </table>

      <div className="invoice-total">
        <span>Tổng cộng:</span>
        <strong>
          {(() => {
            const rawTotal = currentInvoice.totalAmount;
            const totalVal =
              typeof rawTotal === 'number'
                ? rawTotal
                : Number(String(rawTotal ?? 0).replace(/[^\d.-]/g, '')) || 0;
            return `${totalVal.toLocaleString('vi-VN')}đ`;
          })()}
        </strong>
      </div>

      <div className="invoice-actions">
        <button className="print-btn" onClick={() => window.print()}>🖨️ In Hóa Đơn</button>
        <button className="done-btn" onClick={() => setCurrentInvoice(null)}>Hoàn tất</button>
      </div>
    </div>
  </div>
)}
      {/* 📜 MODAL LỊCH SỬ MUA HÀNG & NÚT ĐÁNH GIÁ */}
      {showOrderHistory && (
        <div className="modal-overlay" onClick={() => setShowOrderHistory(false)}>
          <div className="history-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="history-modal-header">
              <h3>📜 Lịch Sử Đơn Hàng Của Bạn</h3>
              <button className="close-btn" onClick={() => setShowOrderHistory(false)}>✕</button>
            </div>
            <div className="history-modal-body">
              {customerOrders.length > 0 ? (
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>Mã Đơn</th>
                        <th>Sản phẩm</th>
                      <th>Tổng Tiền</th>
                      <th>Trạng Thái</th>
                      <th style={{ textAlign: 'center' }}>Thao Tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerOrders.map((order) => (
                      <tr key={order.id || order.order_code}>
                        <td>
                          <strong>
                            {(() => {
                              const rawId = order.id || order.order_code || 1;
                              return `DH${String(rawId).padStart(5, '0')}`;
                            })()}
                          </strong>
                        </td>
                        <td style={{ fontWeight: '500', color: '#1e293b', maxWidth: '200px' }}>
                          {order.product_names || 'Sản phẩm điện thoại'}
                        </td>
                        <td style={{ color: '#059669', fontWeight: '600' }}>
                          {(() => {
                            const amount = order.totalAmount || order.totalPrice || order.total || order.total_amount || 0;
                            const num = Number(amount.toString().replace(/[^0-9.]/g, ''));
                            return !isNaN(num) && num > 0 ? num.toLocaleString('vi-VN') + 'đ' : '0đ';
                          })()}
                        </td>
                        <td>
                          <span className={`status-badge ${order.status === 'Đã giao' ? 'delivered' : order.status === 'Đã hủy' ? 'cancelled' : 'pending'}`}>
                            {order.status === 'Đã giao' && '✅ Đã giao'}
                            {order.status === 'Đã hủy' && '❌ Đã hủy'}
                            {order.status !== 'Đã giao' && order.status !== 'Đã hủy' && '⏳ Đang xử lý'}
                          </span>
                        </td>
                      <td style={{ textAlign: 'center' }}>
                      {order.status === 'Đã giao' ? (
                        order.is_reviewed === 1 || order.is_reviewed === true ? (
                          <span style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: '500', backgroundColor: '#f1f5f9', padding: '6px 10px', borderRadius: '4px' }}>
                            ✓ Đã đánh giá
                          </span>
                        ) : (
                          <button 
                            className="btn-review-order"
                            style={{ padding: '6px 12px', backgroundColor: '#f59e0b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' }}
                            onClick={() => {
                              setSelectedOrderId(order.id);
                              const prodId = order.product_id || (order.items && order.items[0]?.product_id) || 1;
                              setReviewProductId(prodId);
                              setShowReviewModal(true);
                            }}
                          >
                            ⭐ Đánh giá
                          </button>
                        )
                      ) : order.status !== 'Đã hủy' ? (
                        <button 
                          className="btn-cancel-order" 
                          onClick={() => handleCancelOrder(order.id || order.order_code)}
                        >
                          Hủy đơn
                        </button>
                      ) : (
                        <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>—</span>
                      )}
                    </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="no-orders-text">Bạn chưa có đơn hàng nào.</p>
              )}
            </div>
          </div>
        </div>
      )}
      {/* ⭐ MODAL GỬI ĐÁNH GIÁ (1-5 SAO) */}
      {showReviewModal && (
        <div className="modal-overlay" onClick={() => setShowReviewModal(false)}>
          <div className="checkout-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowReviewModal(false)}>✕</button>
            <h2>⭐ Đánh Giá Sản Phẩm</h2>
            <form onSubmit={handleSendReview} className="checkout-form">
              <div className="form-group">
                <label>Chọn số sao:</label>
                <select 
                  value={reviewRating} 
                  onChange={(e) => setReviewRating(e.target.value)}
                  style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', width: '100%', fontSize: '1rem' }}
                >
                  <option value="5">⭐⭐⭐⭐⭐ (5/5 Sao - Tuyệt vời)</option>
                  <option value="4">⭐⭐⭐⭐ (4/5 Sao - Tốt)</option>
                  <option value="3">⭐⭐⭐ (3/5 Sao - Bình thường)</option>
                  <option value="2">⭐⭐ (2/5 Sao - Tạm được)</option>
                  <option value="1">⭐ (1/5 Sao - Tệ)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Nhận xét của bạn:</label>
                <textarea
                  rows="3"
                  placeholder="Hãy chia sẻ cảm nhận của bạn về sản phẩm này nhé..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', width: '100%' }}
                />
              </div>
              <button type="submit" className="payment-btn" style={{ backgroundColor: '#059669', color: '#fff', padding: '10px', fontWeight: 'bold', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Gửi Đánh Giá
              </button>
            </form>
          </div>
        </div>
      )}
      {/* MODAL XÁC NHẬN ĐĂNG XUẤT */}
      {showLogoutConfirm && (
        <div className="modal-overlay" onClick={() => setShowLogoutConfirm(false)}>
          <div className="confirm-modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>Xác nhận đăng xuất</h3>
            <p>Bạn có chắc chắn muốn đăng xuất không?</p>
            <div className="confirm-actions">
              <button className="confirm-btn-yes" onClick={confirmLogout}>Có, đăng xuất</button>
              <button className="confirm-btn-no" onClick={() => setShowLogoutConfirm(false)}>Không</button>
            </div>
          </div>
        </div>
      )}
      {/* HỘP GIỎ HÀNG THẢ XUỐNG GÓC PHẢI */}
      {isCartOpen && (
        <div
          className="cart-dropdown"
          style={{
            position: 'fixed',
            top: '68px',
            right: '24px',
            width: '340px',
            maxWidth: 'calc(100vw - 32px)',
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            boxShadow: '0 12px 32px rgba(15, 23, 42, 0.18)',
            border: '1px solid #e2e8f0',
            padding: '16px',
            zIndex: 1200,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: '10px',
              borderBottom: '1px solid #f1f5f9',
            }}
          >
            <strong style={{ fontSize: '15px', color: '#1e293b' }}>
              🛒 Giỏ hàng của bạn ({totalCartCount})
            </strong>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              style={{
                border: 'none',
                background: 'transparent',
                color: '#94a3b8',
                fontSize: '18px',
                cursor: 'pointer',
                lineHeight: 1,
              }}
              aria-label="Đóng giỏ hàng"
            >
              ×
            </button>
          </div>

          <div
            style={{
              maxHeight: '280px',
              overflowY: 'auto',
              padding: '12px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {cart.length === 0 ? (
              <p style={{ margin: '16px 0', textAlign: 'center', color: '#64748b', fontSize: '14px' }}>
                Giỏ hàng đang trống.
              </p>
            ) : (
              cart.map((item) => {
                const rawItemPrice = item.price ?? item.rawPrice ?? 0;
                const numericPrice =
                  typeof rawItemPrice === 'number'
                    ? rawItemPrice
                    : Number(String(rawItemPrice).replace(/[^0-9]/g, '')) || 0;
                const qty = Number(item.quantity) || 1;

                return (
                  <div
                    key={`${item.id}-${item.color || 'default'}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <img
                      src={item.image || 'https://via.placeholder.com/48'}
                      alt={item.name}
                      style={{
                        width: '48px',
                        height: '48px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                        flexShrink: 0,
                      }}
                    />

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: '13px',
                          color: '#0f172a',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.name}
                      </div>
                      <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                        Màu: {item.color || 'Tiêu chuẩn'}
                      </div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#ec4899' }}>
                        {numericPrice.toLocaleString('vi-VN')}đ
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.color || 'Tiêu chuẩn', -1)}
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '6px',
                          border: '1px solid #cbd5e1',
                          background: '#f8fafc',
                          cursor: 'pointer',
                          fontWeight: 700,
                        }}
                      >
                        -
                      </button>
                      <span style={{ fontSize: '13px', fontWeight: 600, minWidth: '14px', textAlign: 'center' }}>
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.color || 'Tiêu chuẩn', 1)}
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '6px',
                          border: '1px solid #cbd5e1',
                          background: '#f8fafc',
                          cursor: 'pointer',
                          fontWeight: 700,
                        }}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id, item.color || 'Tiêu chuẩn')}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: '#94a3b8',
                        fontSize: '15px',
                        cursor: 'pointer',
                      }}
                      title="Xóa"
                    >
                      ×
                    </button>
                  </div>
                );
              })
            )}
          </div>

          <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
                fontSize: '14px',
              }}
            >
              <span style={{ color: '#475569' }}>Tổng tiền:</span>
              <strong style={{ color: '#ec4899', fontSize: '15px' }}>
                {(Number(totalPrice) || 0).toLocaleString('vi-VN')}đ
              </strong>
            </div>

            <button
              type="button"
              onClick={handleOpenCheckout}
              disabled={cart.length === 0}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '10px',
                border: 'none',
                background:
                  cart.length === 0
                    ? '#cbd5e1'
                    : 'linear-gradient(135deg, #7c3aed, #ec4899)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '14px',
                cursor: cart.length === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              Đặt hàng
            </button>
          </div>
        </div>
      )}
      <div className="shop-page">
        <Footer />
      </div>
    </div>
  );
}
