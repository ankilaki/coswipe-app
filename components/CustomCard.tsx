import React, { PropsWithChildren, ReactNode, } from 'react'
import { Props } from 'react-loader-spinner'
import { View } from 'react-native'

type CustomCardProps = {
    borderless?: boolean
    shrink?: boolean
    grow?: number
    children: ReactNode | undefined
}
export default function CustomCard({borderless, children, shrink, grow }: CustomCardProps) {
    return (
        <View
            style={{
                shadowColor: 'darkgrey',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.8,
                shadowRadius: 1,
                backgroundColor: 'transparent',
                width: shrink ? null : '100%',
                marginVertical: 5,
                marginHorizontal: shrink ? 5 : 0,
                flexGrow: grow ? grow : undefined
            }}
        >
            <View
                style={{
                    backgroundColor: '#FFFFFF',
                    padding: borderless == true ? 0 : 15,
                    width: shrink ? null : '100%',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    borderRadius: 10,
                }}
            >
                {children}
            </View>
        </View>
    )
}