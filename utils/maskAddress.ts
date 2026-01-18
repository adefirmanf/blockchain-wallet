export const maskAddress = (address: `0x${string}`): string => {
	if (address.length < 10) return address;
	return `${address.slice(0, 6)}...${address.slice(-4)}`;
} 