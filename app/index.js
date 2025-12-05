
import { Link } from "expo-router";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { appStyles } from "../utilities/mainstyles";


const screenWidth = Dimensions.get("window")

export default function index (){
  return(
    <SafeAreaProvider>
        <SafeAreaView style ={appStyles.areaView}>
          {/* header */}
          <View style={appStyles.HeaderView}>
            <Text style={appStyles.Appname}>Stitch flow</Text>
            <Text style={appStyles.introtext}>your fashion partner</Text>
          </View>
            {/* body */}
            <View style={appStyles.imgView}>
           <Image
           source={require("../assets/images/stitchlg.png")}
           style={myStyles.logo}
           /> game content cant operate with small server
             </View>
          <View style={myStyles.intro}>
            <Text style={appStyles.introText2}>When you chose Stitch Flow Fashion, youre choosing ease,comfort and reliability</Text>
          </View>
          {/* bottom */}
          <View style={{paddingHorizontal:30}} >
            <Link href="/(tabs)/homepage">
           <View style={appStyles.getstartedView}> <Text style={appStyles.linktext}>GET STARTED</Text></View>
            </Link>
          </View>

        </SafeAreaView>
    </SafeAreaProvider>
  )
}

const myStyles = StyleSheet.create({
  logo:{
    width:screenWidth,
    height:520
  },
  intro:{
    paddingBottom:30,
    paddingVertical:10
  }
})



 
