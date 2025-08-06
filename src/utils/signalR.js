import { HubConnectionBuilder, HttpTransportType } from "@microsoft/signalr";
import { signalRUrl, fileSignalR, baseHUB } from "../productionStatus";

let defaultUrl = signalRUrl;

let userTracker = null;
let customerSupport = null;
let logger = null;
let upload = null;
let plc = null;

let session = null;

const hub = sessionHub();

function tryStartHub(hub) {
  if (!hub) return;

  setTimeout(() => {
    startHub(hub)
      .then(() => {})
      .catch(() => {
        tryStartHub(hub); // Tekrar dene
      });
  }, 5000);
}
if (hub) {
  tryStartHub(hub);
}
// 📌 Hub başlatma/durdurma
async function startHub(hub) {
  if (hub) {
    try {
      await hub.start();

      return { connectionId: hub.connection.connectionId };
    } catch (error) {
      //  console.error("Error starting hub connection:", error);
      throw error;
    }
  } else {
    //  console.error("Hub connection is not initialized.");
  }
}
async function stopHub(hub) {
  if (hub) {
    try {
      await hub.stop();
    } catch (error) {
      throw error;
    }
  }
}
// 📌 DeviceId alma veya oluşturma
function getDeviceId() {
  let deviceId = localStorage.getItem("deviceId");
  if (!deviceId) {
    deviceId = "WEB-" + crypto.randomUUID();
    localStorage.setItem("deviceId", deviceId);
  }
  return deviceId;
}
// 📌 ForceLogout olduğunda yapılacaklar
function UygulamaKapat(message) {
  localStorage.clear();
  window.location.href = "/login";
  window.alert(message);
}
// --- SessionHub ---
function sessionHub() {
  function tryInit() {
    const uData = JSON.parse(localStorage.getItem("UserData") || "{}");
    const currentUserId = uData.id || null;

    if (!currentUserId) {
      // UserId yoksa 5 sn sonra tekrar dene
      setTimeout(tryInit, 5000);
      return;
    }
    const deviceId = getDeviceId();
    if (!deviceId) {
      // UserId yoksa 5 sn sonra tekrar dene
      setTimeout(tryInit, 5000);
      return;
    }

    const url = `${baseHUB}sessionhub?userId=${currentUserId}&device_id=${deviceId}`;

    session = new HubConnectionBuilder()
      .withUrl(url, {
        transport: HttpTransportType.WebSockets,
      })
      .withAutomaticReconnect()
      .build();

    // ForceLogout dinleme
    session.on("ForceLogout", (message) => {
      UygulamaKapat(message);
    });

    // Bağlantı
    async function connect() {
      try {
        await session.start();
      } catch (err) {
        setTimeout(connect, 5000);
      }
    }
    connect();
  }

  tryInit();
  return session;
}
function userTrackerHub(token) {
  userTracker = new HubConnectionBuilder()
    .withUrl(defaultUrl + "usertrackerhub", {
      accessTokenFactory: () => token,
      transport: HttpTransportType.WebSockets,
    })
    .withAutomaticReconnect()
    .build();
  return userTracker;
}
function customerSupportHub(token) {
  customerSupport = new HubConnectionBuilder()
    .withUrl(defaultUrl + "customersupporthub", {
      accessTokenFactory: () => token,
      transport: HttpTransportType.WebSockets,
    })
    .withAutomaticReconnect()
    .build();
  return customerSupport;
}
function loggerHub(token) {
  logger = new HubConnectionBuilder()
    .withUrl(defaultUrl + "d7kloggerhub", {
      accessTokenFactory: () => token,
      transport: HttpTransportType.WebSockets,
    })
    .withAutomaticReconnect()
    .build();
  return logger;
}
function uploadHub(token) {
  upload = new HubConnectionBuilder()
    .withUrl(fileSignalR + "uploadHub", {
      accessTokenFactory: () => token,
      transport: HttpTransportType.WebSockets,
    })
    .withAutomaticReconnect()
    .build();
  return upload;
}
function plcHub(token) {
  plc = new HubConnectionBuilder()
    // https://g0tz51q2-7029.euw.devtunnels.ms/plchub
    // https://plcreaderapi.d7ksuper.com/plchub

    .withUrl("https://plcreaderapi.d7ksuper.com/plchub", {
      accessTokenFactory: () => token,
      transport: HttpTransportType.WebSockets,
    })
    .withAutomaticReconnect()
    .build();
  return logger;
}
export {
  sessionHub,
  startHub,
  stopHub,
  getDeviceId,
  UygulamaKapat,
  userTrackerHub,
  customerSupportHub,
  loggerHub,
  uploadHub,
  plcHub,
  userTracker,
  customerSupport,
  logger,
  upload,
  plc,
  session,
};
