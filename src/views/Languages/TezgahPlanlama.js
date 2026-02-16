const tezgahPlanlamaMessages = {
  tr: {
    tezgahPlanlama: {
      tabs: {
        jobList: "İş Listesi",
        detail: "Detay",
        jobCreate: "İş Emri Oluştur",
      },
      labels: {
        machines: "Tezgahlar",
        status: "Statü",
        date: "Tarih",
        partCode: "Parça Kodu",
        sameGroupSearch: "Aynı gruptaki tüm tezgahlarda ara",
        newQuantity: "Yeni Miktar",
        newNote: "Yeni Not",
      },
      buttons: {
        list: "Listele",
        listJob: "İş Emri Listele",
        save: "Kaydet",
        back: "Geri",
        transfer: "Aktar",
        clear: "Temizle",
        updateQuantity: "Miktar Güncelle",
        updateNote: "Not Güncelle",
        close: "Kapat",
        change: "Değiştir",
        delete: "Sil",
        jobExcelUpload: "İş Emri Excel Yükle",
        createJobs: "İş Emri Oluştur",
      },
      statuses: {
        active: "Aktif",
        passive: "Pasif",
        working: "Çalışıyor",
      },
      tables: {
        main: {
          status: "Durum",
          order: "Sıra",
          workOrderNo: "İş Emri No",
          code: "Kod",
          name: "Ad",
          quantity: "Miktar",
          produced: "Üretilen",
          balance: "Bakiye",
          workOrderNote: "İş Emri Notu",
          actions: "İşlemler",
        },
        detail: {
          status: "Durum",
          order: "Sıra",
          workOrderNo: "İş Emri No",
          jobNo: "Job No",
          code: "Kod",
          name: "Ad",
          quantity: "Miktar",
          produced: "Üretilen",
          balance: "Bakiye",
          actions: "İşlemler",
        },
      },
      popup: {
        updateTitle: "Güncelle",
        fields: {
          evrakNo: "EVRAKNO",
          mpsMik: "MPSMIK",
          urtMik: "URTMIK",
          bak: "BAK",
          oran: "ORAN",
        },
      },
      messages: {
        warningTitle: "Uyarı",
        errorTitle: "Hata",
        successTitle: "Başarılı",
        confirmTitle: "Onay",
        deleteConfirmTitle: "Silme Onayı",
        transferTitle: "Aktarım",
        listSaveConfirmText:
          "İş Listesi Kaydetilecek Onaylıyor musunuz?",
        listSaveSuccess: "İş Listesi Kaydedildi.",
        unexpectedError: "Beklenmeyen Hata Oluştu.",
        noteUpdateTitle: "Not Güncelle",
        noteUpdateText:
          "Not Kısmını Güncellemek istiyor musunuz?",
        noteUpdateSuccess: "Not güncellendi.",
        quantityEmpty: "Miktar boş olamaz.",
        quantityUpdateConfirm:
          "Miktarı güncellemek istediğinize emin misiniz?",
        quantityUpdateSuccess: "Miktar güncellendi.",
        rowTransferOk: "Seçilen satır aktarıma uygun.",
        rowTransferConfirm:
          "Seçilen satırı ana listeye aktarmak istiyor musunuz?",
        minOneCriteria:
          "En az 1 tane kriter seçilmeli",
        machineNotSelected: "Tezgah seçilmedi",
        apiGeneralError: "Bir hata oluştu.",
        excelNoData: "Excel dosyasında hiçbir veri yok.",
        excelEmptyRows: "Excel dosyasında boş veri var.",
        jobCreateConfirm: "İş emri oluşturmak istediğinize emin misiniz?",
        noExcelRows: "Veri yok",
        excelUploadSuccess: "Excel yüklendi.",
      },
      dialogs: {
        accept: "Evet",
        cancel: "Vazgeç",
      },
    },
  },
  en: {
    tezgahPlanlama: {
      tabs: {
        jobList: "Job List",
        detail: "Detail",
        jobCreate: "Create Work Orders",
      },
      labels: {
        machines: "Machines",
        status: "Status",
        date: "Date",
        partCode: "Part Code",
        sameGroupSearch: "Search in all machines in same group",
        newQuantity: "New Quantity",
        newNote: "New Note",
      },
      buttons: {
        list: "List",
        listJob: "List Work Orders",
        save: "Save",
        back: "Back",
        transfer: "Transfer",
        clear: "Clear",
        updateQuantity: "Update Quantity",
        updateNote: "Update Note",
        close: "Close",
        change: "Change",
        delete: "Delete",
        jobExcelUpload: "Upload Work Order Excel",
        createJobs: "Create Work Orders",
      },
      statuses: {
        active: "Active",
        passive: "Passive",
        working: "Running",
      },
      tables: {
        main: {
          status: "Status",
          order: "Order",
          workOrderNo: "Work Order No",
          code: "Code",
          name: "Name",
          quantity: "Quantity",
          produced: "Produced",
          balance: "Balance",
          workOrderNote: "Work Order Note",
          actions: "Actions",
        },
        detail: {
          status: "Status",
          order: "Order",
          workOrderNo: "Work Order No",
          jobNo: "Job No",
          code: "Code",
          name: "Name",
          quantity: "Quantity",
          produced: "Produced",
          balance: "Balance",
          actions: "Actions",
        },
      },
      popup: {
        updateTitle: "Update",
        fields: {
          evrakNo: "EVRAKNO",
          mpsMik: "MPSMIK",
          urtMik: "URTMIK",
          bak: "BAK",
          oran: "ORAN",
        },
      },
      messages: {
        warningTitle: "Warning",
        errorTitle: "Error",
        successTitle: "Success",
        confirmTitle: "Confirm",
        deleteConfirmTitle: "Delete Confirmation",
        transferTitle: "Transfer",
        listSaveConfirmText:
          "The job list will be saved. Do you confirm?",
        listSaveSuccess: "Job list has been saved.",
        unexpectedError: "An unexpected error occurred.",
        noteUpdateTitle: "Update Note",
        noteUpdateText:
          "Do you want to update the note section?",
        noteUpdateSuccess: "Note has been updated.",
        quantityEmpty: "Quantity cannot be empty.",
        quantityUpdateConfirm:
          "Are you sure you want to update the quantity?",
        quantityUpdateSuccess: "Quantity has been updated.",
        rowTransferOk: "Selected row is suitable for transfer.",
        rowTransferConfirm:
          "Do you want to transfer the selected row to the main list?",
        minOneCriteria:
          "At least one criteria must be selected.",
        machineNotSelected: "Machine is not selected.",
        apiGeneralError: "An error occurred.",
        excelNoData: "There is no data in the Excel file.",
        excelEmptyRows: "There are empty rows in the Excel file.",
        jobCreateConfirm: "Are you sure you want to create work orders?",
        noExcelRows: "No data",
        excelUploadSuccess: "Excel file has been loaded.",
      },
      dialogs: {
        accept: "Yes",
        cancel: "Cancel",
      },
    },
  },
  ro: {
    tezgahPlanlama: {
      tabs: {
        jobList: "Listă lucrări",
        detail: "Detaliu",
        jobCreate: "Creează ordine de lucru",
      },
      labels: {
        machines: "Mașini",
        status: "Status",
        date: "Dată",
        partCode: "Cod piesă",
        sameGroupSearch:
          "Caută în toate mașinile din același grup",
        newQuantity: "Cantitate nouă",
        newNote: "Notă nouă",
      },
      buttons: {
        list: "Listează",
        listJob: "Listează ordine de lucru",
        save: "Salvează",
        back: "Înapoi",
        transfer: "Transferă",
        clear: "Curăță",
        updateQuantity: "Actualizează cantitatea",
        updateNote: "Actualizează nota",
        close: "Închide",
        change: "Modifică",
        delete: "Șterge",
        jobExcelUpload: "Încarcă Excel ordine lucru",
        createJobs: "Creează ordine de lucru",
      },
      statuses: {
        active: "Activ",
        passive: "Inactiv",
        working: "În lucru",
      },
      tables: {
        main: {
          status: "Status",
          order: "Ordine",
          workOrderNo: "Nr. ordin lucru",
          code: "Cod",
          name: "Denumire",
          quantity: "Cantitate",
          produced: "Produs",
          balance: "Sold",
          workOrderNote: "Notă ordin lucru",
          actions: "Acțiuni",
        },
        detail: {
          status: "Status",
          order: "Ordine",
          workOrderNo: "Nr. ordin lucru",
          jobNo: "Job Nr.",
          code: "Cod",
          name: "Denumire",
          quantity: "Cantitate",
          produced: "Produs",
          balance: "Sold",
          actions: "Acțiuni",
        },
      },
      popup: {
        updateTitle: "Actualizare",
        fields: {
          evrakNo: "EVRAKNO",
          mpsMik: "MPSMIK",
          urtMik: "URTMIK",
          bak: "BAK",
          oran: "ORAN",
        },
      },
      messages: {
        warningTitle: "Avertizare",
        errorTitle: "Eroare",
        successTitle: "Succes",
        confirmTitle: "Confirmare",
        deleteConfirmTitle: "Confirmare ștergere",
        transferTitle: "Transfer",
        listSaveConfirmText:
          "Lista de lucrări va fi salvată. Confirmi?",
        listSaveSuccess:
          "Lista de lucrări a fost salvată.",
        unexpectedError:
          "A apărut o eroare neașteptată.",
        noteUpdateTitle: "Actualizare notă",
        noteUpdateText:
          "Vrei să actualizezi secțiunea de notă?",
        noteUpdateSuccess: "Nota a fost actualizată.",
        quantityEmpty:
          "Cantitatea nu poate fi goală.",
        quantityUpdateConfirm:
          "Ești sigur că vrei să actualizezi cantitatea?",
        quantityUpdateSuccess:
          "Cantitatea a fost actualizată.",
        rowTransferOk:
          "Rândul selectat este potrivit pentru transfer.",
        rowTransferConfirm:
          "Vrei să transferi rândul selectat în lista principală?",
        minOneCriteria:
          "Trebuie selectat cel puțin un criteriu.",
        machineNotSelected:
          "Mașina nu este selectată.",
        apiGeneralError:
          "A apărut o eroare.",
        excelNoData: "Nu există date în fișierul Excel.",
        excelEmptyRows: "Există rânduri goale în fișierul Excel.",
        jobCreateConfirm:
          "Ești sigur că vrei să creezi ordinele de lucru?",
        noExcelRows: "Nu există date",
        excelUploadSuccess: "Fișierul Excel a fost încărcat.",
      },
      dialogs: {
        accept: "Da",
        cancel: "Renunță",
      },
    },
  },
};

export default tezgahPlanlamaMessages;

