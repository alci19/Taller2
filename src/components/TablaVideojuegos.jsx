import "./TablaVideojuegos.css";

function TablaVideojuegos({ videojuegos }) {
  return (
    <div className="contenedor">

      <div className="encabezado">

        <h2>Catálogo de Videojuegos</h2>

        <p>Total: {videojuegos.length}</p>

      </div>

      <div className="tabla-responsive">

        <table className="tabla-videojuegos">

          <thead>

            <tr>
              <th>Título</th>
              <th>Género</th>
              <th>Plataforma</th>
              <th>Lanzamiento</th>
              <th>Precio</th>
              <th>Disponible</th>
              <th>Descarga</th>
            </tr>

          </thead>

          <tbody>

            {videojuegos.map((juego) => (

              <tr key={juego.id}>

                <td>{juego.titulo}</td>

                <td>{juego.genero}</td>

                <td>{juego.plataforma}</td>

                <td>{juego.lanzamiento}</td>

                <td>$ {juego.precio}</td>

                <td>

                  <span
                    className={
                      juego.disponible
                        ? "disponible"
                        : "agotado"
                    }
                  >
                    {juego.disponible ? "Disponible" : "Agotado"}
                  </span>

                </td>

                <td>

                  <progress
                    value={juego.progreso}
                    max="1"
                  ></progress>

                  <span className="porcentaje">
                    {Math.round(juego.progreso * 100)}%
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default TablaVideojuegos;