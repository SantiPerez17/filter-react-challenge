import useMyData from '../hooks/useMyData'
import '../styles/myinfo.css'

export default function MyInfo() {
  const { data, loading, error } = useMyData()

  if (loading) return <div className="myinfo myinfo--loading">Loading data...</div>
  if (error) return <div className="myinfo myinfo--error">{error}</div>

  return (
  <div className="myinfo">
    <span className="myinfo-name">{data?.firstName} {data?.lastName}</span>
    <span className="myinfo-email">{data?.email}</span>
  </div>
)
}