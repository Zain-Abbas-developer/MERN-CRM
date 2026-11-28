import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiPhone, FiArrowRight } from 'react-icons/fi';
import { HiOutlineViewGrid } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { ROLE_DASHBOARD } from '../../constant/roles';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { useAuthContext } from '../../Context/AuthContext';

const Register = () => {
  const { t } = useTranslation('register');
  const navigate = useNavigate();
  const { registerUser, loading, error } = useAuthContext();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'customer',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.error(t('toast.fillRequired'));
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error(t('toast.passwordMismatch'));
      return;
    }
    if (form.password.length < 6) {
      toast.error(t('toast.passwordTooShort'));
      return;
    }

    registerUser(form);
    setTimeout(() => {
      const user = JSON.parse(localStorage.getItem('crm_user'));
      if (user) {
        toast.success(t('toast.registerSuccess'));
        navigate(ROLE_DASHBOARD[user.role]);
      }
    }, 1000);
  };

  return (
    <div className="w-full my-5">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center gap-3 mb-8"
      >
        <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
          <HiOutlineViewGrid className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white uppercase tracking-wide">
            <span className='text-orange-500'>apex</span> crm
          </h1>
          <p className="text-xs text-gray-500">{t('brand.tagline')}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-[#1a1a1a]/80 backdrop-blur-xl border border-[#2a2a2a]/50 rounded-xl p-8"
      >
        <div className="text-center mb-2">
          <h2 className="text-xl font-semibold text-white">{t('title')}</h2>
          <p className="text-sm text-gray-400 mt-1">{t('subtitle')}</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label={t('form.name.label')}
            name="name"
            placeholder={t('form.name.placeholder')}
            value={form.name}
            onChange={handleChange}
            icon={<FiUser size={16} />}
            required
          />
          <Input
            label={t('form.email.label')}
            type="email"
            name="email"
            placeholder={t('form.email.placeholder')}
            value={form.email}
            onChange={handleChange}
            icon={<FiMail size={16} />}
            required
          />
          <Input
            label={t('form.phone.label')}
            name="phone"
            placeholder={t('form.phone.placeholder')}
            value={form.phone}
            onChange={handleChange}
            icon={<FiPhone size={16} />}
          />

          {/* Role Select */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-300">{t('form.role.label')}</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full bg-[#151515] border border-[#2a2a2a] text-white placeholder-gray-500 rounded-lg px-4 py-2.5 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all duration-200"
            >
              <option value="admin">{t('form.role.admin')}</option>
              <option value="customer">{t('form.role.customer')}</option>
              <option value="employee">{t('form.role.employee')}</option>
            </select>
          </div>

          <Input
            label={t('form.password.label')}
            type="password"
            name="password"
            placeholder={t('form.password.placeholder')}
            value={form.password}
            onChange={handleChange}
            icon={<FiLock size={16} />}
            required
          />
          <Input
            label={t('form.confirmPassword.label')}
            type="password"
            name="confirmPassword"
            placeholder={t('form.confirmPassword.placeholder')}
            value={form.confirmPassword}
            onChange={handleChange}
            icon={<FiLock size={16} />}
            required
          />

          <Button type="submit" loading={loading} className="w-full" size="lg">
            {t('submit')} <FiArrowRight size={16} />
          </Button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-400">
            {t('haveAccount')}{' '}
            <Link to="/login" className="text-orange-500 hover:text-orange-400 font-medium">
              {t('signIn')}
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;