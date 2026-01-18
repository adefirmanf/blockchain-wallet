import { mnemonicToAccount, MnemonicToAccountOptions } from 'viem/accounts'
import {createWalletClient, createPublicClient, http, formatEther} from "viem"
import {sepolia} from "viem/chains"

export const getAccount = (options?: MnemonicToAccountOptions) => {
	const mnemonic = "hint eight novel vintage attract panic brand dash song blind want during"
	// const mnemonic = generateMnemonic(english)
	return mnemonicToAccount(mnemonic, options)
}

export const getDefaultAddress = (): { address: `0x${string}` } => {
	const account	= getAccount()
	// console.log("Address:", account.address)
	return {	address: account.address }
}

export const getAccountBalance = async (): Promise<number> => {
	const account = getAccount()

	const client = createPublicClient({
		chain: sepolia,
		transport: http(),
	})

	const balance = await client.getBalance({
		address: account.address,
	})

	// Convert Wei to ETH
	const ethBalance = formatEther(balance)
	// const ethBalance = "0.0"
	return parseFloat(ethBalance)
}