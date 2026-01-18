# My Expo App

A React Native mobile application built with Expo for sending and receiving Ethereum on the Sepolia testnet.

## Features

- 💰 **Send ETH** - Transfer Ethereum to other wallet addresses
- 📥 **Receive ETH** - Display wallet address and QR code for receiving funds
- 👁️ **View Balance** - Check your current account balance
- 📱 **Transaction History** - View transaction details on Etherscan
- 🔐 **Secure Wallet** - Integrated with Web3 via Viem and Thirdweb

## Tech Stack

- **Framework**: React Native with Expo
- **UI**: NativeWind (Tailwind CSS for React Native)
- **Web3**: Viem + Thirdweb
- **State Management**: Zustand
- **Animations**: React Native Reanimated
- **QR Code**: react-native-qrcode-svg
- **Icons**: Iconsax React Native

## Prerequisites

- Node.js 16+ and npm
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator (or Expo Go app on your phone)

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd my-expo-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables** (if needed)
```bash
cp .env.example .env
```

## Running the App

### Start the development server
```bash
npm start
```

### Run on specific platform
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

### Run with Expo Go
Scan the QR code with the Expo Go app on your mobile device.

## Project Structure

```
my-expo-app/
├── components/           # React components
│   ├── Home.tsx        # Home screen
│   ├── Send.tsx        # Send transaction screen
│   ├── SendSuccess.tsx # Transaction success screen
│   ├── Receive.tsx     # Receive/QR code screen
│   ├── Container.tsx   # Layout wrapper
│   └── ui/             # UI components (buttons, inputs)
├── store/              # Zustand state management
│   └── accountStore.ts # Account/wallet state
├── utils/              # Utility functions
│   ├── send.ts        # Send transaction logic
│   ├── account.ts     # Account utilities
│   └── generateMnemonic.ts
├── App.tsx            # Main app component
├── app.json           # Expo config
├── tailwind.config.js # Tailwind configuration
└── package.json       # Dependencies
```

## Available Scripts

```bash
# Format and lint code
npm run lint

# Format code automatically
npm run format

# Build for production
npm run prebuild

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web
```

## Key Features Explained

### Send ETH
- Enter recipient wallet address (0x format)
- Specify amount to send
- View transaction hash on Etherscan
- Receive success confirmation

### Receive ETH
- Display your wallet address
- Generate QR code for easy sharing
- Copy address to clipboard with one tap

### Account Management
- Check current ETH balance
- View masked wallet address
- Refresh account information

## Network

This application is configured to work with:
- **Network**: Sepolia Testnet
- **Explorer**: https://sepolia.etherscan.io

To use with a different network, update the chain configuration in:
- `utils/send.ts` - Change from `sepolia` to desired chain
- `utils/account.ts` - Update RPC endpoints if needed

## Development

### Adding New Features

1. Create new component in `components/`
2. Add navigation case in `App.tsx`
3. Update screen types if needed
4. Add any required state to `store/accountStore.ts`

### Styling

This project uses NativeWind (Tailwind CSS for React Native). Use utility classes directly in JSX:
```tsx
<View className="flex-1 bg-white px-4 py-2">
  <Text className="text-lg font-bold text-blue-600">Hello</Text>
</View>
```

## Troubleshooting

### Port already in use
```bash
# Kill the process on port 8081
lsof -ti :8081 | xargs kill -9
```

### Clear cache
```bash
npm start -- --clear
```

### Reinstall dependencies
```bash
rm -rf node_modules
npm install
```

## Building for Production

### For iOS
```bash
eas build --platform ios
```

### For Android
```bash
eas build --platform android
```

## Security Notes

- Never commit private keys or seed phrases
- Always use environment variables for sensitive data
- The app uses Sepolia testnet - not for production use with real funds
- Validate all user inputs before transactions

## Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit changes (`git commit -m 'Add AmazingFeature'`)
3. Push to branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions, please open an issue on the repository.

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Viem Documentation](https://viem.sh/)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
