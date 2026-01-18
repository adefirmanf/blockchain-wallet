import { View, Text, Pressable, Alert, ScrollView } from 'react-native';
import { Container } from './Container';
import { ArrowLeft } from 'iconsax-react-nativejs';
import { BasicButton } from './ui/BasicButton';
import { useAccountStore } from '../store/accountStore';
import { Clipboard } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

interface ReceiveProps {
	onBack: () => void;
}

export function Receive({ onBack }: ReceiveProps) {
	const address = useAccountStore((state) => state.address);

	const handleCopyAddress = async () => {
		try {
			await Clipboard.setString(address);
			Alert.alert('Success', 'Address copied to clipboard');
		} catch (error) {
			Alert.alert('Error', 'Failed to copy address');
			console.error('Copy error:', error);
		}
	};

	return (
		<Container className='p-0'>
			<ScrollView className="flex-1 px-6 pt-12">
				{/* Header */}
				<View className="flex-row items-center mb-8">
					<Pressable onPress={onBack} className="mr-4">
						<ArrowLeft size={24} color="#163300" />
					</Pressable>
					<Text className="text-2xl font-bold text-wise-green-forest">Receive</Text>
				</View>

				{/* QR Code Section */}
				<View className="items-center my-8">
					<View className="bg-white p-6 rounded-2xl">
						<QRCode
							value={address}
							size={220}
							color="#163300"
							backgroundColor="#ffffff"
						/>
					</View>
				</View>

				{/* Address Display */}
				<View className="bg-gray-50 rounded-xl px-4 py-4 mb-6">
					<Text className="text-xs text-gray-500 mb-2">Your Wallet Address</Text>
					<Text className="text-sm font-mono text-wise-green-forest break-all leading-5">
						{address}
					</Text>
				</View>

				{/* Copy Address Button */}
				<View className="mb-6">
					<BasicButton
						onPress={handleCopyAddress}
						text="Copy Address"
					/>
				</View>
			</ScrollView>
		</Container>
	);
}
