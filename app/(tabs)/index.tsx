import { StyleSheet, Touchable, TouchableHighlight } from 'react-native';
import { signOut } from 'firebase/auth';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
import { router } from 'expo-router';
const {auth} = require('@/firebaseConfig.native');

export default function TabOneScreen() {

  function handlePress() { 
    signOut(auth).then(() => {
      router.replace('/(auth)')
    }).catch((error) => {
      console.error(error)
    })

  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab One</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <EditScreenInfo path="app/(tabs)/index.tsx" />
      <TouchableHighlight onPress={() => handlePress()}><Text>Sign Out</Text></TouchableHighlight>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
