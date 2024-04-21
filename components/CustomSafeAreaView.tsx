import React, { PropsWithChildren } from 'react'; 
import { StyleProp, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ViewProps = {
    children?: React.ReactNode
    style?: object
}

export default function CustomSafeAreaView(props: ViewProps) {
    const insets = useSafeAreaInsets()

    return (
        <View style={{...props.style, paddingTop: insets.top}}>
            {props.children}
        </View>
    )
}