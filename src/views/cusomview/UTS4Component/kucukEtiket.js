const kucukEtiketMessages = {
  tr: {
    kucukEtiket: {
      title: "KÜÇÜK ETİKET YAZDIRMA",
      labels: {
        customerCode: "Müş. Kodu:",
        code: "Kod:",
        trackingNo: "İzl. No:",
        shipmentDate: "Sevk Tarihi:",
        revNo: "ZGS/Rev No:",
        company: "Firma:",
        quantity: "Adet:",
        labelCount: "Etiket Sayısı:",
        note: "NOT:",
      },
      buttons: {
        getLabel: "ETİKET AL",
      },
      messages: {
        errorTitle: "Hata",
        warningTitle: "Uyarı",
        companyListError: "Firma listesi alınırken hata oluştu.",
        noteListError: "Not listesi alınırken hata oluştu.",
        noteRequired: "Not Seçimi Boş Olamaz..!",
        dateRequired: "Tarih Seçimi Boş Olamaz..!",
        quantityRequired: "Adet Boş Olamaz..!",
        labelTemplateError: "Bilinmeyen hata oluştu.",
        printError: "Etiket yazdırma hatası.",
      },
    },
  },
  en: {
    kucukEtiket: {
      title: "SMALL LABEL PRINTING",
      labels: {
        customerCode: "Cust. Code:",
        code: "Code:",
        trackingNo: "Trace No:",
        shipmentDate: "Shipment Date:",
        revNo: "Rev No:",
        company: "Company:",
        quantity: "Quantity:",
        labelCount: "Label Count:",
        note: "NOTE:",
      },
      buttons: {
        getLabel: "GET LABEL",
      },
      messages: {
        errorTitle: "Error",
        warningTitle: "Warning",
        companyListError:
          "An error occurred while fetching company list.",
        noteListError:
          "An error occurred while fetching note list.",
        noteRequired: "Note selection cannot be empty..!",
        dateRequired: "Date selection cannot be empty..!",
        quantityRequired: "Quantity cannot be empty..!",
        labelTemplateError:
          "An unknown error occurred.",
        printError: "Label printing error.",
      },
    },
  },
  ro: {
    kucukEtiket: {
      title: "TIPĂRIRE ETICHETĂ MICĂ",
      labels: {
        customerCode: "Cod client:",
        code: "Cod:",
        trackingNo: "Nr. urmărire:",
        shipmentDate: "Dată livrare:",
        revNo: "Nr. revizie:",
        company: "Firmă:",
        quantity: "Cantitate:",
        labelCount: "Număr etichete:",
        note: "NOTĂ:",
      },
      buttons: {
        getLabel: "OBȚINE ETICHETĂ",
      },
      messages: {
        errorTitle: "Eroare",
        warningTitle: "Avertizare",
        companyListError:
          "A apărut o eroare la preluarea listei de firme.",
        noteListError:
          "A apărut o eroare la preluarea listei de note.",
        noteRequired:
          "Selectarea notei nu poate fi goală..!",
        dateRequired:
          "Selectarea datei nu poate fi goală..!",
        quantityRequired:
          "Cantitatea nu poate fi goală..!",
        labelTemplateError:
          "A apărut o eroare necunoscută.",
        printError: "Eroare la tipărirea etichetei.",
      },
    },
  },
};

export default kucukEtiketMessages;

