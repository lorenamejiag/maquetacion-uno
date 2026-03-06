import './index.css'
import Sidebar from './components/Sidebar'
import Card from './components/Card'

function App() {
  return (
    <div className="container">

      <Sidebar />

      <div className="main">

        <div className="header">
          <h2>COMPONENTE UNO</h2>
        </div>

        <div className="cards">
          <Card />
          <Card />
        </div>

      </div>

    </div>
  )
}

export default App