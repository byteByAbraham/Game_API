import React from "react";
import {View, Text} from "react-native";
import {useRouter} from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View>
      <Text>Clash Royale</Text>
    </View>
  );

}