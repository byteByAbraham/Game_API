
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
    const router = useRouter();
    return (
        <View>
            <Text>Bienvenido a Clash Royale</Text>
        </View>
    );
}