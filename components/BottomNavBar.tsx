import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { Home2, Wallet3, Setting2 } from 'iconsax-react-nativejs';

type NavItem = 'Home' | 'Wallet' | 'Settings';

interface BottomNavBarProps {
	activeTab?: NavItem;
	onTabChange?: (tab: NavItem) => void;
}

export const BottomNavBar = ({ activeTab = 'Home', onTabChange }: BottomNavBarProps) => {
	const handlePress = (tab: NavItem) => {
		onTabChange?.(tab);
	};

	return (
		<View className="absolute bottom-6 left-4 right-4">
			<View className="bg-gray-900 rounded-3xl shadow-lg flex-row justify-around items-center py-4 px-2">
				<TouchableOpacity 
					onPress={() => handlePress('Home')}
					className="flex-1 items-center"
				>
					<Home2 
						size={24} 
						color={activeTab === 'Home' ? '#ffffff' : '#6b7280'} 
						variant={activeTab === 'Home' ? 'Bold' : 'Outline'}
					/>
					<Text className={`text-xs mt-1 ${activeTab === 'Home' ? 'text-white' : 'text-gray-500'}`}>
						Home
					</Text>
				</TouchableOpacity>

				{/* <TouchableOpacity 
					onPress={() => handlePress('Wallet')}
					className="flex-1 items-center"
				>
					<Wallet3 
						size={24} 
						color={activeTab === 'Wallet' ? '#ffffff' : '#6b7280'} 
						variant={activeTab === 'Wallet' ? 'Bold' : 'Outline'}
					/>
					<Text className={`text-xs mt-1 ${activeTab === 'Wallet' ? 'text-white' : 'text-gray-500'}`}>
						Wallet
					</Text>
				</TouchableOpacity> */}

				<TouchableOpacity 
					onPress={() => handlePress('Settings')}
					className="flex-1 items-center"
				>
					<Setting2 
						size={24} 
						color={activeTab === 'Settings' ? '#ffffff' : '#6b7280'} 
						variant={activeTab === 'Settings' ? 'Bold' : 'Outline'}
					/>
					<Text className={`text-xs mt-1 ${activeTab === 'Settings' ? 'text-white' : 'text-gray-500'}`}>
						Settings
					</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
};
