import React, { useState } from 'react';
import { TextInput, TextInputProps, View, Text } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface InputProps extends TextInputProps {
	label?: string;
	className?: string;
	inputClassName?: string;
	error?: string | null;
}

export const Input: React.FC<InputProps> = ({
	label,
	className,
	inputClassName,
	error,
	onFocus,
	onBlur,
	...props
}) => {
	const [isFocused, setIsFocused] = useState(false);

	const handleFocus = (e: any) => {
		setIsFocused(true);
		onFocus?.(e);
	};

	const handleBlur = (e: any) => {
		setIsFocused(false);
		onBlur?.(e);
	};

	return (
		<View className={twMerge('w-full', className)}>
			{label && (
				<Text className={twMerge('mb-2 text-sm', error ? 'text-red-600' : 'text-gray-700')}>
					{label}
				</Text>
			)}
			<TextInput
				className={twMerge(
					'w-full px-3 py-2 text-gray-900 bg-white rounded-lg',
					'border border-gray-300',
					error
						? 'border-red-500 border-[2px]'
						: isFocused
							? 'border-wise-green-forest border-[2px] outline-none'
							: 'border-[2px]',
					inputClassName
				)}
				onFocus={handleFocus}
				onBlur={handleBlur}
				{...props}
			/>
			{error && (
				<Text className="text-red-500 text-xs mt-1">
					{error}
				</Text>
			)}
		</View>
	);
};
