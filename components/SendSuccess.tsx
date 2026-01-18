import { View, Text, Pressable, Linking } from 'react-native';
import { Container } from './Container';
import { ButtonGroupColumn, ButtonGroupRow } from './ui/BasicButton';
import { BasicButton } from './ui/BasicButton';
import { maskAddress } from 'utils/maskAddress';

interface SendSuccessProps {
	amount: string;
	recipient: string;
	txHash: string;
	onDone: () => void;
}

export function SendSuccess({ amount, recipient, txHash, onDone }: SendSuccessProps) {
	const handleOpenEtherscan = async () => {
		const url = `https://sepolia.etherscan.io/tx/${txHash}`;
		try {
			await Linking.openURL(url);
		} catch (error) {
			console.error('Failed to open URL:', error);
		}
	};

	return (
		<Container className='m-0'>
			<View className="flex-1 px-6 pt-12 justify-center items-center">
				{/* Success Content */}
				<View className="w-full items-center">
					{/* Title */}
					<Text className="text-7xl font-bold text-wise-green-forest">
						ALL SENT
					</Text>

					{/* Subtitle */}
					<Text className="text-wise-green-forest text-center text-lg mb-2 px-4">
						Your money's there, just like that.
					</Text>
					<View className="w-full rounded-xl px-4 py-4 mb-5 text-center">
						<Text className='text-md text-wise-green-forest'>Your amount have been successfully transferred {amount} ETH to {maskAddress(recipient as `0x${string}`)}.</Text>
					</View>
					{/* Transaction Details */}
					<ButtonGroupRow>
						<BasicButton onPress={onDone} text='Done' />
						<BasicButton onPress={handleOpenEtherscan} text='View on Etherscan' />
					</ButtonGroupRow>

				</View>
			</View>
		</Container>
	);
}
