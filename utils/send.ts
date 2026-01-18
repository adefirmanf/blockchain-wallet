import { createWalletClient, http, } from "viem"
import { Account} from "viem"
import { sepolia } from "viem/chains"


export const sendTransaction = async (to: `0x${string}`, amount: bigint, account:Account): Promise<`0x${string}`> => {
	try{
	const client  = createWalletClient({
		chain: sepolia,
		transport: http(),
		account: account,
	})

	const hash = await client.sendTransaction({
		account: 	account,
		to: to,
		value: amount,
	})

	return hash 
	}
	catch(error){
		console.error("Error sending transaction:", error)
		throw error
	}
}