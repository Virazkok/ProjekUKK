import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;

return (
    <>
        <Head title="Sistem Pengaduan" />

        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            {/* Navbar */}
            <header className="flex items-center justify-between px-8 py-4">
                <h1 className="text-xl font-bold">📢 Pengaduan Siswa</h1>

                <nav className="flex items-center gap-3">
                    {auth.user ? (
                        <Link
                            href={dashboard()}
                            className="rounded-lg bg-white/10 px-4 py-2 hover:bg-white/20"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link
                                href={login()}
                                className="rounded-lg px-4 py-2 hover:bg-white/10"
                            >
                                Login
                            </Link>
                            {canRegister && (
                                <Link
                                    href={register()}
                                    className="rounded-lg bg-blue-500 px-4 py-2 hover:bg-blue-600"
                                >
                                    Register
                                </Link>
                            )}
                        </>
                    )}
                </nav>
            </header>

            {/* Hero */}
            <main className="flex flex-col items-center justify-center px-6 text-center">
                <h2 className="mt-20 max-w-2xl text-4xl font-bold leading-tight">
                    Laporkan Masalah Sekolah dengan Mudah & Cepat
                </h2>

                <p className="mt-4 max-w-xl text-gray-300">
                    Sistem ini membantu siswa menyampaikan pengaduan terkait
                    fasilitas, lingkungan, dan lainnya secara transparan.
                </p>

                <div className="mt-6 flex gap-3">
                    {auth.user ? (
                        <Link
                            href={dashboard()}
                            className="rounded-lg bg-blue-500 px-6 py-3 text-lg hover:bg-blue-600"
                        >
                            Masuk Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link
                                href={login()}
                                className="rounded-lg bg-blue-500 px-6 py-3 text-lg hover:bg-blue-600"
                            >
                                Mulai Sekarang
                            </Link>
                            {canRegister && (
                                <Link
                                    href={register()}
                                    className="rounded-lg border border-white/20 px-6 py-3 text-lg hover:bg-white/10"
                                >
                                    Daftar
                                </Link>
                            )}
                        </>
                    )}
                </div>

                {/* Features */}
                <div className="mt-16 grid gap-6 md:grid-cols-3">
                    <div className="rounded-xl bg-white/5 p-6 backdrop-blur">
                        <h3 className="text-lg font-semibold">
                            ⚡ Cepat & Mudah
                        </h3>
                        <p className="mt-2 text-sm text-gray-300">
                            Kirim pengaduan hanya dalam beberapa klik.
                        </p>
                    </div>

                    <div className="rounded-xl bg-white/5 p-6 backdrop-blur">
                        <h3 className="text-lg font-semibold">
                            🔍 Transparan
                        </h3>
                        <p className="mt-2 text-sm text-gray-300">
                            Pantau status pengaduan secara real-time.
                        </p>
                    </div>

                    <div className="rounded-xl bg-white/5 p-6 backdrop-blur">
                        <h3 className="text-lg font-semibold">
                            💬 Respons Cepat
                        </h3>
                        <p className="mt-2 text-sm text-gray-300">
                            Admin akan segera menindaklanjuti laporan.
                        </p>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="mt-20 py-6 text-center text-sm text-gray-400">
                © {new Date().getFullYear()} Sistem Pengaduan Sekolah
            </footer>
        </div>
    </>
);
}
