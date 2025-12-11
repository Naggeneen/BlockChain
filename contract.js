export const CONTRACT_ADDRESS = "0xEf460C108D84F76a1674f4ceB8EAFddcc524a24B";

export const CONTRACT_ABI = [
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "player",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint8",
				"name": "userChoice",
				"type": "uint8"
			},
			{
				"indexed": false,
				"internalType": "uint8",
				"name": "computerChoice",
				"type": "uint8"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "win",
				"type": "bool"
			}
		],
		"name": "GamePlayed",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint8",
				"name": "userChoice",
				"type": "uint8"
			}
		],
		"name": "play",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "player",
				"type": "address"
			}
		],
		"name": "getHistory",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint8",
						"name": "user",
						"type": "uint8"
					},
					{
						"internalType": "uint8",
						"name": "computer",
						"type": "uint8"
					},
					{
						"internalType": "bool",
						"name": "win",
						"type": "bool"
					}
				],
				"internalType": "struct RPS.Game[]",
				"name": "",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "history",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "user",
				"type": "uint8"
			},
			{
				"internalType": "uint8",
				"name": "computer",
				"type": "uint8"
			},
			{
				"internalType": "bool",
				"name": "win",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];