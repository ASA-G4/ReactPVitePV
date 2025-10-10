import { useEffect, useState } from "react";
import "./App.css";
import folderIcon from "./assets/OIP.jpeg";

interface CsvFile {
  name: string;
  content: string[][];
}

function App() {
  const [files, setFiles] = useState<CsvFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pageIndex, setPageIndex] = useState<{ [key: string]: number }>({});

  const apiUrl = "http://127.0.0.1:8000/download_files";
  const rowsPerPage = 10;

  const fetchAndLoad = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error("Error al obtener archivos");
      const data = await response.json();

      // Para cada archivo descargado, lo obtenemos desde la carpeta local en FastAPI
      const newFiles: CsvFile[] = [];
      for (const fileName of data.files) {
        const fileResponse = await fetch(
          `http://127.0.0.1:8000/downloaded_files/${fileName}`
        );
        const text = await fileResponse.text();
        const rows = text
          .trim()
          .split("\n")
          .map((line) => line.split(","));
        newFiles.push({ name: fileName, content: rows });
      }

      setFiles(newFiles);

      // Inicializamos la página actual para cada archivo
      const newPageIndex: { [key: string]: number } = {};
      newFiles.forEach((f) => {
        newPageIndex[f.name] = 0;
      });
      setPageIndex(newPageIndex);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAndLoad();
    const interval = setInterval(fetchAndLoad, 60000); // cada minuto
    return () => clearInterval(interval);
  }, []);

  const handleNext = (fileName: string, totalRows: number) => {
    setPageIndex((prev) => {
      const nextPage = Math.min(
        prev[fileName] + 1,
        Math.floor(totalRows / rowsPerPage)
      );
      return { ...prev, [fileName]: nextPage };
    });
  };

  const handlePrev = (fileName: string) => {
    setPageIndex((prev) => {
      const nextPage = Math.max(prev[fileName] - 1, 0);
      return { ...prev, [fileName]: nextPage };
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem",
      }}
    >

      <h1 className="title-with-image" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
  <img
    src={folderIcon}
    alt="Icono de carpeta"
    style={{ width: "100px", height: "100px" }}
  />
  Real-time display of vehicle counts.
</h1>

      {loading && <p style={{ color: "#fbbf24" }}>🔄 Cargando archivos...</p>}
      {error && <p style={{ color: "red" }}>❌ {error}</p>}

      {!loading && files.length === 0 && <p>No hay archivos CSV disponibles.</p>}

      {files.map((file) => {
        const start = pageIndex[file.name] * rowsPerPage;
        const end = start + rowsPerPage;
        const totalPages = Math.ceil(file.content.length / rowsPerPage);

        return (
          <div
            key={file.name}
            style={{
              margin: "2rem",
              padding: "1rem",
              background: "#1e293b",
              borderRadius: "12px",
              width: "80%",
              overflowX: "auto",
            }}
          >
            <h2>{file.name}</h2>
            <table
              style={{
                borderCollapse: "collapse",
                width: "100%",
                color: "white",
              }}
            >
              <tbody>
                {file.content.slice(start, end).map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        style={{
                          border: "1px solid gray",
                          padding: "4px 8px",
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "1rem",
              }}
            >
              <button
                onClick={() => handlePrev(file.name)}
                disabled={pageIndex[file.name] === 0}
              >
                ⬅️ Atrás
              </button>

              <span>
                Página {pageIndex[file.name] + 1} de {totalPages}
              </span>

              <button
                onClick={() => handleNext(file.name, file.content.length)}
                disabled={pageIndex[file.name] >= totalPages - 1}
              >
                Adelante ➡️
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default App;
