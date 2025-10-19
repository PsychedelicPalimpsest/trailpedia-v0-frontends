import { Text, View } from "react-native";

import {add} from "@trailpedia/shared/utils/"


export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen. {add(1, 2)}</Text>
    </View>
  );
}
