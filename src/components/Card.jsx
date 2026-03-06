function Card({titulo="COMPONENTE DOS", texto="TÍTULO"}){

  return(
    <div className="card">

      <div className="card-top">
        <h3>{titulo}</h3>
      </div>

      <div className="card-bottom">
        <p>{texto}</p>
      </div>

    </div>
  )
}

export default Card