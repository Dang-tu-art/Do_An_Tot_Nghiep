const db = require('../Config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ==================== XỬ LÝ ĐĂNG KÝ ====================
exports.register = async (req, res) => {
  // Lấy dữ liệu từ req.body (hỗ trợ cả full_name, fullName hoặc name từ Frontend)
  const { username, password, email, phone, role } = req.body;
  const full_name = req.body.full_name || req.body.fullName || req.body.name;

  // 1. Kiểm tra thông tin bắt buộc
  if (!username || !password || !full_name || !email) {
    return res.status(400).json({ message: 'Vui lòng điền đầy đủ thông tin bắt buộc!' });
  }

  try {
    // 2. Kiểm tra xem username hoặc email đã tồn tại chưa
    const [existingUsers] = await db.execute(
      'SELECT id FROM users WHERE username = ? OR email = ?',
      [username, email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'Tên đăng nhập hoặc Email đã được sử dụng!' });
    }

    // 3. Mã hóa mật khẩu với bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Chỉ chấp nhận CUSTOMER hoặc EMPLOYEE, còn lại mặc định CUSTOMER
    const allowedRoles = ['CUSTOMER', 'EMPLOYEE'];
    const userRole = allowedRoles.includes(role) ? role : 'CUSTOMER';

    // 5. Lưu người dùng mới vào database
    await db.execute(
      'INSERT INTO users (username, password, full_name, email, phone, role) VALUES (?, ?, ?, ?, ?, ?)',
      [username, hashedPassword, full_name, email, phone || null, userRole]
    );

    res.status(201).json({ message: 'Đăng ký tài khoản thành công! Vui lòng đăng nhập.' });

  } catch (error) {
    console.error('Lỗi đăng ký:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi đăng ký!' });
  }
};

// ==================== XỬ LÝ ĐĂNG NHẬP ====================
exports.login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Vui lòng nhập tài khoản và mật khẩu!' });
  }

  try {
    // 1. Tìm user theo username
    const [rows] = await db.execute('SELECT * FROM users WHERE username = ?', [username]);

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Tài khoản hoặc mật khẩu không chính xác!' });
    }

    const user = rows[0];

    // 2. Kiểm tra mật khẩu
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Tài khoản hoặc mật khẩu không chính xác!' });
    }

    // 3. Tạo JWT Token
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // 4. Phản hồi thông tin về Frontend
    res.status(200).json({
      message: 'Đăng nhập thành công!',
      token,
      user: {
        id: user.id,
        username: user.username,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Lỗi đăng nhập:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi đăng nhập!' });
  }
};
// ==================== XỬ LÝ QUÊN MẬT KHẨU ====================
exports.forgotPassword = async (req, res) => {
  const { username, email, newPassword } = req.body;

  // 1. Kiểm tra thông tin bắt buộc
  if (!username || !email || !newPassword) {
    return res.status(400).json({ message: 'Vui lòng nhập đầy đủ tên đăng nhập, email và mật khẩu mới!' });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ message: 'Mật khẩu mới phải có ít nhất 6 ký tự!' });
  }

  try {
    // 2. Kiểm tra khớp username và email trong database
    const [rows] = await db.execute(
      'SELECT id FROM users WHERE username = ? AND email = ?',
      [username.trim(), email.trim()]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Tên đăng nhập hoặc Email không chính xác!' });
    }

    // 3. Mã hóa mật khẩu mới với bcrypt (giống lúc đăng ký)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // 4. Cập nhật mật khẩu mới vào database
    await db.execute(
      'UPDATE users SET password = ? WHERE id = ?',
      [hashedPassword, rows[0].id]
    );

    res.status(200).json({ message: 'Đặt lại mật khẩu thành công! Vui lòng đăng nhập lại.' });
  } catch (error) {
    console.error('Lỗi quên mật khẩu:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi đặt lại mật khẩu!' });
  }
};