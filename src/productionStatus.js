//export const baseURL = "https://api.d7ksuper.com/api/"; //CANLI panel.d7k
export const baseURL = 'https://dev-api.d7ksuper.com/api/' //TEST dev-panel.d7k

console.log(window.location.hostname);
if (window.location.hostname == "dev-panel.d7ksuper.com") {
    console.log("DEV API YE GITTIM");
}
else if (window.location.hostname == "panel.d7ksuper.com") {
    console.log("API YE GITTIM");
}