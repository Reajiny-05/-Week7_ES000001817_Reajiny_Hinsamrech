import { Link } from "expo-router";
import { Button, Text, View } from "react-native";
import styles from "./AppStyles";

export default function email() {
    return (
        <View style={styles.container}>
            <Text>Email List Page</Text>
            <Link href={"/home" as unknown as any} push asChild>
                <Button 
                    title="Go to Home Screen"
                />
            </Link>

        </View>
    );
}