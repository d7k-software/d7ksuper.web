import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import DataGrid from "devextreme/ui/data_grid";

function escapeHtml(value) {
  if (value == null) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatCurrentDateTime() {
  return new Date().toLocaleString("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatCellValue(value, format) {
  if (value == null || value === "") return "";
  if (value instanceof Date) {
    return value.toLocaleDateString("tr-TR");
  }
  if (typeof value === "number" && format) {
    return value.toLocaleString("tr-TR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 3,
    });
  }
  if (typeof value === "object") {
    if (value.AD) return String(value.AD);
    if (value.KOD && value.AD) return `${value.KOD} - ${value.AD}`;
    if (value.text) return String(value.text);
    return "";
  }
  return String(value);
}

function isNumericColumn(column) {
  const field = String(column.field || "").toUpperCase();
  const caption = String(column.caption || "").toUpperCase();
  return (
    column.dataType === "number" ||
    field.includes("MIKTAR") ||
    field.includes("TUTAR") ||
    field.includes("FIYAT") ||
    field.includes("KDV") ||
    field.includes("ISKONTO") ||
    field.includes("ADET") ||
    caption.includes("MİKTAR") ||
    caption.includes("MIKTAR") ||
    caption.includes("TUTAR") ||
    caption.includes("FİYAT") ||
    caption.includes("FIYAT") ||
    caption.includes("KDV") ||
    caption.includes("İSKONTO") ||
    caption.includes("ISKONTO") ||
    caption.includes("ADET")
  );
}

function isNonEmptyRow(row) {
  if (row == null || typeof row !== "object") return false;
  return Object.keys(row).some((key) => {
    const value = row[key];
    return value != null && String(value).trim() !== "";
  });
}

function readInputValue(parent) {
  if (!parent) return "";

  const vSelectSelected = parent.querySelector(".vs__selected");
  if (vSelectSelected && vSelectSelected.textContent.trim()) {
    return vSelectSelected.textContent.trim();
  }

  const dxInput = parent.querySelector(".dx-texteditor-input");
  if (dxInput && (dxInput.value || dxInput.textContent)) {
    return (dxInput.value || dxInput.textContent).trim();
  }

  const vsInput = parent.querySelector(".vs-input--input");
  if (vsInput && vsInput.value != null) {
    return String(vsInput.value).trim();
  }

  const vsSelect = parent.querySelector(".vs-select--input");
  if (vsSelect && vsSelect.value != null) {
    return String(vsSelect.value).trim();
  }

  return "";
}

export function findActiveTabContent(fromElement) {
  const wizard = fromElement
    ? fromElement.closest(".vue-form-wizard")
    : null;
  if (wizard) {
    return wizard.querySelector(".con-tab.vs-tabs--content");
  }
  return document.querySelector(".con-tab.vs-tabs--content");
}

function findVisibleScope(container) {
  if (!container) return container;

  const panels = container.querySelectorAll(".wizard-tab-container");
  for (let i = 0; i < panels.length; i += 1) {
    const panel = panels[i];
    if (panel.offsetParent || panel.getClientRects().length) {
      return panel;
    }
  }

  return container;
}

export function extractFormFields(container) {
  if (!container) return [];

  const fields = [];
  const seen = new Set();

  const pushField = (label, value) => {
    const cleanLabel = (label || "").replace(/\s+/g, " ").trim();
    const cleanValue = (value || "").replace(/\s+/g, " ").trim();
    if (!cleanLabel || seen.has(cleanLabel) || !cleanValue) return;
    fields.push({ label: cleanLabel, value: cleanValue });
    seen.add(cleanLabel);
  };

  container.querySelectorAll(".kriter-label").forEach((labelEl) => {
    const parent =
      labelEl.closest(".vx-col") ||
      labelEl.parentElement;
    pushField(labelEl.textContent, readInputValue(parent));
  });

  container.querySelectorAll(".vs-con-input-label").forEach((wrap) => {
    const labelEl = wrap.querySelector(".vs-input--label");
    if (!labelEl) return;
    pushField(labelEl.textContent, readInputValue(wrap));
  });

  container
    .querySelectorAll("label:not(.kriter-label):not(.vs-input--label)")
    .forEach((labelEl) => {
      if (
        labelEl.closest(
          ".dx-datagrid, .vs-dropdown-menu, .vs-popup, .dx-overlay-wrapper"
        )
      ) {
        return;
      }

      const parent = labelEl.closest(".vx-col") || labelEl.parentElement;
      pushField(labelEl.textContent, readInputValue(parent));
    });

  container.querySelectorAll("small").forEach((smallEl) => {
    const parent = smallEl.parentElement;
    if (!parent || parent.querySelector(".kriter-label")) return;
    pushField(smallEl.textContent, readInputValue(parent));
  });

  container.querySelectorAll("h4").forEach((h4El) => {
    const parent = h4El.closest(".vx-col") || h4El.parentElement;
    if (!parent) return;
    pushField(h4El.textContent, readInputValue(parent));
  });

  return fields;
}

function getGridInstance(gridEl) {
  if (!gridEl) return null;

  try {
    const instance = DataGrid.getInstance(gridEl);
    if (instance) return instance;
  } catch (error) {
    // DevExtreme instance DOM uzerinden alinamadi.
  }

  let node = gridEl;
  while (node) {
    const vm = node.__vue__;
    if (vm) {
      if (vm.instance && typeof vm.instance.getDataSource === "function") {
        return vm.instance;
      }
      if (vm.$_instance && typeof vm.$_instance.getDataSource === "function") {
        return vm.$_instance;
      }
      const dxChild = (vm.$children || []).find(
        (child) =>
          child.instance && typeof child.instance.getDataSource === "function"
      );
      if (dxChild) return dxChild.instance;
    }
    node = node.parentElement;
  }

  return null;
}

function getVisibleGridElements(container) {
  return Array.from(
    container.querySelectorAll(".dx-datagrid.dx-gridbase-container, .dx-datagrid")
  ).filter((gridEl, index, list) => {
    if (gridEl.closest(".vs-popup, .dx-overlay-wrapper, .dx-popup-wrapper")) {
      return false;
    }
    if (!(gridEl.offsetParent || gridEl.getClientRects().length)) {
      return false;
    }
    return list.indexOf(gridEl) === index;
  });
}

function getGridColumns(instance) {
  let columns = instance.getVisibleColumns() || [];

  if (!columns.length) {
    columns = instance.option("columns") || [];
  }

  return columns
    .filter(
      (column) =>
        column.dataField &&
        column.visible !== false &&
        column.type !== "selection" &&
        column.type !== "buttons" &&
        !String(column.dataField).startsWith("ACTION_")
    )
    .map((column) => ({
      field: column.dataField,
      caption: column.caption || column.dataField,
      format: column.format,
      dataType: column.dataType,
    }));
}

function rowHasVisibleValue(row, columns) {
  return columns.some((column) => {
    const value = row[column.field];
    return value != null && String(value).trim() !== "";
  });
}

function getGridRows(instance) {
  const rows = [];

  const pushRows = (items) => {
    if (!Array.isArray(items)) return;
    items.forEach((row) => {
      if (isNonEmptyRow(row)) rows.push(row);
    });
  };

  const pushStoreRows = (store) => {
    if (!store) return;
    if (Array.isArray(store._array)) pushRows(store._array);
    else if (Array.isArray(store.__rawData)) pushRows(store.__rawData);
    else if (Array.isArray(store._items)) pushRows(store._items);
  };

  const dataSource = instance.getDataSource();
  if (dataSource) {
    if (typeof dataSource.store === "function") {
      pushStoreRows(dataSource.store());
    }
    if (!rows.length && Array.isArray(dataSource._items)) {
      pushRows(dataSource._items);
    }
    if (!rows.length && typeof dataSource.items === "function") {
      pushRows(dataSource.items());
    }
  }

  if (!rows.length) {
    const optionDataSource = instance.option("dataSource");
    if (Array.isArray(optionDataSource)) {
      pushRows(optionDataSource);
    } else if (optionDataSource && typeof optionDataSource.items === "function") {
      pushRows(optionDataSource.items());
    } else if (optionDataSource && typeof optionDataSource.store === "function") {
      pushStoreRows(optionDataSource.store());
    } else if (optionDataSource && optionDataSource.store) {
      pushStoreRows(optionDataSource.store);
    }
  }

  if (!rows.length) {
    pushRows(
      instance
        .getVisibleRows()
        .filter((row) => row.rowType === "data")
        .map((row) => row.data)
    );
  }

  return rows.filter(isNonEmptyRow);
}

function extractTableFromGridDom(gridEl) {
  const headerRow = gridEl.querySelector(".dx-datagrid-headers .dx-header-row");
  if (!headerRow) return null;

  const columns = [];
  headerRow.querySelectorAll('td[role="columnheader"]').forEach((cell) => {
    if (
      cell.classList.contains("dx-command-select") ||
      cell.classList.contains("dx-command-edit") ||
      cell.classList.contains("dx-hidden-cell")
    ) {
      return;
    }

    const caption = (cell.textContent || cell.getAttribute("aria-label") || "")
      .replace(/\s+/g, " ")
      .trim();
    if (!caption) return;

    columns.push({
      field: `col_${columns.length}`,
      caption,
        dataType: null,
    });
  });

  if (!columns.length) return null;

  const rows = [];
  gridEl
    .querySelectorAll(".dx-datagrid-rowsview .dx-data-row")
    .forEach((rowEl) => {
      const values = [];
      rowEl.querySelectorAll('td[role="gridcell"]').forEach((cell) => {
        if (
          cell.classList.contains("dx-command-select") ||
          cell.classList.contains("dx-command-edit") ||
          cell.classList.contains("dx-hidden-cell")
        ) {
          return;
        }
        values.push((cell.textContent || "").replace(/\s+/g, " ").trim());
      });

      if (!values.length || !values.some((value) => value)) return;

      const row = {};
      values.forEach((value, index) => {
        if (columns[index]) row[columns[index].field] = value;
      });
      rows.push(row);
    });

  if (!rows.length) return null;
  return { columns, rows };
}

function extractGridTable(gridEl) {
  const instance = getGridInstance(gridEl);
  if (instance) {
    const columns = getGridColumns(instance);
    const rows = getGridRows(instance).filter((row) =>
      rowHasVisibleValue(row, columns)
    );
    if (columns.length && rows.length) {
      return { columns, rows };
    }
  }

  return extractTableFromGridDom(gridEl);
}

export function extractGridTables(container) {
  if (!container) return [];

  const tables = [];

  getVisibleGridElements(container).forEach((gridEl) => {
    const table = extractGridTable(gridEl);
    if (table && table.rows.length) {
      tables.push(table);
    }
  });

  if (tables.length > 1) {
    return [tables.sort((a, b) => b.rows.length - a.rows.length)[0]];
  }

  return tables;
}

function getPrintLayout(tables) {
  const maxColumnCount = tables.reduce(
    (max, table) => Math.max(max, table.columns.length),
    0
  );
  const contentWidth = Math.max(1100, maxColumnCount * 135);
  const tableFontSize = maxColumnCount > 10 ? 10 : 12;
  const cellPadding = maxColumnCount > 10 ? "5px 6px" : "6px 8px";

  return {
    contentWidth,
    tableFontSize,
    cellPadding,
    isWide: contentWidth > 1100,
  };
}

function buildPrintHtml({ title, fields, tables }) {
  const layout = getPrintLayout(tables);
  let html = `<div data-pdf-wide="${layout.isWide ? "true" : "false"}" style="font-family: Arial, sans-serif; padding: 24px; width: ${layout.contentWidth}px; color: #222; background: #fff;">`;
  html += `<div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin: 0 0 16px 0;">
    <h2 style="margin: 0; font-size: 20px;">${escapeHtml(title)}</h2>
    <div style="font-size: 12px; color: #555; white-space: nowrap;">${escapeHtml(
      formatCurrentDateTime()
    )}</div>
  </div>`;

  if (fields.length) {
    html +=
      '<table style="width: 100%; margin-bottom: 24px; border-collapse: collapse; font-size: 13px;">';
    fields.forEach((field) => {
      html += `<tr>
        <td style="padding: 6px 10px; width: 180px; font-weight: 600; vertical-align: top; border-bottom: 1px solid #eee;">${escapeHtml(
          field.label
        )}</td>
        <td style="padding: 6px 10px; vertical-align: top; border-bottom: 1px solid #eee;">${escapeHtml(
          field.value
        )}</td>
      </tr>`;
    });
    html += "</table>";
  }

  tables.forEach((table, index) => {
    html += `<table style="width: 100%; table-layout: auto; border-collapse: collapse; margin-bottom: ${
      index < tables.length - 1 ? "24px" : "0"
    }; font-size: ${layout.tableFontSize}px;">`;
    html += '<thead><tr>';
    table.columns.forEach((column) => {
      const align = isNumericColumn(column) ? "right" : "left";
      html += `<th style="padding: ${layout.cellPadding}; border: 1px solid #ccc; background: #f5f5f5; text-align: ${align}; white-space: nowrap;">${escapeHtml(
        column.caption
      )}</th>`;
    });
    html += "</tr></thead><tbody>";

    table.rows.forEach((row) => {
      html += "<tr>";
      table.columns.forEach((column) => {
        const align = isNumericColumn(column) ? "right" : "left";
        html += `<td style="padding: ${layout.cellPadding}; border: 1px solid #ddd; vertical-align: top; text-align: ${align};">${escapeHtml(
          formatCellValue(row[column.field], column.format)
        )}</td>`;
      });
      html += "</tr>";
    });

    html += "</tbody></table>";
  });

  html += "</div>";
  return html;
}

function collectPageBreakPoints(content, canvas) {
  if (!content) return [];

  const contentRect = content.getBoundingClientRect();
  const scaleY = canvas.height / contentRect.height;
  const breakPoints = [];

  content.querySelectorAll("h2, table, tr").forEach((element) => {
    const rect = element.getBoundingClientRect();
    const bottom = Math.floor((rect.bottom - contentRect.top) * scaleY);
    if (bottom > 0 && bottom < canvas.height) {
      breakPoints.push(bottom);
    }
  });

  return Array.from(new Set(breakPoints)).sort((a, b) => a - b);
}

function findSafeSliceHeight(sourceY, maxSliceHeight, canvasHeight, breakPoints) {
  const maxEnd = Math.min(sourceY + maxSliceHeight, canvasHeight);
  if (maxEnd >= canvasHeight) {
    return canvasHeight - sourceY;
  }

  const minEnd = sourceY + Math.floor(maxSliceHeight * 0.35);
  const safeEnd = breakPoints
    .filter((point) => point > minEnd && point <= maxEnd)
    .pop();

  if (!safeEnd || safeEnd <= sourceY) {
    return maxSliceHeight;
  }

  return safeEnd - sourceY;
}

async function renderHtmlToPdf(html, fileName) {
  const host = document.createElement("div");
  host.style.position = "fixed";
  host.style.left = "-10000px";
  host.style.top = "0";
  host.style.zIndex = "-1";
  host.innerHTML = html;
  document.body.appendChild(host);

  const content = host.firstElementChild;
  const isWide = content && content.getAttribute("data-pdf-wide") === "true";
  const canvas = await html2canvas(content, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
  });
  const breakPoints = collectPageBreakPoints(content, canvas);

  document.body.removeChild(host);

  const pdf = new jsPDF(isWide ? "l" : "p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const continuationTopMargin = 12;
  const footerHeight = 12;
  const pixelsPerMm = canvas.width / pageWidth;

  let sourceY = 0;
  let pageIndex = 0;

  while (sourceY < canvas.height) {
    if (pageIndex > 0) {
      pdf.addPage();
    }

    const topMargin = pageIndex === 0 ? 0 : continuationTopMargin;
    const availableHeightMm = pageHeight - topMargin - footerHeight;
    const maxSliceHeight = Math.min(
      Math.floor(availableHeightMm * pixelsPerMm),
      canvas.height - sourceY
    );
    const sliceHeight = findSafeSliceHeight(
      sourceY,
      maxSliceHeight,
      canvas.height,
      breakPoints
    );
    const pageCanvas = document.createElement("canvas");
    pageCanvas.width = canvas.width;
    pageCanvas.height = sliceHeight;

    const pageContext = pageCanvas.getContext("2d");
    pageContext.drawImage(
      canvas,
      0,
      sourceY,
      canvas.width,
      sliceHeight,
      0,
      0,
      canvas.width,
      sliceHeight
    );

    const imgHeight = sliceHeight / pixelsPerMm;
    pdf.addImage(
      pageCanvas.toDataURL("image/png"),
      "PNG",
      0,
      topMargin,
      pageWidth,
      imgHeight
    );

    sourceY += sliceHeight;
    pageIndex += 1;
  }

  const totalPages = pdf.getNumberOfPages();
  for (let page = 1; page <= totalPages; page += 1) {
    pdf.setPage(page);
    pdf.setFillColor(255, 255, 255);
    pdf.rect(0, pageHeight - 10, pageWidth, 10, "F");
    pdf.setFontSize(9);
    pdf.setTextColor(80, 80, 80);
    pdf.text(`Sayfa ${page} / ${totalPages}`, pageWidth / 2, pageHeight - 4, {
      align: "center",
    });
  }

  pdf.save(fileName);
}

export async function exportActiveTabToPdf(fromElement, options = {}) {
  const container = findActiveTabContent(fromElement);
  if (!container) {
    throw new Error("Aktif sayfa içeriği bulunamadı.");
  }

  const scope = findVisibleScope(container);
  const title = options.title || "Sayfa Çıktısı";
  const fields = extractFormFields(scope);
  const tables = extractGridTables(scope);

  if (!fields.length && !tables.length) {
    throw new Error("PDF için evrak bilgisi veya tablo verisi bulunamadı.");
  }

  const fileName =
    options.fileName ||
    `${title.replace(/[^\w\-ğüşıöçĞÜŞİÖÇ ]+/gi, "").trim() || "sayfa"}.pdf`;

  const html = buildPrintHtml({ title, fields, tables });
  await renderHtmlToPdf(html, fileName);

  return { fields, tables };
}
