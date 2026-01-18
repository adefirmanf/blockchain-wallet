import { Text, View, Pressable, ViewProps, Linking } from "react-native";

import React from 'react';
import { twMerge } from 'tailwind-merge';

interface ButtonGroupProps extends ViewProps {
	children: React.ReactNode;
	className?: string;
}

export const ButtonGroupColumn: React.FC<ButtonGroupProps> = ({
	children,
	className,
	...props
}) => {
	return (
		<View
			className={twMerge('flex flex-col space-y-4 w-full gap-3', className)}
			{...props}
		>
			{children}
		</View>
	);
}

export const ButtonGroupRow: React.FC<ButtonGroupProps> = ({
	children,
	className,
	...props
}) => {
	return (
		<View
			className={twMerge('flex flex-row space-x-4 w-full gap-3', className)}
			{...props}
		>
			{children}
		</View>
	);
}

interface BasicButtonProps {
	onPress: () => void;
	text: string;
	icon?: any;
	className?: string;
}

export const BasicButton = ({ onPress, text, icon: IconComponent, className }: BasicButtonProps) => {
	return (
		<Pressable
			className="flex-1"
			onPress={onPress}
		>
			{({ pressed }) => (
				<View className={twMerge(
					'bg-wise-primary py-4 rounded-2xl flex-row items-center justify-center gap-2',
					pressed ? 'border-2 border-wise-green-forest outline-offset-2' : 'border-2 border-transparent',
					className
				)}>
					{IconComponent && <IconComponent size={20} color="#163300" variant="Bold" />}
					<Text className="text-wise-green-forest font-semibold text-base">{text}</Text>
				</View>
			)}
		</Pressable>
	);
}