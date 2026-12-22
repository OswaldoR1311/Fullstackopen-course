import { View, StyleSheet } from "react-native"
import Text from './Text'

const styles = StyleSheet.create({
  pressableStyle: {
    padding: 16
  }
})

const AppBarTab = ({title}) => {
  return (
     <View style={styles.pressableStyle}>
        <Text fontSize={'subheading'} color={'textSecondary'} fontWeight={'bold'}>
           {title}
        </Text>
    </View>
  )
}

export default AppBarTab