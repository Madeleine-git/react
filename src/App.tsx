import { DataTable } from "./components/DataTable";
import { calcularDiferenciaEnDias } from "./utils/fecha-utils";

interface Estudiante {
  id: string;
  nombre: string;
  carrera: string;
  semestre: number;
}

const estudiantes: Estudiante[] = [
  { id: "EST-001", nombre: "Ana Martínez", carrera: "Ingeniería de Sistemas", semestre: 4 },
  { id: "EST-002", nombre: "Carlos López", carrera: "Matemáticas", semestre: 6 },
  { id: "EST-003", nombre: "María García", carrera: "Física", semestre: 2 },
];

const diasTranscurridos = calcularDiferenciaEnDias("2024-01-15", "2024-12-31");

function App() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Sistema de Gestión Universitaria</h1>
      <p>Días del semestre transcurridos: <strong>{diasTranscurridos}</strong></p>
      <h2>Estudiantes</h2>
      <DataTable
        datos={estudiantes}
        columnas={[
          { clave: "nombre", titulo: "Nombre" },
          { clave: "carrera", titulo: "Carrera" },
          { clave: "semestre", titulo: "Semestre" },
        ]}
      />
    </div>
  );
}

export default App;