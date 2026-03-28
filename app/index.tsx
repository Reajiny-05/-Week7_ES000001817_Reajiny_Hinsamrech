import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Animated, {
  SlideInDown,
  SlideInLeft,
  SlideInRight,
} from "react-native-reanimated";

export default function App() {
  const [screenSize, setScreenSize] = useState(Dimensions.get("window"));
  const [orientation, setOrientation] = useState("portrait");

  useEffect(() => {
    const updateOrientation = ({ window }: { window: any }) => {
      setScreenSize(window);
      setOrientation(window.width < window.height ? "portrait" : "landscape");
    };

    const subscription = Dimensions.addEventListener("change", updateOrientation);

    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View entering={SlideInLeft}>
        <Text>Screen width: {screenSize.width}</Text>
      </Animated.View>

      <Animated.View entering={SlideInRight}>
        <Text>Screen height: {screenSize.height}</Text>
      </Animated.View>

      <Animated.View entering={SlideInDown}>
        <Text>Orientation: {orientation}</Text>
      </Animated.View>

      <View style={{ marginTop: 20 }}>
        <Link href="/userList">Go to User List</Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});