import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./contract.js";

let provider;
let signer;
let contract;
let currentAccount;

// UI elements
const connectBtn = document.getElementById("connectBtn");
const addressDisplay = document.getElementById("addressDisplay");
const historyDiv = document.getElementById("history");

async function connectWallet() {
    if (!window.ethereum) {
        alert("Install MetaMask!");
        return;
    }

    const accounts = await ethereum.request({ method: "eth_requestAccounts" });
    currentAccount = accounts[0];
    addressDisplay.innerHTML = "Connected: " + currentAccount;

    provider = new ethers.providers.Web3Provider(window.ethereum);
    signer = provider.getSigner();
    contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

    loadHistory();
}

async function play(choice) {
    if (!contract) return alert("Connect wallet first");

    const tx = await contract.play(choice);
    await tx.wait();

    loadHistory();
}

async function loadHistory() {
    historyDiv.innerHTML = "Loading...";

    const games = await contract.getHistory(currentAccount);

    let html = "";
    games.forEach((g, index) => {
        const user = ["Rock", "Paper", "Scissors"][g.user];
        const comp = ["Rock", "Paper", "Scissors"][g.computer];
        const res = g.win ? "WIN" : (g.user === g.computer ? "DRAW" : "LOSE");

        html += `
            <div class="history-item">
                <b>Game #${index + 1}</b><br>
                You: ${user}<br>
                Computer: ${comp}<br>
                Result: <span class="${res.toLowerCase()}">${res}</span>
                <hr>
            </div>
        `;
    });

    historyDiv.innerHTML = html;
}

// MULTI-address support: detect account change
if (window.ethereum) {
    ethereum.on("accountsChanged", function (acc) {
        currentAccount = acc[0];
        addressDisplay.innerHTML = "Connected: " + currentAccount;
        loadHistory();
    });
}

connectBtn.onclick = connectWallet;

document.getElementById("rock").onclick = () => play(0);
document.getElementById("paper").onclick = () => play(1);
document.getElementById("scissors").onclick = () => play(2);