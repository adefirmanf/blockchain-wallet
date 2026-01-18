import 'react-native-get-random-values';

import { StatusBar } from 'expo-status-bar';
import { Home } from 'components/Home';
import { Settings } from 'components/Settings';
import { Send } from 'components/Send';
import { SendSuccess } from 'components/SendSuccess';
import { Receive } from 'components/Receive';
import { useState, useEffect } from 'react';
import { useAccountStore } from './store/accountStore';
import Animated, { FadeIn, FadeOut, SlideInRight, SlideOutLeft, SlideInLeft, SlideOutRight } from 'react-native-reanimated';

import './global.css';

type NavItem = 'Home' | 'Wallet' | 'Settings';
type Screen = NavItem | 'Send' | 'SendSuccess' | 'Receive';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavItem>('Home');
  const [activeScreen, setActiveScreen] = useState<Screen>('Home');
  const [previousScreen, setPreviousScreen] = useState<Screen>('Home');
  const [transactionData, setTransactionData] = useState<{ amount: string; recipient: string; txHash: string } | null>(null);
  const initializeAccount = useAccountStore((state) => state.initializeAccount);

  useEffect(() => {
    // Initialize account on app start
    initializeAccount();
  }, []);

  const navigateToScreen = (screen: Screen) => {
    setPreviousScreen(activeScreen);
    setActiveScreen(screen);
  };

  const isGoingBack = previousScreen === 'Send' && activeScreen === 'Home';

  const renderScreen = () => {
    switch (activeScreen) {
      case 'Home':
        return (
          <Animated.View
            key="home"
            entering={isGoingBack ? SlideInLeft : FadeIn}
            exiting={SlideOutLeft}
            style={{ flex: 1 }}
          >
            <Home onTabChange={setActiveTab} onNavigate={navigateToScreen} />
          </Animated.View>
        );
      case 'Send':
        return (
          <Animated.View
            key="send"
            entering={SlideInRight}
            exiting={SlideOutRight}
            style={{ flex: 1 }}
          >
            <Send
              onBack={() => navigateToScreen('Home')}
              onSuccess={(amount, recipient, txHash) => {
                setTransactionData({ amount, recipient, txHash });
                navigateToScreen('SendSuccess');
              }}
            />
          </Animated.View>
        );
      case 'SendSuccess':
        return (
          <Animated.View
            key="send-success"
            entering={SlideInRight}
            exiting={SlideOutRight}
            style={{ flex: 1 }}
          >
            <SendSuccess
              amount={transactionData?.amount || '0'}
              recipient={transactionData?.recipient || '0x'}
              txHash={transactionData?.txHash || '0x'}
              onDone={() => navigateToScreen('Home')}
            />
          </Animated.View>
        );
      case 'Receive':
        return (
          <Animated.View
            key="receive"
            entering={SlideInRight}
            exiting={SlideOutRight}
            style={{ flex: 1 }}
          >
            <Receive onBack={() => navigateToScreen('Home')} />
          </Animated.View>
        );
      case 'Settings':
        return (
          <Animated.View key="settings" entering={FadeIn} exiting={FadeOut} style={{ flex: 1 }}>
            <Settings onTabChange={setActiveTab} />
          </Animated.View>
        );
      default:
        return (
          <Animated.View key="home-default" entering={FadeIn} exiting={FadeOut} style={{ flex: 1 }}>
            <Home onTabChange={setActiveTab} onNavigate={navigateToScreen} />
          </Animated.View>
        );
    }
  };

  return (
    <>
      {renderScreen()}
      <StatusBar style="auto" />
    </>
  );
}
