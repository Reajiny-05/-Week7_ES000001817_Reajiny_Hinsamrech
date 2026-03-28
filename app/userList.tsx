import { Link, Stack } from "expo-router";
import * as React from "react";
import { Animated, ScrollView, TouchableOpacity, View } from "react-native";
import { Appbar, Avatar, Card, Searchbar, Text } from "react-native-paper";

import userData from "./data.json";

type User = {
  name: string;
  email: string;
  photo_url?: string;
};


function AnimatedUserCard({
  user,
  index,
  onPress,
}: {
  user: User;
  index: number;
  onPress: () => void;
}) {
  const opacity = React.useRef(new Animated.Value(0)).current;
  const translateY = React.useRef(new Animated.Value(30)).current;

  React.useEffect(() => {
    const duration = 500 + index * 250;

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index]);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <Animated.View
        style={{
          opacity,
          transform: [{ translateY }],
          marginBottom: 12,
        }}
      >
        <Card mode="elevated">
          <Card.Title
            title={user.name}
            subtitle={user.email}
            left={() =>
              user.photo_url ? (
                <Avatar.Image size={44} source={{ uri: user.photo_url }} />
              ) : (
                <Avatar.Text
                  size={44}
                  label={(user.name?.[0] ?? "U").toUpperCase()}
                />
              )
            }
          />
          <Card.Content>
            <Text variant="bodySmall" style={{ opacity: 0.7 }}>
              Profile loaded from JSON
            </Text>
          </Card.Content>
        </Card>
      </Animated.View>
    </TouchableOpacity>
  );
}

export default function userList() {
  const [query, setQuery] = React.useState("");

  const filtered = (userData as User[]).filter((u) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  return (
    <>
      <Stack.Screen options={{ title: "User List" }} />

      {/* Paper Header */}
      <Appbar.Header>
        <Appbar.Content title="User List" subtitle={`${filtered.length} users`} />
      </Appbar.Header>

      {/* Search */}
      <View style={{ padding: 12 }}>
        <Searchbar
          placeholder="Search name or email"
          value={query}
          onChangeText={setQuery}
        />
      </View>

      {/* Paper Cards */}
      <ScrollView contentContainerStyle={{ padding: 12 }}>
        {filtered.map((u, index) => (
            <Link href={{
                pathname: "./profile",
                params: { userName: u.name, uProfile: u.photo_url, uEmail: u.email }

            }} push asChild>
            
          <Card key={index} mode="elevated" style={{ marginBottom: 12 }}>
            <Card.Title
              title={u.name}
              subtitle={u.email}
              left={() =>
                u.photo_url ? (
                  <Avatar.Image size={44} source={{ uri: u.photo_url }} />
                ) : (
                  <Avatar.Text size={44} label={(u.name?.[0] ?? "U").toUpperCase()} />
                  
                )
              }
            />
            <Card.Content>
              <Text variant="bodySmall" style={{ opacity: 0.7 }}>
                Profile loaded from JSON
              </Text>
            </Card.Content>
          </Card>
                
            </Link>
        ))}
      </ScrollView>
    </>
  );
};