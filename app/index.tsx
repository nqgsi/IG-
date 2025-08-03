import AntDesign from "@expo/vector-icons/AntDesign";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
export default function Index() {
  return (
    <ScrollView>
      <View>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Image
            source={{
              uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Instagram_logo.svg/1280px-Instagram_logo.svg.png",
            }}
            style={styles.Igrow}
          />
          <View style={styles.buttons}>
            <AntDesign name="hearto" size={50} color="black" />
            <AntDesign name="message1" size={50} color="black" />
          </View>
        </View>
        <ScrollView horizontal>
          <View style={styles.buttons}>
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
            <FontAwesome name="user-circle-o" size={50} color="black" />
          </View>
        </ScrollView>
        <View style={{ flexDirection: "row", marginTop: 20, gap: 5 }}>
          <FontAwesome name="user-circle-o" size={24} color="black" />
          <View style={styles.column}>
            <Text>User</Text>
            <Text>kuwait city</Text>
          </View>
          <View style={{ marginLeft: 300 }}>
            <MaterialCommunityIcons
              name="dots-vertical"
              size={24}
              color="black"
            />
          </View>
        </View>
        <View>
          <Image
            source={{
              uri: "data:image/jpeg;base64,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",
            }}
            style={{ width: "100%", height: 500 }}
          />
        </View>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <View style={{ flexDirection: "row" }}>
            <AntDesign name="hearto" size={24} color="black" />
            <Text>200</Text>
          </View>
          <View style={{ flexDirection: "row" }}>
            {" "}
            <EvilIcons name="comment" size={30} color="black" />
            <Text>120</Text>
          </View>
          <Feather name="send" size={24} color="black" />
          <View style={{ marginLeft: "auto" }}>
            <FontAwesome name="bookmark-o" size={24} color="black" />
          </View>
        </View>
        <View style={{ flexDirection: "column" }}>
          <Text>User: just chillin </Text>
          <Text style={{ opacity: 0.5 }}>View all the comments </Text>
          <Text>User2: U look good </Text>
          <Text>User45: Keep going king </Text>
        </View>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  Igrow: {
    width: 100,
    height: 100,
    flexDirection: "row",
  },
  buttons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  column: {
    flexDirection: "column",
  },
});
