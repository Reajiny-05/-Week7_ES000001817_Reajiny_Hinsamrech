import { Link, useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";

import { Avatar } from "react-native-paper";

export default function home() {
    const { userName } = useLocalSearchParams<{ userName: string }>();
    const { uProfile } = useLocalSearchParams<{ uProfile: string }>();
    const { uEmail } = useLocalSearchParams<{ uEmail: string }>();
    return (
        <View style={{flex:1, alignItems:"center", justifyContent:"center"}}>
            <Avatar.Image size={44} source={{ uri: uProfile }} />
            <Text>{userName}&apos;s Profile</Text>
            <Text>{uEmail}</Text>
            <Link href="/home" push asChild>
                <Button title="Go to Home Screen"/>
            </Link>
        </View>
    );
}