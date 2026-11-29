import { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import API from '../Components/api'

function Dashboard() {
  const location = useLocation()
  const [userdata, setUserdata] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setUserdata(location.state)
  }, [])
  const checkendpoint = async () => {
    try {
      const response = await API.get('/api/get')
      console.log(response.data)
      setMessage(response.data.message)
    } catch (error) {
      console.log(error)
      setMessage('Backend connection failed')
    }
  }
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-slate-800">
          BusGo Dashboard
        </h1>
        {userdata && (
          <div className="mt-4 rounded-xl bg-white p-5 shadow">
            <h2 className="text-xl font-semibold">
              Welcome, {userdata.username}
            </h2>
            <p className="mt-2 text-slate-600">
              {userdata.email}
            </p>
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-4">
          <button onClick={checkendpoint}
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700">
            Check Backend
          </button>
          <Link
            to="/admin/"
            className="rounded-lg bg-slate-900 px-5 py-3 text-white hover:bg-slate-700" >
            Admin Panel
          </Link>
          <Link
            to="/search-buses"
            className="rounded-lg bg-green-600 px-5 py-3 text-white hover:bg-green-700" >
            Search Buses
          </Link>
        </div>
        <p className="mt-4 text-green-600">
          {message}
        </p>
      </div>
    </div>
  )
}
export default Dashboard