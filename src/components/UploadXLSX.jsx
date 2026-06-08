import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import * as XLSX from "xlsx";
import toast from "react-hot-toast";
import { FaFileExcel, FaCloudUploadAlt, FaCheckCircle, FaTrash } from "react-icons/fa";
import bookService from "../services/bookService.js";

// Maps common spreadsheet headers -> internal book fields.
function normaliseRow(row) {
  const get = (...keys) => {
    for (const k of keys) {
      const found = Object.keys(row).find((h) => h.toLowerCase().trim() === k);
      if (found && row[found] !== undefined && row[found] !== "") return row[found];
    }
    return "";
  };
  return {
    title: get("title", "book title", "name"),
    author: get("author", "authors"),
    subject: (get("subject", "category", "department") || "first-aid").toString().toLowerCase(),
    isbn: get("isbn", "isbn no"),
    publisher: get("publisher"),
    year: Number(get("year", "publication year")) || new Date().getFullYear(),
    edition: get("edition") || "1st Ed.",
    callNumber: get("call number", "callno", "call no") || "GEN-000",
    totalCopies: Number(get("copies", "total copies", "quantity")) || 1,
    availableCopies: Number(get("available", "available copies")) || 1,
    coverColor: "#C1121F",
    rating: "4.0",
    addedOn: new Date().toISOString().slice(0, 10),
  };
}

export default function UploadXLSX({ onImported }) {
  const [file, setFile] = useState(null);
  const [rows, setRows] = useState([]);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | parsing | ready | uploading | done

  const parseFile = useCallback((f) => {
    setStatus("parsing");
    setProgress(15);
    const reader = new FileReader();

    reader.onprogress = (e) => {
      if (e.lengthComputable) {
        setProgress(15 + Math.round((e.loaded / e.total) * 35)); // 15% -> 50%
      }
    };

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const wb = XLSX.read(data, { type: "array" });
        const sheet = wb.Sheets[wb.SheetNames[0]];
        const json = XLSX.utils.sheet_to_json(sheet, { defval: "" });
        setProgress(70);

        if (!json.length) {
          toast.error("The spreadsheet appears to be empty.");
          reset();
          return;
        }
        const parsed = json.map(normaliseRow).filter((r) => r.title);
        if (!parsed.length) {
          toast.error('No valid rows found. Ensure a "Title" column exists.');
          reset();
          return;
        }
        setRows(parsed);
        setProgress(100);
        setStatus("ready");
        toast.success(`Parsed ${parsed.length} records — ready to import.`);
      } catch (err) {
        toast.error("Could not read the file. Is it a valid .xlsx?");
        reset();
      }
    };

    reader.onerror = () => {
      toast.error("Failed to read the file.");
      reset();
    };

    reader.readAsArrayBuffer(f);
  }, []);

  const onDrop = useCallback(
    (accepted, rejected) => {
      if (rejected?.length) {
        toast.error("Only .xlsx, .xls or .csv files are allowed.");
        return;
      }
      const f = accepted[0];
      if (!f) return;
      setFile(f);
      setProgress(0);
      parseFile(f);
    },
    [parseFile]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
      "application/vnd.ms-excel": [".xls"],
      "text/csv": [".csv"],
    },
  });

  const reset = () => {
    setFile(null);
    setRows([]);
    setProgress(0);
    setStatus("idle");
  };

  const handleImport = async () => {
    setStatus("uploading");
    try {
      const res = await bookService.bulkImport(rows);
      toast.success(`Imported ${res.count} books successfully!`);
      setStatus("done");
      onImported?.(res.count, file?.name);
      setTimeout(reset, 1200);
    } catch (err) {
      toast.error(err.message || "Import failed.");
      setStatus("ready");
    }
  };

  return (
    <div className="space-y-5">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-all ${
          isDragActive
            ? "border-redcross bg-redcross/5"
            : "border-mist-400 bg-mist-100 hover:border-redcross hover:bg-redcross/5"
        }`}
      >
        <input {...getInputProps()} />
        <span className="grid h-16 w-16 place-items-center rounded-full bg-redcross/10 text-redcross">
          <FaCloudUploadAlt size={30} />
        </span>
        <p className="mt-4 font-display text-lg font-600 text-ink">
          {isDragActive ? "Drop the file here" : "Drag & drop an Excel file"}
        </p>
        <p className="mt-1 text-sm text-ink-muted">
          or <span className="font-semibold text-redcross">browse</span> — supports .xlsx, .xls, .csv
        </p>
        <p className="mt-3 text-xs text-ink-muted">
          Expected columns: Title, Author, Subject, ISBN, Publisher, Year, Copies, Available
        </p>
      </div>

      {/* File + progress */}
      {file && (
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <FaFileExcel className="shrink-0 text-green-600" size={26} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">{file.name}</p>
              <p className="text-xs text-ink-muted">
                {(file.size / 1024).toFixed(1)} KB
                {rows.length > 0 && ` · ${rows.length} records detected`}
              </p>
            </div>
            {status !== "uploading" && (
              <button
                onClick={reset}
                className="grid h-8 w-8 place-items-center rounded-lg text-ink-muted hover:bg-redcross/10 hover:text-redcross"
                aria-label="Remove file"
              >
                <FaTrash size={13} />
              </button>
            )}
          </div>

          {/* Progress bar */}
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-mist-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-redcross-400 to-redcross transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-1.5 text-right text-xs font-medium text-ink-muted">
            {status === "parsing" && "Parsing…"}
            {status === "ready" && "Ready to import"}
            {status === "uploading" && "Importing…"}
            {status === "done" && (
              <span className="flex items-center justify-end gap-1 text-green-600">
                <FaCheckCircle /> Imported
              </span>
            )}
            {" "}
            {progress}%
          </p>
        </div>
      )}

      {/* Preview + action */}
      {rows.length > 0 && status !== "done" && (
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-mist-300 px-4 py-3">
            <p className="text-sm font-semibold text-ink">Preview (first 5 rows)</p>
            <button
              onClick={handleImport}
              disabled={status === "uploading"}
              className="btn-primary"
            >
              {status === "uploading" ? "Importing…" : `Import ${rows.length} Books`}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-mist-100 text-xs uppercase tracking-wide text-ink-muted">
                <tr>
                  <th className="px-4 py-2.5">Title</th>
                  <th className="px-4 py-2.5">Author</th>
                  <th className="px-4 py-2.5">Subject</th>
                  <th className="px-4 py-2.5">Year</th>
                  <th className="px-4 py-2.5">Copies</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mist-300">
                {rows.slice(0, 5).map((r, i) => (
                  <tr key={i} className="text-ink-soft">
                    <td className="px-4 py-2.5 font-medium text-ink">{r.title}</td>
                    <td className="px-4 py-2.5">{r.author || "—"}</td>
                    <td className="px-4 py-2.5">{r.subject}</td>
                    <td className="px-4 py-2.5">{r.year}</td>
                    <td className="px-4 py-2.5">{r.totalCopies}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
