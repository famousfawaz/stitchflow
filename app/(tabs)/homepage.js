import { SafeAreaView,SafeAreaProvider } from "react-native-safe-area-context";
import { View,Text,Image,Dimensions ,StyleSheet,FlatList, TouchableOpacity} from "react-native";
import { Link } from "expo-router";
import { eventData } from "../../assets/images/localdata/fashionstyle";
import { appStyles } from "../../utilities/mainstyles";
import AntDesign from '@expo/vector-icons/AntDesign';

function ImageSeperator(){
    return(
        <View style={{width:"100%",height:50}}>

        </View>
    )}


export default function Homepage(){
    return(
        <SafeAreaProvider>
            <SafeAreaView>
                <View>
                    <View style={appStyles.HeaderView}><Text style={appStyles.headerText}>DESIGN GALALARY</Text></View>
                    <View>
                    <FlatList
                    data={eventData}
                    ItemSeparatorComponent={ImageSeperator}

                    renderItem={({item}) => {
                        return(
                            <View style={{paddingHorizontal:4}}>
                                <Image
                                     source={item.imgurl}
                                     style = {appStyles.flating}
                                    />
                                    <View>
                                        <TouchableOpacity>
                                        <AntDesign name="heart" size={24} color="black" />
                                        </TouchableOpacity>
                                        <TouchableOpacity>
                                            <AntDesign name="comment" size={24} color="black" />
                                        </TouchableOpacity>
                                    </View>
                                     
                                 <Text style={appStyles.designerName}> Designer: {item.designer}</Text>
                            </View>
                        )
                    }}
                    />
                    </View>
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
        
        
    )
}