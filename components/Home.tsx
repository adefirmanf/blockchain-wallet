import React, { useEffect, } from 'react';
import { useState } from 'react';
import { View, Text, ScrollView, RefreshControl, ActivityIndicator, Pressable } from 'react-native';
import { ScreenContent } from './ScreenContent';
import { Container } from './Container';
import { ButtonGroupRow, BasicButton } from './ui/BasicButton';
import { ArrowCircleDown, ArrowCircleUp, ArrowSwapHorizontal } from 'iconsax-react-nativejs';
import { BottomNavBar } from './BottomNavBar';
import { useAccountStore } from '../store/accountStore';

type NavItem = 'Home' | 'Wallet' | 'Settings';
type Screen = NavItem | 'Send' | 'SendSuccess' | 'Receive';

interface HomeProps {
	onTabChange?: (tab: NavItem) => void;
	onNavigate?: (screen: Screen) => void;
}

export const Home = ({ onTabChange, onNavigate }: HomeProps) => {
	const { address, balance, isLoadingBalance, refreshAccount } = useAccountStore();
	const [refreshing, setRefreshing] = useState(false);

	const onRefresh = async () => {
		setRefreshing(true);
		await refreshAccount();
		setRefreshing(false);
	};

	const maskAddress = (addr: string) => {
		return addr.slice(0, 6) + '....' + addr.slice(-4);
	}

	return (
		<Container>
			<ScrollView
				refreshControl={
					<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
				}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ flexGrow: 1 }}
			>
				<View className={styles.header}>
					<Text className="text-sm text-gray-600">Balance</Text>
					{isLoadingBalance || balance === null ? (
						<ActivityIndicator size="large" color="#000" className="my-4" />
					) : (
						<Text className={styles.balance}>{balance.toFixed(6)}</Text>
					)}
					<Text className={styles.subBalance}>{maskAddress(address)}</Text>
				</View>

				<View className="px-4 gap-3">
					{/* Send and Receive Row */}
					<ButtonGroupRow>
						<BasicButton text='Send' icon={ArrowCircleUp} onPress={() => onNavigate?.('Send')}></BasicButton>
						<BasicButton text='Receive' icon={ArrowCircleDown} onPress={() => onNavigate?.('Receive')}></BasicButton>
					</ButtonGroupRow>
				</View>

			</ScrollView>
			<BottomNavBar activeTab="Home" onTabChange={onTabChange} />
		</Container>
	);
}

const styles = {
	header: 'flex flex-col mb-4 mt-10 p-4',
	balance: 'text-3xl font-bold',
	subBalance: 'text-sm text-gray-500',
}