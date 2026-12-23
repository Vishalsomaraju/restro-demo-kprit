import React, { createContext, useContext } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import "./css/receiptprinter.css";

const ReceiptPrinterContext = createContext(null);

// Creates the zigzag paper-tear pattern at the bottom of the printed receipt
const receiptToothCount = 40;
const receiptToothDepth = 4;
const receiptToothPoints = Array.from(
  { length: receiptToothCount * 2 },
  (_, index) => {
    const x = 100 - ((index + 1) * 100) / (receiptToothCount * 2);
    const y = index % 2 === 0 ? "100%" : `calc(100% - ${receiptToothDepth}px)`;
    return `${x}% ${y}`;
  },
).join(", ");
const receiptClipPath = `polygon(0 0, 100% 0, 100% calc(100% - ${receiptToothDepth}px), ${receiptToothPoints})`;

// Text shown on the printer screen for each step of printing
const statusLabels = {
  processing: "Processing your order",
  printing: "Printing your receipt",
  complete: "Order complete",
};

function useReceiptPrinter(component) {
  const context = useContext(ReceiptPrinterContext);
  if (!context) {
    throw new Error(`${component} must be used inside ReceiptPrinter.Root.`);
  }
  return context;
}

// Shares the current printing stage (processing, printing, complete) with all parts of the printer
function ReceiptPrinterRoot({
  "aria-label": ariaLabel = "Receipt printer",
  children,
  className = "",
  stage = "processing",
  ...props
}) {
  return (
    <ReceiptPrinterContext.Provider value={{ stage }}>
      <section
        aria-label={ariaLabel}
        className={`rp-root ${className}`.trim()}
        data-stage={stage}
        {...props}
      >
        {children}
      </section>
    </ReceiptPrinterContext.Provider>
  );
}

function ReceiptPrinterMachine({ children, className = "", ...props }) {
  return (
    <div className={`rp-machine ${className}`.trim()} {...props}>
      {children}
      <div aria-hidden="true" className="rp-slot" />
    </div>
  );
}

function ReceiptPrinterHeader({ children, className = "", ...props }) {
  return (
    <div className={`rp-header ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

function ReceiptPrinterScreen({ children, className = "", ...props }) {
  return (
    <div className={`rp-screen ${className}`.trim()} {...props}>
      <div className="rp-screen-inner">{children}</div>
    </div>
  );
}

function ReceiptPrinterStatus({ children, className = "", ...props }) {
  const { stage } = useReceiptPrinter("ReceiptPrinter.Status");
  const isComplete = stage === "complete";

  return (
    <div className={`rp-status ${className}`.trim()} {...props}>
      <span
        aria-hidden="true"
        className={`rp-status-icon ${isComplete ? "is-complete" : "is-working"}`}
      >
        {isComplete ? (
          <CheckCircle2 size={18} />
        ) : (
          <Loader2 size={18} className="rp-spin" />
        )}
      </span>
      <div aria-live="polite" role="status" className="rp-status-text">
        {children ?? statusLabels[stage]}
      </div>
    </div>
  );
}

// Slides the receipt paper out from inside the printer when printing starts
function ReceiptPrinterOutput({ children, className = "", ...props }) {
  const { stage } = useReceiptPrinter("ReceiptPrinter.Output");
  const isVisible = stage !== "processing";
  const motionClass =
    stage === "printing"
      ? "is-printing"
      : stage === "complete"
        ? "is-complete"
        : "";

  return (
    <div className={`rp-output ${className}`.trim()} {...props}>
      {isVisible && <div aria-hidden="true" className="rp-slot-shadow" />}
      <div
        aria-hidden={stage !== "complete"}
        className={`rp-paper-motion ${motionClass}`.trim()}
      >
        {children}
      </div>
    </div>
  );
}

function ReceiptPrinterPaper({ children, className = "", style, ...props }) {
  return (
    <article
      className={`rp-paper ${className}`.trim()}
      style={{ clipPath: receiptClipPath, ...style }}
      {...props}
    >
      {children}
    </article>
  );
}

function ReceiptPrinter({ children }) {
  return children;
}

ReceiptPrinter.Header = ReceiptPrinterHeader;
ReceiptPrinter.Machine = ReceiptPrinterMachine;
ReceiptPrinter.Output = ReceiptPrinterOutput;
ReceiptPrinter.Paper = ReceiptPrinterPaper;
ReceiptPrinter.Root = ReceiptPrinterRoot;
ReceiptPrinter.Screen = ReceiptPrinterScreen;
ReceiptPrinter.Status = ReceiptPrinterStatus;

export { ReceiptPrinter };
export default ReceiptPrinter;
