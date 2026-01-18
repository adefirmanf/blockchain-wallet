import { create } from 'zustand';
import { getDefaultAddress, getAccountBalance, getAccount } from '../utils/account';
import { Account } from 'viem';

interface AccountStore {
	account: Account;
	address: string;
	balance: number | null;
	isLoadingBalance: boolean;
	initializeAccount: () => Promise<void>;
	refreshAccount: () => Promise<void>;
}

export const useAccountStore = create<AccountStore>((set, get) => ({
	address: "",
	balance: null,
	isLoadingBalance: true,
	account: {} as Account,

	initializeAccount: async () => {
		try {
			const account = await getAccount();
			set({ account });
			set({ isLoadingBalance: true });
			const address = await getDefaultAddress();
			set({ address: address.address });
			const balance = await getAccountBalance();
			set({ balance, isLoadingBalance: false });
		} catch (error) {
			console.error('Error initializing account:', error);
			set({ isLoadingBalance: false });
		}
	},

	refreshAccount: async () => {
		await get().initializeAccount();
	}

}));
