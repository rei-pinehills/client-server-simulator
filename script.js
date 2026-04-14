const responses = {
    "GET /": { status: 200, message:"200 OK - HTML page returned" },
    "POST /login": { status:401, message:"401 Unauthorized - Wrong credentials" },
    "GET /secret": { status:403, message: "403 Forbidden - Access denied"},

};
function addLog(elementId, text, className) {
    const div = document.createElement("div");
    div.classList.add("log-entry", className);
    div.textContent = text;
    document.getElementById(elementId).appendChild(div);
}
function showArrow(text, direction) {
    const arrow = document.getElementById("arrow");
    arrow.textContent = direction === "right" ? "->->->\n" + text + "\n->->->" : "<-<-<-\n" + text + "\n<-<-<-";
    arrow.style.opacity ="1";
    setTimeout(() => {
        arrow.style.opacity = "0";
    }, 1500);
}

function sendRequest(method, path) {
    const key = method + " " + path;
    const response = responses[key];

    addLog("client-log", "-> " + method + " " + path, "request");
    showArrow(method + " " + path, "right");

    setTimeout(() => {
        if (response.status === 200) {
            addLog("server-log", "<-" + response.message, "response-ok");
            showArrow(response.message, "left");
            setTimeout(() => {
                addLog("client-log", "<- " + response.message, "response-ok");
            }, 800);
        } else {
            addLog("server-log", "<- " + response.message, "response-error");
            showArrow(response.message, "left");
            setTimeout(() => {
                addLog("client-log", "<- " + response.message, "response-error");
            }, 800);
        }
    }, 1000);
}
function clearLogs() {
    document.getElementById("client-log").innerHTML = "";
    document.getElementById("server-log").innerHTML = "";
    document.getElementById("arrow").style.opacity = "0";    
}