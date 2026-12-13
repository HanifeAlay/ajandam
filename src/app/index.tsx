import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {useFonts} from 'expo-font';

export default function HomeScreen() {
  // Yerel durum
  const movement = useRef(new Animated.Value(0)).current;
  const [reduceMotion, setReduceMotion] = useState(true);
  const [fontsLoaded] = useFonts ({
    OoohBaby: require('../../assets/fonts/OoohBaby-Regular.ttf'),
  });

  // Hareketi azalt tercihini izle
  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (active) setReduceMotion(enabled);
    }).catch(() => {});
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    movement.setValue(0);
    if (reduceMotion) return;
    const animation = Animated.loop(Animated.sequence([
      Animated.timing(movement, { toValue: 1, duration: 2800, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(movement, { toValue: 0, duration: 2800, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]));
    animation.start();
    return () => animation.stop();
  }, [movement, reduceMotion]);

  const rise = movement.interpolate({ inputRange: [0, 1], outputRange: [0, -9] });
  const fall = movement.interpolate({ inputRange: [0, 1], outputRange: [0, 7] });

  // Ekran görünümü
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.cover}>
        <View style={styles.frame}>
          <View style={styles.decorations} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <Animated.View style={[styles.flowerTopLeft, { transform: [{ translateY: rise }] }]}>
              <MaterialDesignIcons name="flower" size={38} color="#DDA6B5" />
            </Animated.View>
            <Animated.View style={[styles.flowerTopRight, { transform: [{ translateY: fall }] }]}>
              <MaterialDesignIcons name="flower-tulip" size={34} color="#A7B69A" />
            </Animated.View>
            <Animated.View style={[styles.flowerBottomLeft, { transform: [{ translateY: fall }] }]}>
              <MaterialDesignIcons name="flower-poppy" size={32} color="#D8B188" />
            </Animated.View>
            <Animated.View style={[styles.flowerBottomRight, { transform: [{ translateY: rise }] }]}>
              <MaterialDesignIcons name="flower-outline" size={38} color="#B5A4BD" />
            </Animated.View>
          </View>

          <View style={styles.center}>
            <Text style={styles.welcome}>Benim</Text>
            <Text style={[ styles.title, fontsLoaded && { fontFamily: 'OoohBaby' } ]}>Dijital Planlama{ '\n' }Ajandam</Text>
            <View style={styles.divider} />
            <Text style={styles.subtitle}>Küçük hedefler büyük sonuçlar.</Text>
          </View>

          <View style={styles.footer}>
            <Pressable accessibilityRole="button" onPress={() => router.push('/dashboard')} style={styles.button}>
              <Text style={styles.buttonText}>Ajandamı aç</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

// Stiller
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F3EAE6', padding: 20 },
  cover: {
    flex: 1,
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    backgroundColor: '#F9F1EB',
    backgroundImage: 'linear-gradient(180deg, #FBE6E9, #FAF3E9, #E8EDE0)',
    borderRadius: 10,
    padding: 12,
    shadowColor: '#604D3F',
    shadowOpacity: 0.16,
    shadowRadius: 14,
    shadowOffset: { width: 3, height: 7 },
    elevation: 5,
  },
  frame: { flex: 1, borderWidth: 1, borderColor: '#D8C8BA', alignItems: 'center', paddingHorizontal: 22, paddingVertical: 28 },
  decorations: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  flowerTopLeft: { position: 'absolute', top: '13%', left: '14%' },
  flowerTopRight: { position: 'absolute', top: '22%', right: '15%' },
  flowerBottomLeft: { position: 'absolute', bottom: '24%', left: '13%' },
  flowerBottomRight: { position: 'absolute', bottom: '20%', right: '13%' },
  center: { flex: 1, width: '100%', justifyContent: 'center', alignItems: 'center' },
  welcome: { color: '#806A61', fontSize: 15, letterSpacing: 3, textAlign: 'center', fontFamily: 'IndieFlower' },
  title: { color: '#59463D', fontSize: 36, lineHeight: 47, fontFamily: 'system-ui', textAlign: 'center', marginTop: 16 },
  divider: { width: 42, height: 1, backgroundColor: '#BDA89B', marginVertical: 22 },
  subtitle: { color: '#806A61', fontSize: 15, textAlign: 'center', lineHeight: 24, fontFamily: 'IndieFlower', paddingHorizontal: 20 },
  footer: { width: '100%', alignItems: 'center' },
  button: { width: '100%', maxWidth: 250, minHeight: 54, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16, borderRadius: 27, borderWidth: 1, borderColor: '#BFAAA0', backgroundColor: '#F9F1EB' },
  buttonText: { color: '#67524A', fontSize: 16, fontFamily: 'IndieFlower', textAlign: 'center' },
});
