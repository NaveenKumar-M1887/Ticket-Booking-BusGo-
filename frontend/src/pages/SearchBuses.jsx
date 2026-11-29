import { Link } from 'react-router-dom'

function SearchBuses() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow">
        <h1 className="text-3xl font-bold text-slate-800">
          BusGo - Search Buses
        </h1>
        <p className="mt-4 text-slate-600">
          Welcome to the BusGo bus booking platform.
        </p>
        <Link
          to="/dashboard"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-500">
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
export default SearchBuses