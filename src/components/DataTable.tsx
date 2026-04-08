import { useState } from "react";

interface Columna<T> {
  clave: keyof T;
  titulo: string;
}

interface DataTableProps<T> {
  datos: T[];
  columnas: Columna<T>[];
}

export function DataTable<T extends { id: string }>({
  datos,
  columnas,
}: DataTableProps<T>) {
  const [filaEditando, setFilaEditando] = useState<Partial<T> | null>(null);
  const [idEditando, setIdEditando] = useState<string | null>(null);

  function iniciarEdicion(fila: T) {
    setIdEditando(fila.id);
    setFilaEditando({ ...fila });
  }

  function cancelarEdicion() {
    setIdEditando(null);
    setFilaEditando(null);
  }

  function actualizarCampo(clave: keyof T, valor: string) {
    setFilaEditando((prev) => {
      if (prev === null) return null;
      return { ...prev, [clave]: valor } as Partial<T>;
    });
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {columnas.map((col) => (
              <th
                key={String(col.clave)}
                style={{ border: "1px solid #ccc", padding: "8px", background: "#f4f4f4" }}
              >
                {col.titulo}
              </th>
            ))}
            <th style={{ border: "1px solid #ccc", padding: "8px", background: "#f4f4f4" }}>
              Acciones
            </th>
          </tr>
        </thead>
        <tbody>
          {datos.map((fila) => (
            <tr key={fila.id}>
              {columnas.map((col) => (
                <td
                  key={String(col.clave)}
                  style={{ border: "1px solid #ccc", padding: "8px" }}
                >
                  {idEditando === fila.id ? (
                    <input
                      value={String(filaEditando?.[col.clave] ?? "")}
                      onChange={(e) => actualizarCampo(col.clave, e.target.value)}
                    />
                  ) : (
                    String(fila[col.clave])
                  )}
                </td>
              ))}
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {idEditando === fila.id ? (
                  <button onClick={cancelarEdicion}>Cancelar</button>
                ) : (
                  <button onClick={() => iniciarEdicion(fila)}>Editar</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}