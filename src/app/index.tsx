import React, { useEffect, useRef } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, Animated } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();
  const fondo = require("../../assets/fondo.png");
  const logo = require("../../assets/image/logo.png");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <Image 
        source={fondo} 
        style={[StyleSheet.absoluteFill, styles.imageBackground]} 
        resizeMode="cover"
      />

      <View style={styles.overlay} />

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        
        <View style={styles.headerContainer}>
          <Text style={styles.maintitle}>
            CLASH <Text style={styles.subheading}>ROYALE</Text>
          </Text>
          <Text style={styles.subtitle}>LISTA DE TARJETAS</Text>
        </View>


        <Animated.View style={[styles.badgeContainer, { transform: [{ translateY: floatAnim }] }]}>
          <Image source={logo} style={styles.badgeIcon} resizeMode="contain" />
        </Animated.View>

        <View style={styles.glassCard}>
          <Text style={styles.description}>
            Conoce el catálogo completo de tarejetas, consulta sus niveles, costo de elixir y estadística.
          </Text>

          <TouchableOpacity 
            style={styles.button} 
            activeOpacity={0.85}
            onPress={() => router.push("/home" as any)}
          >
            <Text style={styles.buttonText}>Entrar a la arena</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.teamContainer}>
          <Text style={styles.teamLabel}>CREADO POR</Text>
          <Text style={styles.teamMembers}>Abraham Garcia & Diana Gomez</Text>
        </View>

      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030712', 
  },
  imageBackground: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(3, 7, 18, 0.65)', 
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 90,
    paddingBottom: 50,
  },
  headerContainer: {
    alignItems: 'center',
  },
  maintitle: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 2,
    textAlign: 'center',
  },
  subheading: {
    color: '#FBBF24',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 3,
    marginTop: 4,
  },
  badgeContainer: {
    marginVertical: 10,
    shadowColor: '#FBBF24',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  badgeIcon: {
    width: 180,
    height: 180,
  },
  glassCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
  },
  description: {
    color: '#CBD5E1',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  button: {
    width: '100%',
    backgroundColor: '#F59E0B',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#F59E0B',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  teamContainer: {
    alignItems: 'center',
  },
  teamLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  teamMembers: {
    color: '#E2E8F0',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
});