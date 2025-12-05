import { Dimensions, StyleSheet } from "react-native";
const screenWidth = Dimensions.get("window")
import { appColors } from "../utilities/apptheme";
export const appStyles = StyleSheet.create({
bgstyle:{
    flex:1
},
HeaderView:{
    backgroundColor:"white"
},
Appname:{
    fontSize:30,
    textAlign:"center",
    color:appColors.navy,
    fontweight:"800",
},
introtext:{
    fontSize:13,
    textAlign:"center",
    color:appColors.darkblue,
},
areaView:{
    display:"flex",
    gap:10,
    backgroundColor:"white"
},
getstartedView:{
    display:"flex",
    width:"100%",
    height:50,
    backgroundColor:appColors.navy,
    alignItems:"center",
    justifyContent:"center",
    borderRadius:100

},
linktext:{
    color:"white",
    fontSize:20
},
flating:{
    width:screenWidth,
    
},

HeaderView:{
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
},
headerText:{
    fontSize:30,
    color:appColors.navy,
    letterSpacing:4.9,
    textAlign:"center",
    fontWeight:"900",
    fontFamily:"ReilycElegantDemo-Regular"

},
designerName:{
    fontSize:16,
    fontWeight:"bold",
    color:appColors.darkblue
},
IconDisplay:{
    display:"flex",
    flexDirection:"row",
    gap:10
},

iconView:{
    display:"flex",
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center"


},

imgView:{
    paddingVertical:2,
    height:500,
    width:screenWidth
},
introText2:{
    fontSize:25,
    textAlign:"center",
    color:appColors.darkblue,
    paddingBottom:10
}
})