
import { Link } from "expo-router";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";


const screenWidth = Dimensions.get("window")

export default function index (){
  return(
    <SafeAreaProvider>
        <SafeAreaView>
          {/* header */}
          <View>
            <Text>Stitch flow</Text>
            <Text>your fashion partner</Text>
          </View>
            {/* body */}
            <View>
           <Image
           source={require("../assets/images/stitchlg.png")}
           style={myStyles.logo}
           />
             </View>
          <View>
            <Text>When you chose Stitch Flow Fashion, youre choosing ease,comfort and reliability</Text>
          </View>
          {/* bottom */}
          <View>
            <Link href="">
            <Text>GET STARTED</Text>
            </Link>
          </View>

        </SafeAreaView>
    </SafeAreaProvider>
  )
}

const myStyles = StyleSheet.create({
  logo:{
    width:screenWidth,
    height:420
  }
})



 
