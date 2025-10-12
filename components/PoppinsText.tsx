import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';

interface PoppinsTextProps extends RNTextProps {
  weight?: 'regular' | 'semiBold' | 'bold';
  children: React.ReactNode;
}

export default function PoppinsText({ 
  weight = 'regular', 
  style, 
  children, 
  ...props 
}: PoppinsTextProps) {
  const getFontFamily = () => {
    switch (weight) {
      case 'semiBold':
        return 'Poppins_600SemiBold';
      case 'bold':
        return 'Poppins_700Bold';
      default:
        return 'Poppins_400Regular';
    }
  };

  return (
    <RNText
      style={[
        {
          fontFamily: getFontFamily(),
        },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}
