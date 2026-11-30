
import React, { useEffect, useState } from 'react';

function AdminDashboard({ admin, onLogout }) {
  const [customers, setCustomers] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState('Dashboard');

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const token = localStorage.getItem('adminToken');

        const response = await fetch(
          'http://localhost:5000/api/admin/customers',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setMessage(data.message || 'Unable to load customers');
          return;
        }

        setCustomers(data.customers || []);
      } catch (error) {
        setMessage('Server connection failed');
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('admin');
    onLogout();
  };

  const menuItems = [
    { name: 'Dashboard', icon: '📊' },
    { name: 'Customers', icon: '👥' },
    { name: 'Orders', icon: '🛍️' },
    { name: 'Menu', icon: '🍔' },
    { name: 'Reports', icon: '📈' }
  ];

  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span>🍔</span>
          <div>
            <h2>Burger Hub</h2>
            <p>ADMIN PANEL</p>
          </div>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="admin-nav">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={
                activePage === item.name
                  ? 'admin-nav-item active'
                  : 'admin-nav-item'
              }
              onClick={() => setActivePage(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <h4>{admin?.name || 'Admin'}</h4>
              <p>Store Administrator</p>
            </div>
          </div>

          <button className="admin-logout" onClick={handleLogout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="admin-main">

        <header className="admin-topbar">
          <div>
            <p>BURGER HUB / {activePage.toUpperCase()}</p>
            <h2>{activePage}</h2>
          </div>

          <div className="admin-top-right">
            <span>🟢 Store Dashboard</span>
            <div className="admin-top-avatar">A</div>
          </div>
        </header>

        <main className="admin-content">

          {activePage === 'Dashboard' && (
            <>
              <div className="admin-welcome">
                <div>
                  <h1>Welcome back, {admin?.name || 'Admin'}! 👋</h1>
                  <p>Here's what's happening at your restaurant today.</p>
                </div>
                <span>🍔</span>
              </div>

              {/* STATISTICS */}
              <div className="admin-stats">

                <div className="admin-card">
                  <div className="stat-icon orange">👥</div>
                  <p>Total Customers</p>
                  <h2>{customers.length}</h2>
                  <small>Registered customers</small>
                </div>

                <div className="admin-card">
                  <div className="stat-icon yellow">🛍️</div>
                  <p>Total Orders</p>
                  <h2>Coming Soon</h2>
                  <small>Order statistics</small>
                </div>

                <div className="admin-card">
                  <div className="stat-icon green">💰</div>
                  <p>Total Sales</p>
                  <h2>Coming Soon</h2>
                  <small>Revenue overview</small>
                </div>

              </div>

              {/* RECENT ORDERS */}
              <section className="admin-section">
                <div className="section-title">
                  <div>
                    <h2>Recent Orders</h2>
                    <p>Keep track of your restaurant orders</p>
                  </div>
                </div>

                <div className="admin-empty">
                  <span>🛍️</span>
                  <h3>Order Management</h3>
                  <p>Orders will appear here once connected.</p>
                  <button onClick={() => setActivePage('Orders')}>
                    View Orders
                  </button>
                </div>
              </section>
            </>
          )}

          {/* CUSTOMER PAGE */}
          {activePage === 'Customers' && (
            <section className="admin-section">
              <div className="section-title">
                <div>
                  <h2>Customer Management</h2>
                  <p>View your registered Burger Hub customers.</p>
                </div>
                <span className="customer-count">
                  {customers.length} Customers
                </span>
              </div>

              {loading ? (
                <p>Loading customers...</p>
              ) : message ? (
                <p>{message}</p>
              ) : customers.length === 0 ? (
                <p>No customers registered yet.</p>
              ) : (
                <div className="admin-table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers.map((customer) => (
                        <tr key={customer._id}>
                          <td>{customer.name}</td>
                          <td>{customer.email}</td>
                          <td>{customer.mobile}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {/* OTHER PAGES */}
          {['Orders', 'Menu', 'Reports'].includes(activePage) && (
            <section className="admin-section admin-coming">
              <span>
                {activePage === 'Orders' ? '🛍️' :
                 activePage === 'Menu' ? '🍔' : '📈'}
              </span>
              <h2>{activePage} Management</h2>
              <p>This section will be connected in the next step.</p>
            </section>
          )}

        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
