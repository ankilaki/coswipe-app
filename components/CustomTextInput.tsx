import React from 'react';
import { TextInput, StyleSheet, View } from 'react-native';

type customProps = {
    onChangeText?: any
    placeholder: string
    textContentType: any
    secureTextEntry?: boolean
    keyboardType?: any
    onEndEditing?: any
    value?: string | undefined
    autoCapitalize?:  "none" | "sentences" | "words" | "characters" | undefined
    maxLength?: number
}

export default function CustomTextInput(props: customProps) {
    // const [color, setColor] = React.useState('black')
    return (
        <View style={{borderWidth: 1, borderColor: '#F4F4F4', borderRadius: 10, margin: 10, backgroundColor: '#F4F4F4'}}>
            <TextInput
                style={{ ...styles.input}}
                onChangeText={props.onChangeText}
                placeholder={props.placeholder}
                // onFocus={() => setColor('#7045F8')}
                // onBlur={() => setColor('black')}
                multiline={false}
                textContentType={props.textContentType}
                secureTextEntry={props.secureTextEntry}
                keyboardType={props.keyboardType ? props.keyboardType : 'default'}
                onEndEditing={props.onEndEditing}
                value={props.value}
                autoCapitalize={props.autoCapitalize}
                maxLength={props.maxLength ?? undefined}
            />
        </View>
            
            
    )

}

const styles = StyleSheet.create({

    input: {
        padding: 10,
        margin: 0,
        width: 300, 
        fontSize: 16, 
        height: 50, 
        fontFamily: 'Montserrat_400Regular'
    }
})