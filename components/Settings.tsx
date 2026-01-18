import React from 'react';
import { View, Text } from 'react-native';
import { Container } from './Container';
import { BottomNavBar } from './BottomNavBar';

type NavItem = 'Home' | 'Wallet' | 'Settings';

interface SettingsProps {
	onTabChange?: (tab: NavItem) => void;
}

export const Settings = ({ onTabChange }: SettingsProps) => {
	return (
		<Container>
			<View className="flex-1 items-center justify-center">
				<Text className="text-2xl font-bold text-gray-800">Settings</Text>
			</View>
			<BottomNavBar activeTab="Settings" onTabChange={onTabChange} />
		</Container>
	);
};
