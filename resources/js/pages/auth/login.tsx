import { Head, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Login() {
   const { data, setData, post, processing, errors } = useForm({
    login: '',
    password: '',
    remember: false,
});

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
            <Head title="Login" />

            {/* LEFT SIDE (Branding / Illustration) */}
            <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-700">
                <div className="text-center text-white px-10">
                    <h1 className="text-5xl font-bold mb-4">Welcome Back</h1>
                    <p className="text-gray-300 text-lg">
                        Sistem Pengaduan Siswa
                    </p>
                </div>
            </div>

            {/* RIGHT SIDE (Form) */}
            <div className="flex items-center justify-center bg-gray-100 p-6">
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
                >
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                        Login Account
                    </h2>

                    <form onSubmit={submit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="block text-sm text-gray-900 mb-1">
                                Email/Username
                            </label>
                            <input
                                type="text"
                                value={data.login}
                                onChange={(e) => setData('login', e.target.value)}
                                className="w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-400 outline-none text-gray-900"
                                placeholder="John Doe"
                            />
                            {errors.login && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.login}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm text-gray-900 mb-1">
                                Password
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-400 outline-none text-gray-900"
                                placeholder="••••••••"
                            />
                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-2 rounded-xl bg-blue-500 hover:bg-blue-600 transition text-white font-semibold shadow-md"
                        >
                            {processing ? 'Signing in...' : 'Login'}
                        </button>
                    </form>

                   
                </motion.div>
            </div>
        </div>
    );
}