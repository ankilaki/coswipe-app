import React from 'react';
import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { useUserStore } from '@/store/store';
import { router } from 'expo-router'
import UserIcon from '@/components/UserIcon';

// You can explore the built-in icon families and icons on the web at https://iconhomes.expo.fyi/
function TabBarIcon(props: {
  name: React.ComponentProps<typeof Feather>['name'];
  color: string;
}) {
  return <Feather size={25} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {

  const userData = useUserStore((state: any) => state.userData)
  const userId = useUserStore((state: any) => state.userId)

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#7045F8',
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        tabBarShowLabel: false
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
          headerTitle: () => (<></>),
          headerLeft: () => (
            <Text style={{ fontSize: 16, fontFamily: "Montserrat_400Regular", marginLeft: 15 }}>{`Welcome, ${userData.firstName}`}</Text>
          ),
          headerRight: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                style={{ justifyContent: 'center', alignItems: 'center', padding: 5, marginHorizontal: 10, height: 30, width: 30, borderRadius: 20, backgroundColor: '#E0D7FD' }}
                onPress={() => router.push('/account/')}
              >
                <UserIcon
                size={30}
                firstName={userData.firstName}
                lastName={userData.lastName}
                userId={userId}
              />
              </TouchableOpacity>

            </View>
          ),
          headerStyle: {
            backgroundColor: '#FFFFFF',
          }
        }}
      />
      <Tabs.Screen
        name="groups"
        options={{
          title: 'Groups',
          tabBarIcon: ({ color }) => <TabBarIcon name="users" color={color} />,
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="cards"
        options={{
          title: 'Cards',
          tabBarIcon: ({ color }) => <TabBarIcon name="credit-card" color={color} />,
          headerShown: false,
        }}
      />
    </Tabs>
  );
}
