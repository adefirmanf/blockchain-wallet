import { mnemonicToAccount } from 'viem/accounts'
import { english, generateMnemonic } from 'viem/accounts'

export const GenerateMnemonic = (): {	mnemonic: string; address: `0x${string}` } => {
	const mnemonic = "hint eight novel vintage attract panic brand dash song blind want during"
	// const mnemonic = generateMnemonic(english)
	const account = mnemonicToAccount(mnemonic)

	console.log('Generated Mnemonic:', account)
	return {	mnemonic, address: account.address }
}