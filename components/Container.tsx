import { SafeAreaView } from 'react-native-safe-area-context';
import { twMerge } from 'tailwind-merge';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const Container = ({ children, className }: ContainerProps) => {
  return (
    <SafeAreaView className={twMerge('flex flex-1 m-6', className)}>
      {children}
    </SafeAreaView>
  );
};
