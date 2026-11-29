function AdminDashboard() {
  return (
    <div className="rounded-xl bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-800">
        Admin Dashboard
      </h2>
      <p className="mt-3 text-slate-600">
        Welcome to BusGo Admin Dashboard.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-lg bg-blue-100 p-6">
          <h3 className="text-lg font-semibold text-blue-800">
            User Management
          </h3>
          <p className="mt-2 text-sm text-blue-700">
            Manage BusGo user details.
          </p>
        </div>
        <div className="rounded-lg bg-green-100 p-6">
          <h3 className="text-lg font-semibold text-green-800">
            System Settings
          </h3>
          <p className="mt-2 text-sm text-green-700">
            Manage application settings.
          </p>
        </div>
      </div>
    </div>
  )
}
export default AdminDashboard