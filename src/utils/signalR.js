import { HubConnectionBuilder, HttpTransportType } from "@microsoft/signalr";
const dev = "https://communication.d7ksuper.com/dev-sgnl/";
const stage = "https://communication.d7ksuper.com/stage-sgnl/";
const prod = "https://communication.d7ksuper.com/sgnl/";
let defaultUrl = dev;

let userTracker = null;
let customerSupport = null;
let logger = null;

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
async function startHub(hub) {
  if (hub) {
    try {
      await hub.start();
    } catch (error) {
      console.error("Error starting hub connection:", error);
      throw error;
    }
  } else {
    console.error("Hub connection is not initialized.");
  }
}

export {
  userTrackerHub,
  customerSupportHub,
  startHub,
  userTracker,
  customerSupport,
  loggerHub,
  logger,
};
