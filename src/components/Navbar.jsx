import Swal from 'sweetalert2';

function Navbar({ user, onLogout }) {
  const handleLogout = async () => {
    const result = await Swal.fire({
      title: 'Logout?',
      text: 'Are you sure you want to logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, logout',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      onLogout();
    }
  };

  return (
    <nav className="navbar">
      <h2>Payment Manager</h2>
      <div className="nav-user">
        {user ? <span>Welcome, {user.name || user.email}</span> : <span>Guest</span>}
        {user ? (
          <button className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        ) : null}
      </div>
    </nav>
  );
}

export default Navbar;
