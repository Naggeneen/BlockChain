export const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS_HERE";

export const CONTRACT_ABI = [
    {
        "inputs":[
            {"internalType":"uint8","name":"choice","type":"uint8"}
        ],
        "name":"play",
        "outputs":[],
        "stateMutability":"nonpayable",
        "type":"function"
    },
    {
        "inputs":[{"internalType":"address","name":"player","type":"address"}],
        "name":"getHistory",
        "outputs":[
            {
                "components":[
                    {"internalType":"uint8","name":"user","type":"uint8"},
                    {"internalType":"uint8","name":"computer","type":"uint8"},
                    {"internalType":"bool","name":"win","type":"bool"}
                ],
                "internalType":"struct RPS.Game[]",
                "name":"",
                "type":"tuple[]"
            }
        ],
        "stateMutability":"view",
        "type":"function"
    }
];