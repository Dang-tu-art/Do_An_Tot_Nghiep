import { useState, useEffect, useMemo } from 'react';
import './AdminPage.css';


const AdminPage = () => {
  // Đặt mặc định mở tab Thống kê tổng quan khi mới vào
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // States quản lý dữ liệu
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [inventoryLogs, setInventoryLogs] = useState([]);
  const [isOrderMenuOpen, setIsOrderMenuOpen] = useState(true);
  const [orderStatusFilter, setOrderStatusFilter] = useState('Tất cả');
  const [currentOrderPage, setCurrentOrderPage] = useState(1);
  const ORDERS_PER_PAGE = 8;

  const [searchTerm, setSearchTerm] = useState('');
  const filteredProducts = Array.isArray(products) ? products.filter((prod) =>
  prod.name.toLowerCase().includes(searchTerm.toLowerCase())
) : [];
// Lọc đơn hàng theo trạng thái chọn ở sidebar
  const filteredOrders = Array.isArray(orders) ? orders.filter((order) => {
    const status = order.status || '';
    if (orderStatusFilter === 'Tất cả') return true;
    if (orderStatusFilter === 'Đang xử lý') {
      return status !== 'Đã giao' && status !== 'Đã hủy';
    }
    if (orderStatusFilter === 'Đã giao') {
      return status === 'Đã giao';
    }
    if (orderStatusFilter === 'Đã hủy') {
      return status === 'Đã hủy';
    }
    return status === orderStatusFilter;
  }) : [];

  const totalOrderPages = Math.max(1, Math.ceil(filteredOrders.length / ORDERS_PER_PAGE));
  const paginatedOrders = filteredOrders.slice(
    (currentOrderPage - 1) * ORDERS_PER_PAGE,
    currentOrderPage * ORDERS_PER_PAGE
  );

  const now = new Date();
  const todayStr = now.toISOString().slice(0, 10);
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const todayOrdersCount = Array.isArray(orders)
    ? orders.filter((order) => {
        const rawDate = order.created_at || order.createdAt || order.order_date;
        if (!rawDate) return false;
        const d = new Date(rawDate);
        if (Number.isNaN(d.getTime())) return String(rawDate).slice(0, 10) === todayStr;
        return (
          d.getFullYear() === currentYear &&
          d.getMonth() === currentMonth &&
          d.getDate() === now.getDate()
        );
      }).length
    : 0;

  const defaultMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const [selectedOrderMonth, setSelectedOrderMonth] = useState(defaultMonthStr);
  const [selYear, selMonth] = selectedOrderMonth.split('-').map(Number);

  const monthOrdersCount = Array.isArray(orders)
    ? orders.filter((order) => {
        const rawDate = order.created_at || order.createdAt || order.order_date;
        if (!rawDate) return false;
        const d = new Date(rawDate);
        if (Number.isNaN(d.getTime())) return false;
        return d.getFullYear() === selYear && d.getMonth() + 1 === selMonth;
      }).length
    : 0;

  const pendingOrdersCount = Array.isArray(orders)
    ? orders.filter((order) => order.status !== 'Đã giao' && order.status !== 'Đã hủy').length
    : 0;
// State tìm kiếm khách hàng
  const [customerSearchTerm, setCustomerSearchTerm] = useState('');
  const filteredCustomers = Array.isArray(customers) ? customers.filter((cust) =>
  cust.name.toLowerCase().includes(customerSearchTerm.toLowerCase()) ||
  cust.phone.includes(customerSearchTerm)
) : [];
//State tìm kiếm nhân viên
  const [employeeSearchTerm, setEmployeeSearchTerm] = useState('');

  // --- STATE QUẢN LÝ SẢN PHẨM (THÊM / SỬA) ---
  const [showProductForm, setShowProductForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    category: 'Điện thoại',
    brand: 'Apple',
    price: '',
    stock: 10,
    specs: '',
    image: ''
  });
  const [customBrand, setCustomBrand] = useState('');

  // --- STATE QUẢN LÝ NHÂN VIÊN (THÊM MỚI) ---
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);
  const [employeeFormData, setEmployeeFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'EMPLOYEE'
  });
  // --- STATE QUẢN LÝ NHÂN VIÊN (SỬA THÔNG TIN) ---
const [editingEmployee, setEditingEmployee] = useState(null);
const [showEditEmployeeForm, setShowEditEmployeeForm] = useState(false);
// Hàm mở form sửa nhân viên
const handleOpenEditEmployee = (emp) => {
  setEditingEmployee(emp);
  setEmployeeFormData({
    name: emp.name || '',
    email: emp.email || '',
    phone: emp.phone || '',
    password: '', //
    role: emp.role || 'EMPLOYEE'
  });
  setShowEditEmployeeForm(true);
};

// Hàm xử lý lưu khi sửa nhân viên (Gửi request PUT lên Backend)
const handleUpdateEmployee = async (e) => {
  e.preventDefault();
  try {
    const response = await fetch(`http://localhost:5000/api/employees/${editingEmployee.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employeeFormData),
    });

    if (response.ok) {
      alert('Cập nhật nhân viên thành công!');
      setShowEditEmployeeForm(false);
      setEditingEmployee(null);
      loadDashboardData(); // Tải lại danh sách
    } else {
      alert('Lỗi khi cập nhật nhân viên.');
    }
  } catch (error) {
    console.error('Lỗi:', error);
    alert('Không thể kết nối đến server.');
  }
};

  // Tải dữ liệu thực tế từ Backend
  const loadDashboardData = async () => {
    try {
      const resProducts = await fetch('http://localhost:5000/api/products');
      const dataProducts = await resProducts.json();
      setProducts(Array.isArray(dataProducts) ? dataProducts : []);

      const resOrders = await fetch('http://localhost:5000/api/orders');
      const dataOrders = await resOrders.json();
      setOrders(Array.isArray(dataOrders) ? dataOrders : []);

      const resEmployees = await fetch('http://localhost:5000/api/employees');
      const dataEmployees = await resEmployees.json();
      setEmployees(Array.isArray(dataEmployees) ? dataEmployees : []);
      const resLogs = await fetch('http://localhost:5000/api/inventory-logs');
      const dataLogs = await resLogs.json();
      setInventoryLogs(Array.isArray(dataLogs) ? dataLogs : []);
    } catch (err) {
      console.error('Lỗi tải dữ liệu từ CSDL MySQL:', err);
      setProducts([]);
      setOrders([]);
      setEmployees([]);
      setInventoryLogs([]);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  useEffect(() => {
    if (Array.isArray(products) && products.length > 0) {
      localStorage.setItem('app_products', JSON.stringify(products));
    }
  }, [products]);

  // Tổng hợp dữ liệu Khách hàng từ Đơn hàng
  useEffect(() => {
    const customerMap = {};
    if (Array.isArray(orders)) {
      orders.forEach((order) => {
        const key = order.customer_name || order.customer || 'Khách hàng';
        if (!customerMap[key]) {
          customerMap[key] = {
            id: `KH_${Math.floor(1000 + Math.random() * 9000)}`,
            name: key,
            phone: order.customer_phone || order.phone || '090xxxxxxx',
            email: order.email || `${key.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
            totalOrders: 1,
          };
        } else {
          customerMap[key].totalOrders += 1;
        }
      });
    }
    setCustomers(Object.values(customerMap));
  }, [orders]);

  // --- 📊 TÍNH TOÁN DỮ LIỆU THỐNG KÊ TỰ ĐỘNG ---
const totalRevenue = Array.isArray(orders)
  ? orders
      .filter((order) => order.status === 'Đã giao') 
      .reduce((sum, order) => {
        const rawAmount = order.totalAmount || order.totalPrice || order.total || 0;
        const amount = Number(rawAmount);
        return sum + (isNaN(amount) ? 0 : amount);
      }, 0)
  : 0;

const totalOrdersCount = Array.isArray(orders) ? orders.length : 0;
const deliveredOrdersCount = Array.isArray(orders)
  ? orders.filter((o) => o.status === 'Đã giao').length
  : 0;
const totalProductsCount = Array.isArray(products) ? products.length : 0;
const totalEmployeesCount = Array.isArray(employees) ? employees.length : 0;


const [fromDate, setFromDate] = useState(''); // 'YYYY-MM-DD'
const [toDate, setToDate] = useState('');   // 'YYYY-MM-DD'

const isInvalidDateRange = Boolean(fromDate && toDate && fromDate > toDate);

const revenueSeries = useMemo(() => {
  if (!Array.isArray(orders) || isInvalidDateRange) return [];

  const isFilteringByDate = Boolean(fromDate || toDate);
  const grouped = new Map();

  orders
    .filter((order) => order.status === 'Đã giao')
    .forEach((order) => {
      const rawDate = order.created_at || order.createdAt;
      if (!rawDate) return;

      const dateObj = new Date(rawDate);
      if (Number.isNaN(dateObj.getTime())) return;

      const yyyy = dateObj.getFullYear();
      const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
      const dd = String(dateObj.getDate()).padStart(2, '0');
      const dayKey = `${yyyy}-${mm}-${dd}`;

      if (fromDate && dayKey < fromDate) return;
      if (toDate && dayKey > toDate) return;

      // Chưa chọn ngày -> gom theo tháng cho gọn; đã chọn ngày -> hiện chi tiết từng ngày
      const label = isFilteringByDate ? dayKey : `${yyyy}-${mm}`;

      const rawAmount = order.totalAmount ?? order.total_amount ?? order.totalPrice ?? order.total ?? 0;
      const amount = Number(rawAmount) || 0;

      const current = grouped.get(label) || { label, orderCount: 0, revenue: 0 };
      current.orderCount += 1;
      current.revenue += amount;
      grouped.set(label, current);
    });

  return Array.from(grouped.values()).sort((a, b) => a.label.localeCompare(b.label));
}, [orders, fromDate, toDate, isInvalidDateRange]);

const filteredSummary = useMemo(() => {
  if (isInvalidDateRange) return { orders: 0, revenue: 0 };

  return revenueSeries.reduce(
    (acc, item) => {
      acc.orders += item.orderCount;
      acc.revenue += item.revenue;
      return acc;
    },
    { orders: 0, revenue: 0 }
  );
}, [revenueSeries, isInvalidDateRange]);

const maxRevenue = useMemo(
  () => revenueSeries.reduce((max, item) => Math.max(max, item.revenue), 0),
  [revenueSeries]
);
  const handleStatusChange = async (orderId, newStatus) => {
    if (!Array.isArray(orders)) return;

    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        const updatedOrders = orders.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        );
        setOrders(updatedOrders);
        localStorage.setItem('orders', JSON.stringify(updatedOrders));

        if (newStatus === 'Đã giao') {
          const noticeObj = {
            id: Date.now(),
            orderId,
            message: `Đơn hàng #${orderId} của bạn đã được giao thành công!`,
            time: new Date().toLocaleTimeString('vi-VN')
          };

          localStorage.setItem('latest_notification', JSON.stringify(noticeObj));
          window.dispatchEvent(
            new CustomEvent('order_status_updated', { detail: noticeObj })
          );
        }

        alert(`Đã cập nhật đơn hàng #${orderId} sang trạng thái "${newStatus}"!`);
      } else {
        alert('Cập nhật trạng thái vào CSDL thất bại!');
      }
    } catch (error) {
      console.error('Lỗi khi cập nhật trạng thái đơn hàng:', error);
      alert('Không thể kết nối đến máy chủ Backend!');
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (window.confirm(`Bạn có chắc muốn xóa vĩnh viễn đơn hàng ${orderId} khỏi CSDL?`)) {
      try {
        const res = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
          method: 'DELETE'
        });

        if (res.ok) {
          if (Array.isArray(orders)) {
            const updatedOrders = orders.filter((order) => order.id !== orderId);
            setOrders(updatedOrders);
            localStorage.setItem('orders', JSON.stringify(updatedOrders));
          }
          alert(`Đã xóa vĩnh viễn đơn hàng #${orderId}!`);
        } else {
          const errorData = await res.json();
          alert(`Xóa thất bại: ${errorData.message || 'Lỗi hệ thống'}`);
        }
      } catch (error) {
        console.error('Lỗi khi xóa đơn hàng:', error);
        alert('Không thể kết nối đến máy chủ Backend!');
      }
    }
  };

  // --- HÀM THAO TÁC SẢN PHẨM ---
  const handleOpenAddForm = () => {
    setFormData({ id: '', name: '', category: 'Điện thoại', brand: 'Apple', price: '', stock: 10, image: '' });
    setIsEditing(false);
    setShowProductForm(true);
  };

  const handleOpenEditForm = (product) => {
  setFormData({
    id: product.id,
    name: product.name || '',
    category: product.category || 'Điện thoại',
    brand: product.brand || 'Apple',
    price: product.price || '',
    stock: product.stock || 0,
    specs: product.specs || '',
    image: product.image || '' 
  });

  // Xử lý nếu là thương hiệu gõ tay (Khác)
  const isStandardBrand = ['Apple', 'Samsung', 'Xiaomi', 'OPPO', 'Realme', 'Nokia'].includes(product.brand);
  if (!isStandardBrand && product.brand) {
    setFormData((prev) => ({ ...prev, brand: 'Khác' }));
    if (typeof setCustomBrand === 'function') {
      setCustomBrand(product.brand);
    }
  }

  setIsEditing(true);
  setShowProductForm(true);
};
  // Hàm xử lý chọn ảnh từ máy tính
const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  }
};
 const handleSaveProduct = async (e) => {
  e.preventDefault();

  const cleanPrice = Number(formData.price);
  const cleanStock = Number(formData.stock);

  if (Number.isNaN(cleanPrice) || cleanPrice < 0 || Number.isNaN(cleanStock) || cleanStock < 0) {
    alert('Giá bán và số lượng tồn kho không được nhỏ hơn 0!');
    return;
  }

  const payload = {
    ...formData,
    price: Math.max(0, cleanPrice || 0),
    stock: Math.max(0, cleanStock || 0),
    category: formData.category || 'Điện thoại',
    brand: formData.brand === 'Khác' ? customBrand : formData.brand
  };

  const url = isEditing
    ? `http://localhost:5000/api/products/${formData.id}`
    : 'http://localhost:5000/api/products';
  const method = isEditing ? 'PUT' : 'POST';

  try {
    const res = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok) {
      alert(isEditing ? 'Cập nhật thông tin thành công!' : 'Thêm sản phẩm mới thành công!');
      setShowProductForm(false);
      setCustomBrand('');
      loadDashboardData();
    } else {
      alert(data.message || 'Lưu sản phẩm thất bại!');
    }
  } catch (error) {
    console.error('Lỗi khi lưu sản phẩm:', error);
    alert('Không thể kết nối Backend!');
  }
};
  const handleDeleteProduct = async (productId, productName) => {
  if (window.confirm(`Bạn có chắc muốn xóa sản phẩm "${productName}" khỏi CSDL?`)) {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${productId}`, {
        method: 'DELETE'
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        if (Array.isArray(products)) {
          setProducts(products.filter((prod) => prod.id !== productId));
        }
        alert(data.message || `Đã xóa sản phẩm "${productName}"!`);
      } else {
        alert(data.message || 'Xóa sản phẩm thất bại!');
      }
    } catch (error) {
      console.error('Lỗi khi xóa sản phẩm:', error);
      alert('Không thể kết nối Backend!');
    }
  }
};
  // --- HÀM THAO TÁC NHÂN VIÊN ---
  const handleSaveEmployee = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employeeFormData),
      });

      if (res.ok) {
        alert('Cấp tài khoản nhân viên thành công!');
        setShowEmployeeForm(false);
        setEmployeeFormData({ name: '', email: '', phone: '', password: '', role: 'EMPLOYEE' });
        loadDashboardData();
      } else {
        alert('Thêm nhân viên thất bại!');
      }
    } catch (error) {
      console.error('Lỗi khi tạo nhân viên:', error);
      alert('Không thể kết nối Backend!');
    }
  };

  const handleDeleteEmployee = async (empId, empName) => {
    if (window.confirm(`Bạn có chắc muốn xóa/khóa tài khoản nhân viên "${empName}"?`)) {
      try {
        const res = await fetch(`http://localhost:5000/api/employees/${empId}`, {
          method: 'DELETE'
        });

        if (res.ok) {
          if (Array.isArray(employees)) {
            setEmployees(employees.filter((emp) => emp.id !== empId));
          }
          alert(`Đã xóa tài khoản nhân viên "${empName}"!`);
        } else {
          alert('Xóa nhân viên thất bại!');
        }
      } catch (error) {
        console.error('Lỗi khi xóa nhân viên:', error);
        alert('Không thể kết nối Backend!');
      }
    }
  };

  // --- HÀM THAO TÁC KHÁCH HÀNG ---
  const handleDeleteCustomer = (customerId, customerName) => {
    if (window.confirm(`Bạn có chắc muốn xóa khách hàng "${customerName}"?`)) {
      if (!Array.isArray(customers)) return;
      setCustomers(customers.filter((cust) => cust.id !== customerId));
    }
  };

  const confirmLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  return (
    <div className="employee-container">
      {/* Sidebar Navigation */}
      <aside className="employee-sidebar">
        <h2>QUẢN LÝ</h2>

        <nav className="employee-nav">
          <div className="sidebar-group">
            <button
              type="button"
              className={activeTab === 'orders' ? 'active' : ''}
              onClick={() => {
                setActiveTab('orders');
                setIsOrderMenuOpen((prev) => !prev);
                setOrderStatusFilter('Tất cả');
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span>📋 Quản lý đơn hàng</span>
              <span>{isOrderMenuOpen ? '⌄' : '›'}</span>
            </button>

            {isOrderMenuOpen && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingLeft: '24px', marginTop: '4px' }}>
                {[
                  { label: 'Tất cả đơn hàng', value: 'Tất cả' },
                  { label: 'Đơn hàng chờ xử lý', value: 'Đang xử lý' },
                  { label: 'Đơn hàng hoàn thành', value: 'Đã giao' },
                  { label: 'Đơn hàng hủy', value: 'Đã hủy' },
                ].map((item) => {
                  const isSelected = activeTab === 'orders' && orderStatusFilter === item.value;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setActiveTab('orders');
                        setOrderStatusFilter(item.value);
                        if (typeof setCurrentOrderPage === 'function') {
                          setCurrentOrderPage(1);
                        }
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        background: 'transparent',
                        border: 'none',
                        padding: '7px 10px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontSize: '13.5px',
                        color: isSelected ? '#ffffff' : '#cbd5e1',
                        fontWeight: isSelected ? 600 : 400,
                      }}
                    >
                      <span
                        style={{
                          width: '7px',
                          height: '7px',
                          borderRadius: '50%',
                          backgroundColor: isSelected ? '#3b82f6' : '#e2e8f0',
                          flexShrink: 0,
                        }}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            className={activeTab === 'products' ? 'active' : ''}
            onClick={() => setActiveTab('products')}
          >
            📦 Quản lý sản phẩm
          </button>

          <button
            className={activeTab === 'customers' ? 'active' : ''}
            onClick={() => setActiveTab('customers')}
          >
            👥 Quản lý khách hàng
          </button>

          <button
            className={activeTab === 'employees' ? 'active' : ''}
            onClick={() => setActiveTab('employees')}
          >
            👔 Quản lý nhân viên
          </button>
          <button
            className={activeTab === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Báo cáo Thống kê
          </button>
          <button
            className={activeTab === 'inventory-logs' ? 'active' : ''}
            onClick={() => setActiveTab('inventory-logs')}
          >
            📜 Lịch sử xuất nhập kho
          </button>
        </nav>

        <button className="logout-btn" onClick={() => setShowLogoutConfirm(true)}>
          Đăng xuất
        </button>
      </aside>

      {/* Main Content */}
      <main className="employee-content">
        <header className="employee-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>
            {activeTab === 'dashboard' && 'Báo Cáo & Thống Kê Tổng Quan'}
            {activeTab === 'orders' && 'Danh Sách Đơn Hàng'}
            {activeTab === 'products' && 'Danh Sách Sản Phẩm Trong Kho'}
            {activeTab === 'customers' && 'Danh Sách Khách Hàng'}
            {activeTab === 'employees' && 'Danh Sách Nhân Viên Hệ Thống'}
          </h1>

          {/* Nút thêm mới theo từng Tab */}
          {activeTab === 'products' && (
            <button className="action-btn btn-success" onClick={handleOpenAddForm}>
              ➕ Thêm Sản Phẩm Mới
            </button>
          )}

          {activeTab === 'employees' && (
            <button className="action-btn btn-success" onClick={() => setShowEmployeeForm(true)}>
              ➕ Thêm Nhân Viên Mới
            </button>
          )}
        </header>

        {/* 1. TAB BÁO CÁO THỐNG KÊ RIÊNG BIỆT */}
{activeTab === 'dashboard' && (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '10px' }}>
    <div
      className="analytics-grid"
      style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}
    >
      <div className="analytics-card" style={{ background: '#ffffff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', borderLeft: '5px solid #16a34a' }}>
        <span style={{ fontSize: '14px', color: '#64748b', fontWeight: '600' }}>💵 TỔNG DOANH THU</span>
        <h2 style={{ margin: '10px 0 0', color: '#16a34a', fontSize: '24px' }}>
          {totalRevenue.toLocaleString('vi-VN')}đ
        </h2>
      </div>

      <div className="analytics-card" style={{ background: '#ffffff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', borderLeft: '5px solid #2563eb' }}>
        <span style={{ fontSize: '14px', color: '#64748b', fontWeight: '600' }}>📋 TỔNG ĐƠN HÀNG</span>
        <h2 style={{ margin: '10px 0 0', color: '#2563eb', fontSize: '24px' }}>
          {totalOrdersCount} <span style={{ fontSize: '14px', fontWeight: 'normal' }}>đơn</span>
        </h2>
      </div>

      <div className="analytics-card" style={{ background: '#ffffff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', borderLeft: '5px solid #059669' }}>
        <span style={{ fontSize: '14px', color: '#64748b', fontWeight: '600' }}>✅ ĐƠN ĐÃ GIAO</span>
        <h2 style={{ margin: '10px 0 0', color: '#059669', fontSize: '24px' }}>
          {deliveredOrdersCount} <span style={{ fontSize: '14px', fontWeight: 'normal' }}>đơn</span>
        </h2>
      </div>

      <div className="analytics-card" style={{ background: '#ffffff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', borderLeft: '5px solid #ea580c' }}>
        <span style={{ fontSize: '14px', color: '#64748b', fontWeight: '600' }}>📦 SẢN PHẨM KHO</span>
        <h2 style={{ margin: '10px 0 0', color: '#ea580c', fontSize: '24px' }}>
          {totalProductsCount} <span style={{ fontSize: '14px', fontWeight: 'normal' }}>mẫu</span>
        </h2>
      </div>

      <div className="analytics-card" style={{ background: '#ffffff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', borderLeft: '5px solid #9333ea' }}>
        <span style={{ fontSize: '14px', color: '#64748b', fontWeight: '600' }}>👔 NHÂN VIÊN</span>
        <h2 style={{ margin: '10px 0 0', color: '#9333ea', fontSize: '24px' }}>
          {totalEmployeesCount} <span style={{ fontSize: '14px', fontWeight: 'normal' }}>người</span>
        </h2>
      </div>
    </div>

    {/* doanh thu theo ngày/tháng */}
    <div
      style={{
        background: '#ffffff',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a' }}>
          📈 Thống kê doanh thu {fromDate || toDate ? '(Chi tiết theo ngày)' : '(Theo tháng)'}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <label style={{ fontSize: '13px', color: '#475569', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Từ:
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              style={{ padding: '5px 8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px' }}
            />
          </label>

          <label style={{ fontSize: '13px', color: '#475569', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Đến:
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              style={{ padding: '5px 8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px' }}
            />
          </label>

          {(fromDate || toDate) && (
            <button
              type="button"
              onClick={() => {
                setFromDate('');
                setToDate('');
              }}
              style={{
                padding: '6px 10px',
                borderRadius: '8px',
                border: '1px solid #fca5a5',
                background: '#fef2f2',
                color: '#dc2626',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Xóa lọc
            </button>
          )}
        </div>
      </div>

      {isInvalidDateRange ? (
        <div
          style={{
            marginBottom: '12px',
            padding: '10px 14px',
            borderRadius: '8px',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#dc2626',
            fontSize: '14px',
            fontWeight: 600,
          }}
        >
          ⚠️ Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.
        </div>
      ) : (
        (fromDate || toDate) && (
          <div
            style={{
              marginBottom: '12px',
              padding: '10px 14px',
              borderRadius: '8px',
              background: '#f0fdf4',
              color: '#166534',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            Khoảng lọc đã giao: <strong>{filteredSummary.orders} đơn</strong> — Doanh thu:{' '}
            <strong>{filteredSummary.revenue.toLocaleString('vi-VN')}đ</strong>
          </div>
        )
      )}

      {revenueSeries.length === 0 ? (
        <p style={{ margin: 0, color: '#64748b' }}>Không có dữ liệu đơn đã giao trong khoảng thời gian này.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '320px', overflowY: 'auto' }}>
          {revenueSeries.map((row) => {
            const widthPercent = maxRevenue > 0 ? Math.max(4, Math.round((row.revenue / maxRevenue) * 100)) : 0;
            return (
              <div
                key={row.label}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '120px 1fr 90px 150px',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <strong style={{ color: '#334155', fontSize: '14px' }}>{row.label}</strong>
                <div style={{ background: '#f1f5f9', borderRadius: '999px', height: '12px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${widthPercent}%`,
                      background: '#16a34a',
                      height: '100%',
                      borderRadius: '999px',
                    }}
                  />
                </div>
                <span style={{ color: '#64748b', fontSize: '13px', textAlign: 'right' }}>
                  {row.orderCount} đơn
                </span>
                <strong style={{ color: '#16a34a', fontSize: '14px', textAlign: 'right' }}>
                  {row.revenue.toLocaleString('vi-VN')}đ
                </strong>
              </div>
            );
          })}
        </div>
      )}
    </div>
  </div>
)}

        {/* FORM THÊM / SỬA SẢN PHẨM */}
        {showProductForm && activeTab === 'products' && (
          <div className="admin-form-card" style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3>{isEditing ? '✏ Chỉnh Sửa Thông Tin Sản Phẩm' : '➕ Nhập Sản Phẩm Mới Về Kho'}</h3>
            <form onSubmit={handleSaveProduct} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
              <div>
                <label>Tên Sản Phẩm:</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: iPhone 15 Pro Max"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div>
                <label>Thương Hiệu:</label>
                <select
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                >
                  <option value="Apple">Apple</option>
                  <option value="Samsung">Samsung</option>
                  <option value="Xiaomi">Xiaomi</option>
                  <option value="OPPO">OPPO</option>
                  <option value="Realme">Realme</option>
                  <option value="Nokia">Nokia</option>
                  <option value="Khác">Khác</option>
                </select>
                {formData.brand === 'Khác' && (
                  <input
                    type="text"
                    required
                    placeholder="Nhập tên hãng (Ví dụ: Vivo, Asus, Tecno...)"
                    value={customBrand}
                    onChange={(e) => setCustomBrand(e.target.value)}
                    style={{ width: '100%', padding: '8px', marginTop: '8px', borderColor: '#2563eb' }}
                  />
                )}
              </div>

              <div>
                <label>Giá Bán (VNĐ):</label>
                <input
                  type="number"
                  min={0}
                  step="any"
                  required
                  placeholder="Ví dụ: 25990000"
                  value={formData.price}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '') {
                      setFormData({ ...formData, price: '' });
                      return;
                    }
                    const num = Number(val);
                    setFormData({ ...formData, price: Number.isNaN(num) ? 0 : Math.max(0, num) });
                  }}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div>
                <label>Số Lượng Tồn Kho:</label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  required
                  placeholder="10"
                  value={formData.stock}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '') {
                      setFormData({ ...formData, stock: '' });
                      return;
                    }
                    const parsed = parseInt(val, 10);
                    setFormData({
                      ...formData,
                      stock: Number.isNaN(parsed) ? 0 : Math.max(0, parsed)
                    });
                  }}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div style={{ gridColumn: 'span 2' }}>
                    <label>Thông số kỹ thuật:</label>
                    <textarea
                      rows="3"
                      placeholder="Ví dụ: Màn hình 6.1 inch, Pin 3349 mAh, Chip Apple A16 Bionic..."
                      value={formData.specs}
                      onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                      style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none', fontFamily: 'inherit' }}
                    />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label>Hình Ảnh Sản Phẩm (Chọn từ máy):</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
                {/* Xem trước hình ảnh sau khi chọn */}
                {formData.image && (
                  <div style={{ marginTop: '10px' }}>
                    <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '5px' }}>Xem trước ảnh:</p>
                    <img 
                      src={formData.image} 
                      alt="Preview" 
                      style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #e2e8f0' }} 
                    />
                  </div>
                )}
              </div>

              <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '10px' }}>
                <button type="submit" className="action-btn btn-success">
                  {isEditing ? 'Lưu Thay Đổi' : 'Thêm Sản Phẩm'}
                </button>
                <button type="button" className="action-btn btn-danger" onClick={() => setShowProductForm(false)}>
                  Hủy
                </button>
              </div>
            </form>
          </div>
        )}
        {/* FORM THÊM NHÂN VIÊN MỚI */}
        {showEmployeeForm && activeTab === 'employees' && (
          <div className="admin-form-card" style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3>➕ Cấp Tài Khoản Nhân Viên Mới</h3>
            <form onSubmit={handleSaveEmployee} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
              <div>
                <label>Họ và Tên Nhân Viên:</label>
                <input
                  type="text"
                  required
                  placeholder="Nguyễn Văn A"
                  value={employeeFormData.name}
                  onChange={(e) => setEmployeeFormData({ ...employeeFormData, name: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div>
                <label>Email Đăng Nhập:</label>
                <input
                  type="email"
                  required
                  placeholder="nhanvien@phonestore.vn"
                  value={employeeFormData.email}
                  onChange={(e) => setEmployeeFormData({ ...employeeFormData, email: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div>
                <label>Số Điện Thoại:</label>
                <input
                  type="text"
                  required
                  placeholder="0901234567"
                  value={employeeFormData.phone}
                  onChange={(e) => setEmployeeFormData({ ...employeeFormData, phone: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div>
                <label>Mật Khẩu Ban Đầu:</label>
                <input
                  type="password"
                  required
                  placeholder="******"
                  value={employeeFormData.password}
                  onChange={(e) => setEmployeeFormData({ ...employeeFormData, password: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '10px' }}>
                <button type="submit" className="action-btn btn-success">
                  Cấp Tài Khoản
                </button>
                <button type="button" className="action-btn btn-danger" onClick={() => setShowEmployeeForm(false)}>
                  Hủy
                </button>
              </div>
            </form>
          </div>
        )}
        {/* FORM SỬA THÔNG TIN NHÂN VIÊN */}
        {showEditEmployeeForm && (
          <div className="admin-form-card" style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3>✏️ Cập Nhật Thông Tin Nhân Viên</h3>
            <form onSubmit={handleUpdateEmployee} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
              <div>
                <label>Họ và Tên Nhân Viên:</label>
                <input
                  type="text"
                  required
                  value={employeeFormData.name}
                  onChange={(e) => setEmployeeFormData({ ...employeeFormData, name: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div>
                <label>Email Đăng Nhập:</label>
                <input
                  type="email"
                  required
                  value={employeeFormData.email}
                  onChange={(e) => setEmployeeFormData({ ...employeeFormData, email: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div>
                <label>Số Điện Thoại:</label>
                <input
                  type="text"
                  value={employeeFormData.phone}
                  onChange={(e) => setEmployeeFormData({ ...employeeFormData, phone: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div>
                <label>Mật Khẩu</label>
                <input
                  type="password"
                  placeholder="******"
                  value={employeeFormData.password}
                  onChange={(e) => setEmployeeFormData({ ...employeeFormData, password: e.target.value })}
                  style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                />
              </div>

              <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '10px' }}>
                <button type="submit" className="action-btn" style={{ backgroundColor: '#2563eb', color: '#fff' }}>
                  Lưu Thay Đổi
                </button>
                <button type="button" className="action-btn btn-danger" onClick={() => setShowEditEmployeeForm(false)}>
                  Hủy
                </button>
              </div>
            </form>
          </div>
        )}
        {/* TABLES CONTAINER */}
        <div className="table-wrapper">
       {/* 1. QUẢN LÝ ĐƠN HÀNG */}
          {activeTab === 'orders' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                {orderStatusFilter === 'Tất cả' && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                      gap: '16px',
                      marginBottom: '16px',
                    }}
                  >
                    {/* Đơn hôm nay */}
                    <div
                      style={{
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '16px 20px',
                      }}
                    >
                      <div style={{ fontSize: '18px', color: '#2563eb', marginBottom: '6px' }}>📅</div>
                      <div style={{ fontSize: '13.5px', color: '#64748b', marginBottom: '6px' }}>Đơn hôm nay</div>
                      <div style={{ fontSize: '26px', fontWeight: 700, color: '#2563eb' }}>
                        {String(todayOrdersCount).padStart(2, '0')}
                      </div>
                    </div>

              {/* Đơn theo tháng */}
                <div
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '16px 20px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', gap: '6px' }}>
                    <span style={{ fontSize: '18px', color: '#16a34a' }}>🗓️</span>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <select
                        value={selMonth}
                        onChange={(e) => {
                          const newMonth = String(e.target.value).padStart(2, '0');
                          setSelectedOrderMonth(`${selYear}-${newMonth}`);
                        }}
                        style={{
                          fontSize: '12px',
                          padding: '3px 6px',
                          borderRadius: '6px',
                          border: '1px solid #cbd5e1',
                          color: '#334155',
                          backgroundColor: '#fff',
                          cursor: 'pointer',
                        }}
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                          <option key={m} value={m}>
                            Tháng {m}
                          </option>
                        ))}
                      </select>

                      <select
                        value={selYear}
                        onChange={(e) => {
                          const newYear = e.target.value;
                          const curM = String(selMonth).padStart(2, '0');
                          setSelectedOrderMonth(`${newYear}-${curM}`);
                        }}
                        style={{
                          fontSize: '12px',
                          padding: '3px 6px',
                          borderRadius: '6px',
                          border: '1px solid #cbd5e1',
                          color: '#334155',
                          backgroundColor: '#fff',
                          cursor: 'pointer',
                        }}
                      >
                        {[currentYear - 1, currentYear, currentYear + 1].map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#64748b', marginBottom: '6px' }}>
                    {selectedOrderMonth === defaultMonthStr
                      ? 'Đơn tháng này'
                      : `Đơn tháng ${selMonth}/${selYear}`}
                  </div>

                  <div style={{ fontSize: '26px', fontWeight: 700, color: '#16a34a' }}>
                    {String(monthOrdersCount).padStart(2, '0')}
                  </div>
                </div>

                {/* Chờ xử lý */}
                <div
                  onClick={() => {
                    setOrderStatusFilter('Đang xử lý');
                    setCurrentOrderPage(1);
                  }}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '16px 20px',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontSize: '18px', color: '#d97706', marginBottom: '6px' }}>🕒</div>
                  <div style={{ fontSize: '13.5px', color: '#64748b', marginBottom: '6px' }}>Chờ xử lý</div>
                  <div style={{ fontSize: '26px', fontWeight: 700, color: '#d97706' }}>
                    {String(pendingOrdersCount).padStart(2, '0')}
                  </div>
                </div>
              </div>
            )}
              </div>

              <table className="employee-table">
                <thead>
                  <tr>
                    <th>Mã Đơn</th>
                    <th>Khách Hàng</th>
                    <th>Sản phẩm</th>
                    <th>SĐT</th>
                    <th>Tổng Tiền</th>
                    <th>Trạng Thái</th>
                    <th>Thao Tác</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedOrders.length > 0 ? (
                    paginatedOrders.map((order) => (
                      <tr key={order.id}>
                        <td>
                          <strong>
                            {(() => {
                              const rawId = order.id || order.order_code || 1;
                              return `DH${String(rawId).padStart(5, '0')}`;
                            })()}
                          </strong>
                        </td>
                        <td>{order.customer}</td>
                        <td style={{ fontWeight: '500', color: '#1e293b' }}>
                          {order.product_names || 'Sản phẩm điện thoại'}
                        </td>
                        <td>{order.phone || 'N/A'}</td>
                        <td>
                          {Number(order.totalAmount || order.totalPrice || order.total || 0).toLocaleString('vi-VN')}đ
                        </td>
                        <td>
                          <span
                            className={`status-tag ${
                              order.status === 'Đã giao'
                                ? 'delivered'
                                : order.status === 'Đã hủy'
                                ? 'cancelled'
                                : 'pending'
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            {order.status !== 'Đã giao' && order.status !== 'Đã hủy' && (
                              <button
                                className="action-btn btn-success"
                                onClick={() => handleStatusChange(order.id, 'Đã giao')}
                              >
                                Xác nhận giao
                              </button>
                            )}
                            <button
                              className="action-btn btn-danger"
                              onClick={() => handleDeleteOrder(order.id)}
                            >
                              Xóa
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', color: '#64748b' }}>
                        Không có đơn hàng nào trong mục "{orderStatusFilter}".
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {filteredOrders.length > ORDERS_PER_PAGE && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '12px',
                    fontSize: '13px',
                    color: '#475569',
                  }}
                >
                  <span>
                    Hiển thị <strong>{paginatedOrders.length}</strong> / <strong>{filteredOrders.length}</strong> đơn
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      type="button"
                      disabled={currentOrderPage === 1}
                      onClick={() => setCurrentOrderPage((p) => Math.max(1, p - 1))}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '6px',
                        border: '1px solid #cbd5e1',
                        background: currentOrderPage === 1 ? '#f1f5f9' : '#ffffff',
                        cursor: currentOrderPage === 1 ? 'not-allowed' : 'pointer',
                      }}
                    >
                      ← Trước
                    </button>
                    <span>
                      Trang <strong>{currentOrderPage}</strong> / {totalOrderPages}
                    </span>
                    <button
                      type="button"
                      disabled={currentOrderPage === totalOrderPages}
                      onClick={() => setCurrentOrderPage((p) => Math.min(totalOrderPages, p + 1))}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '6px',
                        border: '1px solid #cbd5e1',
                        background: currentOrderPage === totalOrderPages ? '#f1f5f9' : '#ffffff',
                        cursor: currentOrderPage === totalOrderPages ? 'not-allowed' : 'pointer',
                      }}
                    >
                      Sau →
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
          {/* 2. QUẢN LÝ SẢN PHẨM */}
          {activeTab === 'products' && (
            <div>
              <div style={{ marginBottom: '15px' }}>
                <input
                  type="text"
                  placeholder="Nhập tên sản phẩm cần tìm..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    width: '300px',
                    borderRadius: '6px',
                    border: '1px solid #cbd5e1',
                    outline: 'none'
                  }}
                />
              </div>

              <table className="employee-table">
                <thead>
                  <tr>
                    <th>STT</th>
                    <th>Hình Ảnh</th>
                    <th>Tên Sản Phẩm</th>
                    <th>Thương Hiệu</th>
                    <th>Giá Bán</th>
                    <th>Tồn Kho</th>
                    <th>Thao Tác</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((prod, index) => {
                      const imgSrc = prod.image
                        ? prod.image.startsWith('http') || prod.image.startsWith('data:')
                          ? prod.image
                          : `http://localhost:5000${prod.image.startsWith('/') ? '' : '/'}${prod.image}`
                        : '';

                      return (
                        <tr key={prod.id}>
                          <td><strong>{index + 1}</strong></td>
                          <td>
                            {imgSrc ? (
                              <img
                                src={imgSrc}
                                alt={prod.name}
                                style={{
                                  width: '48px',
                                  height: '48px',
                                  objectFit: 'cover',
                                  borderRadius: '8px',
                                  border: '1px solid #e2e8f0',
                                  display: 'block'
                                }}
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                }}
                              />
                            ) : (
                              <span style={{ fontSize: '12px', color: '#94a3b8' }}>Không có ảnh</span>
                            )}
                          </td>
                          <td><strong>{prod.name}</strong></td>
                          <td>{prod.brand}</td>
                          <td>{prod.price}</td>
                          <td>{prod.stock} cái</td>
                          <td>
                            <div style={{ display: 'flex', gap: '8px' }}>
                              <button
                                className="action-btn"
                                style={{
                                  backgroundColor: '#2563eb',
                                  color: '#fff',
                                  border: 'none',
                                  padding: '6px 12px',
                                  borderRadius: '6px',
                                  cursor: 'pointer'
                                }}
                                onClick={() => handleOpenEditForm(prod)}
                              >
                                Sửa
                              </button>

                              <button
                                className="action-btn btn-danger"
                                onClick={() => handleDeleteProduct(prod.id, prod.name)}
                              >
                                Xóa
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', color: '#64748b' }}>
                        Không tìm thấy sản phẩm phù hợp.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
          {/* 4. QUẢN LÝ KHÁCH HÀNG */}
        {activeTab === 'customers' && (
              <div>
                <div style={{ marginBottom: '15px' }}>
                  <input
                    type="text"
                    placeholder="Tìm kiếm theo tên hoặc số điện thoại khách hàng..."
                    value={customerSearchTerm}
                    onChange={(e) => setCustomerSearchTerm(e.target.value)}
                    style={{
                      padding: '8px 12px',
                      width: '350px',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      outline: 'none'
                    }}
                  />
                </div>

                <table className="employee-table">
                  <thead>
                    <tr>
                      <th>Mã KH</th>
                      <th>Họ và Tên</th>
                      <th>Số Điện Thoại</th>
                      <th>Email</th>
                      <th>Đơn Đã Đặt</th>
                      <th>Thao Tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.length > 0 ? (
                      filteredCustomers.map((cust) => (
                        <tr key={cust.id}>
                          <td><strong>{cust.id}</strong></td>
                          <td>{cust.name}</td>
                          <td>{cust.phone}</td>
                          <td>{cust.email}</td>
                          <td><span className="order-count-badge">{cust.totalOrders} đơn</span></td>
                          <td>
                            <button
                              className="action-btn btn-danger"
                              onClick={() => handleDeleteCustomer(cust.id, cust.name)}
                            >
                              Xóa
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" style={{ textAlign: 'center', color: '#64748b' }}>
                          Không tìm thấy thông tin khách hàng phù hợp.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

          {/* 5. QUẢN LÝ NHÂN VIÊN */}
                {activeTab === 'employees' && (
                  <div>
                    {/* Ô tìm kiếm nhân viên */}
                    <div style={{ marginBottom: '15px' }}>
                      <input
                        type="text"
                        placeholder="Nhập tên hoặc email nhân viên cần tìm..."
                        value={employeeSearchTerm}
                        onChange={(e) => setEmployeeSearchTerm(e.target.value)}
                        style={{ 
                          padding: '8px 12px', 
                          width: '320px', 
                          borderRadius: '6px', 
                          border: '1px solid #cbd5e1',
                          outline: 'none'
                        }}
                      />
                    </div>
                    <table className="employee-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Họ và Tên</th>
                          <th>Email</th>
                          <th>Số Điện Thoại</th>
                          <th>Chức Vụ</th>
                          <th>Thao Tác</th>
                        </tr>
                      </thead>
                      <tbody>
                        {employees.filter(emp => 
                          emp.name.toLowerCase().includes((employeeSearchTerm || '').toLowerCase()) ||
                          emp.email.toLowerCase().includes((employeeSearchTerm || '').toLowerCase())
                        ).length > 0 ? (
                          employees.filter(emp => 
                            emp.name.toLowerCase().includes((employeeSearchTerm || '').toLowerCase()) ||
                            emp.email.toLowerCase().includes((employeeSearchTerm || '').toLowerCase())
                          ).map((emp, index) => (
                            <tr key={emp.id}>
                              <td><strong>{index + 1}</strong></td>
                              <td><strong>{emp.name}</strong></td>
                              <td>{emp.email}</td>
                              <td>{emp.phone || 'Chưa cập nhật'}</td>
                              <td>
                                <span className="order-count-badge" style={{ background: '#e0f2fe', color: '#0369a1' }}>
                                  {emp.role || 'Nhân viên'}
                                </span>
                              </td>
                              <td>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                  <button
                                    className="action-btn"
                                    style={{ backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }}
                                    onClick={() => handleOpenEditEmployee(emp)}
                                  >
                                    Sửa
                                  </button>

                                  <button
                                    className="action-btn btn-danger"
                                    onClick={() => handleDeleteEmployee(emp.id, emp.name)}
                                  >
                                    Xóa
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="6" style={{ textAlign: 'center', color: '#64748b' }}>Không tìm thấy nhân viên phù hợp.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
           {/* 6. LỊCH SỬ XUẤT - NHẬP KHO */}
          {activeTab === 'inventory-logs' && (
          <div className="table-container">
            <h3>Lịch sử Xuất - Nhập Kho</h3>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tên sản phẩm</th>
                  <th>Loại giao dịch</th>
                  <th>Số lượng</th>
                  <th>Ghi chú</th>
                  <th>Thời gian</th>
                </tr>
              </thead>
              <tbody>
                {inventoryLogs && inventoryLogs.length > 0 ? (
                  inventoryLogs.map((log) => (
                    <tr key={log.id}>
                      <td>{log.id}</td>
                      <td>{log.product_name}</td>
                      <td>
                        <span style={{ color: log.type === 'NHAP' ? 'green' : 'red', fontWeight: 'bold' }}>
                          {log.type === 'NHAP' ? '📥 Nhập hàng' : '📤 Xuất bán'}
                        </span>
                      </td>
                      <td>{log.quantity}</td>
                      <td>{log.note}</td>
                      <td>{new Date(log.created_at).toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center' }}>Chưa có lịch sử xuất nhập kho nào.</td>
                  </tr>
                )}
      </tbody>
    </table>
  </div>
)}
</div>
</main>

      {/* MODAL XÁC NHẬN ĐĂNG XUẤT */}
      {showLogoutConfirm && (
        <div className="modal-overlay" onClick={() => setShowLogoutConfirm(false)}>
          <div className="confirm-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="confirm-icon"></div>
            <h3>Xác nhận đăng xuất</h3>
            <p>Bạn có chắc chắn muốn đăng xuất không?</p>
            <div className="confirm-actions">
              <button className="confirm-btn-yes" onClick={confirmLogout}>
                Có, đăng xuất
              </button>
              <button className="confirm-btn-no" onClick={() => setShowLogoutConfirm(false)}>
                Không
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;