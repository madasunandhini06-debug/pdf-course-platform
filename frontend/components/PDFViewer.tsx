"use client";

import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFViewerProps {
  fileUrl: string;
}

export default function PDFViewer({ fileUrl }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState(1);

  return (
    <div className="flex flex-col items-center">

      <Document
        file={{
          url: fileUrl,
        }}
        loading={<p>Loading PDF...</p>}
        error={<p className="text-red-500">Failed to load PDF.</p>}
        onLoadSuccess={({ numPages }) => {
          setNumPages(numPages);
          setPageNumber(1);
        }}
      >
        <Page pageNumber={pageNumber} width={700} />
      </Document>

      <div className="flex gap-5 mt-5">
        <button
          onClick={() => setPageNumber((p) => p - 1)}
          disabled={pageNumber <= 1}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Previous
        </button>

        <span>
          {pageNumber} / {numPages}
        </span>

        <button
          onClick={() => setPageNumber((p) => p + 1)}
          disabled={pageNumber >= numPages}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}