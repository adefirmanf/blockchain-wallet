import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { Container } from './Container';
import { ArrowLeft } from 'iconsax-react-nativejs';
import { useState } from 'react';
import { ButtonGroupRow, BasicButton } from './ui/BasicButton';
import { Input } from './ui/Input';
import { SendSuccess } from './SendSuccess';
import { useAccountStore } from '../store/accountStore';
import { sendTransaction } from '../utils/send';
import { z } from 'zod';

// Zod schema for Ethereum address validation
const EthereumAddressSchema = z.string().regex(/^0x[a-fA-F0-9]{40}$/, {
  message: 'Invalid Ethereum address'
});

interface SendProps {
  onBack: () => void;
  onSuccess?: (amount: string, recipient: string, txHash: string) => void;
}

export function Send({ onBack, onSuccess }: SendProps) {
  const [recipient, setRecipient] = useState<string>('');
  const [recipientError, setRecipientError] = useState<string | null>(null);
  const [amount, setAmount] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const balance = useAccountStore((state) => state.balance);

  const validateRecipient = (address: string) => {
    try {
      EthereumAddressSchema.parse(address);
      setRecipientError(null);
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        setRecipientError('Invalid Ethereum address');
      }
      return false;
    }
  };

  const handleSend = async () => {
    // Validate recipient address
    if (!recipient) {
      Alert.alert('Error', 'Please enter recipient address');
      return;
    }

    const validAddress = validateRecipient(recipient);
    if (!validAddress) {
      return;
    }

    // Validate amount
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }
    if (parseFloat(amount) > (balance || 0)) {
      Alert.alert('Error', 'Insufficient balance');
      return;
    }

    try {
      const txHash = await sendTransaction(
        recipient as `0x${string}`,
        BigInt(Math.floor(parseFloat(amount) * 1e18)),
        useAccountStore.getState().account
      );
      onSuccess?.(amount, recipient, txHash);
    } catch (error) {
      Alert.alert('Error', 'Failed to send transaction');
      console.error('Transaction error:', error);
    }
  };

  const handleDone = () => {
    setRecipient('');
    setAmount('');
    onBack();
  };

  if (isSuccess) {
    return <SendSuccess amount={amount} recipient={recipient} onDone={handleDone} />;
  }

  return (
    <Container>
      <View className="flex-1 px-6 pt-12">
        {/* Header */}
        <View className="flex-row items-center mb-8">
          <Pressable onPress={onBack} className="mr-4">
            <ArrowLeft size={24} color="#163300" />
          </Pressable>
          <Text className="text-2xl font-bold text-wise-green-forest">Send</Text>
        </View>

        {/* Form */}
        <View className="gap-6">
          {/* Recipient */}
          <Input
            label="Recipient Address"
            value={recipient}
            onChangeText={(text) => {
              setRecipient(text);
              setRecipientError(null);
            }}
            placeholder="0x..."
            inputClassName="text-base text-wise-green-forest"
            error={recipientError}
          />

          {/* Amount */}
          <Input
            label="Amount"
            value={amount}
            onChangeText={setAmount}
            placeholder="0.00"
            keyboardType="decimal-pad"
            inputClassName="text-base text-wise-green-forest"
          />
          <Text className="text-xs text-wise-green-forest/60 -mt-2 mb-2">
            Available: {balance}
          </Text>
          <ButtonGroupRow>
            <BasicButton onPress={handleSend} text='Send' icon={ArrowLeft}></BasicButton>
          </ButtonGroupRow>
        </View>
      </View>
    </Container>
  );
}
