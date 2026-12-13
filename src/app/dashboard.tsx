import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from '@/styles/dashboard.styles';

// Henüz geliştirilmemiş bölümler
const sections = [
  { label: 'Ajandam / Notlarım', short: 'Notlarım', icon: 'book-open-page-variant-outline', color: '#F0DDD8' },
  { label: 'Takvim', short: 'Takvim', icon: 'calendar-month-outline', color: '#E1E9DA' },
  { label: 'Yapılacaklar', short: 'Yapılacaklar', icon: 'check-circle-outline', color: '#F2E5D4' },
  { label: 'Stickerlar / Çıkartmalar', short: 'Çıkartmalar', icon: 'sticker-outline', color: '#E9DFEB' },
  { label: 'Namaz Takibi', short: 'Namaz', icon: 'mosque', color: '#E5EBDD' },
  { label: 'Kaza Namazı Takibi', short: 'Kaza namazı', icon: 'repeat', color: '#F0E1D8' },
  { label: 'Oruç ve Kaza Orucu Takibi', short: 'Oruç', icon: 'weather-night', color: '#E5E1EC' },
  { label: 'Kur’an-ı Kerim', short: 'Kur’an', icon: 'book-open-variant', color: '#E5EBDD' },
  { label: 'Mukabele / Okuma Takibi', short: 'Mukabele', icon: 'book-open-page-variant', color: '#F1E2D6' },
  { label: 'Zikirmatik', short: 'Zikirmatik', icon: 'counter', color: '#E9DFEB' },
  { label: 'Kitaplarım', short: 'Kitaplar', icon: 'book-outline', color: '#F0DDD8' },
  { label: 'Müzik Listem', short: 'Müzik', icon: 'music-note', color: '#E1E9DA' },
  { label: 'Film Listem', short: 'Filmler', icon: 'movie-open-outline', color: '#F2E5D4' },
  { label: 'Resmî ve Dinî Günler', short: 'Özel günler', icon: 'calendar-star', color: '#E9DFEB' },
  { label: 'Regl Takvimi, isteğe bağlı', short: 'Regl takvimi', icon: 'flower-outline', color: '#F0DDD8' },
] as const;

// Diyanet İstanbul takviminden alınan, belirtilen güne ait vakitler
const prayerTimes = [
  { name: 'İmsak', time: '06:41' },
  { name: 'Güneş', time: '08:13' },
  { name: 'Öğle', time: '13:03' },
  { name: 'İkindi', time: '15:22' },
  { name: 'Akşam', time: '17:43' },
  { name: 'Yatsı', time: '19:09' },
] as const;

export default function DashboardScreen() {
  // Sayaç yalnızca kayıttaki İstanbul günü için kullanılır
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dayStart = Date.parse('2026-12-13T00:00:00+03:00');
  const dayEnd = Date.parse('2026-12-14T00:00:00+03:00');
  const validDay = now !== null && now >= dayStart && now < dayEnd;
  const nextIndex = validDay && now !== null
    ? prayerTimes.findIndex((prayer) => Date.parse(`2026-12-13T${prayer.time}:00+03:00`) > now)
    : -1;
  const nextPrayer = nextIndex >= 0 ? prayerTimes[nextIndex] : null;
  const previousPrayer = nextIndex > 0 ? prayerTimes[nextIndex - 1] : null;
  const nextTime = nextPrayer ? Date.parse(`2026-12-13T${nextPrayer.time}:00+03:00`) : null;
  const previousTime = previousPrayer ? Date.parse(`2026-12-13T${previousPrayer.time}:00+03:00`) : null;
  const secondsLeft = now !== null && nextTime !== null ? Math.max(0, Math.ceil((nextTime - now) / 1000)) : null;
  const countdown = secondsLeft === null ? null : [
    Math.floor(secondsLeft / 3600),
    Math.floor((secondsLeft % 3600) / 60),
    secondsLeft % 60,
  ].map((value) => String(value).padStart(2, '0')).join(':');
  const progress = now !== null && previousTime !== null && nextTime !== null
    ? Math.max(0, Math.min(100, ((now - previousTime) / (nextTime - previousTime)) * 100))
    : null;
  const currentIndex = validDay ? (nextIndex === -1 ? prayerTimes.length - 1 : nextIndex - 1) : -1;

  // Ekran görünümü
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.notebook}>
        <View style={styles.rings} accessible={false}>
          {Array.from({ length: 8 }, (_, index) => <View key={index} style={styles.ring} />)}
        </View>

        <ScrollView style={styles.mainScroll} contentContainerStyle={styles.content}>
          <View style={styles.hero}>
            <View style={styles.heroText}>
              <Text style={styles.heroLabel}>Hoş geldin</Text>
              <Text style={styles.heroTitle}>Kendine küçük bir alan aç.</Text>
            </View>
            <View style={styles.heroActions}>
              <Pressable accessibilityRole="button" accessibilityLabel="Kapağa dön" onPress={() => router.back()} style={styles.backButton}>
                <MaterialDesignIcons name="arrow-left" size={22} color="#78635D" />
              </Pressable>
              <MaterialDesignIcons name="flower-tulip" size={40} color="#A7B69A" />
            </View>
          </View>

          <View style={[styles.card, styles.todayCard]}>
            <Text style={styles.cardTitle}>Bugün</Text>
            <View style={styles.cardItem}>
              <MaterialDesignIcons name="checkbox-blank-circle-outline" size={20} color="#9A8178" />
              <Text style={styles.cardDescription}>Kitap okumaya zaman ayır</Text>
            </View>
          </View>

          <View style={[styles.card, styles.reminderCard]}>
            <Text style={styles.cardTitle}>Hatırlatma</Text>
            <Text style={styles.exampleLabel}>Yaklaşan etkinlik</Text>
            <View style={styles.cardItem}>
              <MaterialDesignIcons name="calendar-star" size={20} color="#8C9C83" />
              <Text style={styles.cardDescription}>15 Aralık · Zehra’nın doğum günü</Text>
            </View>
          </View>

          <View style={[styles.card, styles.prayerCard]}>
            <Text style={styles.cardTitle}>Namaz vakitleri</Text>
            <Text style={styles.prayerDate}>İstanbul · 13 Aralık 2026</Text>
            {nextPrayer && (
              <View style={styles.nextPrayer}>
                <Text style={styles.nextLabel}>Sıradaki vakit</Text>
                <View style={styles.nextHeading}>
                  <Text style={styles.nextName}>{nextPrayer.name}</Text>
                  <Text style={styles.nextName}>{nextPrayer.time}</Text>
                </View>
                {progress !== null && <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${progress}%` }]} /></View>}
                <Text style={styles.nextLabel}>{previousPrayer ? `${previousPrayer.name} ${previousPrayer.time} · ` : ''}{countdown} kaldı</Text>
              </View>
            )}
            {validDay && !nextPrayer && <Text style={styles.prayerNote}>Bugünün son vakti girdi. Sonraki günün vakitleri henüz yok.</Text>}
            <View style={styles.prayerList}>
              {prayerTimes.map((prayer, index) => (
                <View key={prayer.name} style={[styles.prayerRow, index === currentIndex && styles.currentPrayer, index === nextIndex && styles.upcomingPrayer]}>
                  <View style={[styles.prayerDot, index === currentIndex && styles.currentDot, index === nextIndex && styles.upcomingDot]} />
                  <Text style={styles.prayerName}>{prayer.name}{index === currentIndex ? ' · Şimdi' : ''}</Text>
                  <Text style={styles.prayerTime}>{prayer.time}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.prayerNote}>Bu vakitler otomatik güncellenmez.</Text>
            <Text accessibilityRole="link" onPress={() => Linking.openURL('https://namazvakitleri.diyanet.gov.tr/tr-TR/9541/istanbul-icin-namaz-vakti')} style={styles.prayerLink}>
              Güncel vakitler için Diyanet
            </Text>
          </View>
        </ScrollView>

        <ScrollView style={styles.tabRail} contentContainerStyle={styles.tabList} showsVerticalScrollIndicator accessibilityLabel="Bölüm ayraçları">
          {sections.map((section) => (
            <Pressable key={section.label} disabled accessibilityRole="button" accessibilityLabel={`${section.label}, yakında`} accessibilityState={{ disabled: true }} style={[styles.tab, { backgroundColor: section.color }]}>
              <MaterialDesignIcons name={section.icon} size={23} color="#806D66" />
              <Text style={styles.tabLabel}>{section.short}</Text>
            </Pressable>
          ))}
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
