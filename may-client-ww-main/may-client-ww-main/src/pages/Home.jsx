

import { Link } from "react-router-dom";

import { FaChartLine, FaShieldAlt, FaWallet } from "react-icons/fa";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-white text-slate-900 py-32 px-6 text-center border-b border-slate-200">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6">
          WealthWise
        </h1>

        <p className="text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto mb-10 text-slate-600">
          Smart portfolio tracking for modern investors. Monitor your assets,
          profits, and financial growth in one secure dashboard.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/register"
            className="bg-indigo-600 text-white text-base font-semibold px-8 py-3 rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="bg-white border border-slate-300 text-slate-700 text-base font-semibold px-8 py-3 rounded-xl hover:bg-slate-50 transition-colors"
          >
            Login
          </Link>
        </div>
      </section>

      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-16 text-slate-900">
          Why Choose WealthWise?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow">
            <FaWallet className="text-4xl text-indigo-600 mx-auto mb-6" />

            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Portfolio Management
            </h3>

            <p className="text-slate-600 leading-relaxed">
              Track stocks, crypto, mutual funds, gold, and more with complete
              asset control.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow">
            <FaChartLine className="text-4xl text-indigo-600 mx-auto mb-6" />

            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Performance Insights
            </h3>

            <p className="text-slate-600 leading-relaxed">
              Visualize total investment, current value, and profit/loss through
              dynamic charts.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow">
            <FaShieldAlt className="text-4xl text-indigo-600 mx-auto mb-6" />

            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Secure Authentication
            </h3>

            <p className="text-slate-600 leading-relaxed">
              JWT-based secure login with protected routes and safe cookie
              authentication.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-indigo-900 text-white py-24 text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Start Building Your Financial Future
        </h2>

        <p className="text-lg font-medium leading-relaxed max-w-2xl mx-auto mb-10 text-indigo-200">
          Join WealthWise and manage your investments smarter, faster, and more
          securely.
        </p>

        <Link
          to="/register"
          className="bg-white text-indigo-900 text-base font-semibold px-8 py-3 rounded-xl hover:bg-slate-100 transition-colors"
        >
          Create Free Account
        </Link>
      </section>
    </div>
  );
}

export default Home;