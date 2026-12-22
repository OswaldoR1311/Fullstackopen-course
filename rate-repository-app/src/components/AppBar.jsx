import { View, StyleSheet } from "react-native";
import AppBarTab from "./AppBarTab";
import { ScrollView } from "react-native";
import Constants from 'expo-constants'
import theme from '../theme'
import { Link } from 'react-router-native'

const styles = StyleSheet.create({
  container: {
      // flex: 1,
      flexDirection: 'row',
      paddingTop: Constants.statusBarHeight,
      backgroundColor: theme.colors.appBar,
  },

})

const AppBar = () => {
  return (
     <View style={styles.container}>
        <ScrollView horizontal={true}>
            <Link to={'/'}>
                <AppBarTab title={'Repositories'}/>
            </Link>
            <Link to={'/signin'}>
                <AppBarTab title={'Sign in'}/>
            </Link>
        </ScrollView>
     </View>
  )
}

export default AppBar