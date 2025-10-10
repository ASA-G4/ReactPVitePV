import React, { useEffect, useState } from "react";

interface CsvViewerProps {
  file: {
    name: string;
    download_url: string;
  };
}

const CsvViewer: React.FC<CsvViewerProps> = ({ file }) => {
  const [rows, setRows] = useState<string[][]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchCsv = async () => {
    try {
      setLoading(true);
      const response = await fetch(file.download_url);
      const text = await response.text();
      const lines = text.split("\n").map((line) => line.split(","));
      setRows(lines);
    } catch (error) {
      console.error("Error loading CSV:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCsv();
  }, [file.download_url]);

  return (
    <div className="csv-viewer">
      <h2>{file.name}</h2>
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <table>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CsvViewer;
