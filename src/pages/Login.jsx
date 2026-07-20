import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, saveAuth } from '../api/services/authService';
import Loader from '../components/Loader';

function Login({ onAuthSuccess }) {
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.email || !form.password) {
            setError('Please enter both email and password.');
            return;
        }

        setLoading(true);
        try {
            const result = await loginUser(form.email, form.password);
            console.log('Login result:', result);
            const user = saveAuth(result.response.data);

            onAuthSuccess();
            navigate(user?.role === 'ADMIN' ? '/admin' : '/dashboard');
        } catch (err) {
            console.log(err, 'Login error');
            setError( err.response?.data?.response?.message || 'Login failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="card auth-card">
                <h2 style={{ marginTop: 0 }}>Sign in</h2>
                <p style={{ color: '#64748b' }}>Access your payment workspace</p>
                <form className="form-grid" onSubmit={handleSubmit}>
                    <label>
                        Email
                        <input name="email" type="email" value={form.email} onChange={handleChange} />
                    </label>
                    <label>
                        Password
                        <input name="password" type="password" value={form.password} onChange={handleChange} />
                    </label>
                    {error ? <div className="error">{error}</div> : null}
                    <button className="btn btn-primary" type="submit" disabled={loading}>
                        {loading ? 'Signing in...' : 'Login'}
                    </button>
                </form>
                {loading ? <Loader /> : null}
            </div>
        </div>
    );
}

export default Login;
