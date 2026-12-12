import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from '@/styles/dashboard.styles';

export default function DashboardScreen() {
  // Ekran görünümü
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.notebook}>
        <View style={styles.rings} accessible={false}>
          {Array.from({ length: 8 }, (_, index) => <View key={index} style={styles.ring} />)}
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.eyebrow}>KİŞİSEL ALANIN</Text>
              <Text style={styles.heading}>Ajandam</Text>
              <Text style={styles.muted}>Günün güzel geçsin.</Text>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel="Kapağa dön" onPress={() => router.back()} style={styles.backButton}>
              <MaterialDesignIcons name="arrow-left" size={22} color="#78635D" />
            </Pressable>
          </View>

          <View style={styles.hero}>
            <View style={styles.heroText}>
              <Text style={styles.heroLabel}>HOŞ GELDİN</Text>
              <Text style={styles.heroTitle}>Kendine küçük bir alan aç.</Text>
              <Text style={styles.heroDescription}>Her şey kendi hızında, kendi düzeninde.</Text>
            </View>
            <MaterialDesignIcons name="flower-tulip" size={48} color="#A7B69A" />
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>İçindekiler</Text>
            <MaterialDesignIcons name="flower-outline" size={22} color="#C897A5" />
          </View>

          <Pressable disabled accessibilityRole="button" accessibilityState={{ disabled: true }} style={[styles.card, styles.notesCard]}>
            <View style={[styles.iconCircle, styles.notesIcon]}><MaterialDesignIcons name="book-open-page-variant-outline" size={25} color="#956F71" /></View>
            <Text style={styles.cardTitle}>Ajandam</Text>
            <Text style={styles.cardDescription}>Düşüncelerine ve notlarına yer aç.</Text>
            <Text style={styles.comingSoon}>Yakında</Text>
          </Pressable>

          <View style={styles.cardRow}>
            <Pressable disabled accessibilityRole="button" accessibilityState={{ disabled: true }} style={[styles.card, styles.smallCard, styles.calendarCard]}>
              <View style={[styles.iconCircle, styles.calendarIcon]}><MaterialDesignIcons name="calendar-month-outline" size={24} color="#7A9076" /></View>
              <Text style={styles.cardTitle}>Takvim</Text>
              <Text style={styles.cardDescription}>Planların bir arada.</Text>
              <Text style={styles.comingSoon}>Yakında</Text>
            </Pressable>
            <Pressable disabled accessibilityRole="button" accessibilityState={{ disabled: true }} style={[styles.card, styles.smallCard, styles.tasksCard]}>
              <View style={[styles.iconCircle, styles.tasksIcon]}><MaterialDesignIcons name="check-circle-outline" size={24} color="#A17D65" /></View>
              <Text style={styles.cardTitle}>Yapılacaklar</Text>
              <Text style={styles.cardDescription}>Küçük adımların burada.</Text>
              <Text style={styles.comingSoon}>Yakında</Text>
            </Pressable>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Pressable disabled accessibilityRole="button" accessibilityState={{ disabled: true }} style={styles.quickNote}>
            <MaterialDesignIcons name="pencil-outline" size={20} color="#7E6D67" />
            <Text style={styles.quickNoteText}>Hızlı not al · Yakında</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
