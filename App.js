import { registerRootComponent } from 'expo';
import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';

const LOGO_URL = 'https://static.prod-images.emergentagent.com/jobs/b09505ba-190e-4ca7-9d47-23f73249f18b/images/ead6be8a705c5bff1249e23b0e7accce78ef17c453ae9a93a98fbca30f7ed3ae.png';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: LOGO_URL }} style={styles.logo} />
        <Text style={styles.title}>M106: ALIENÍGENAS</Text>
        <Text style={styles.subtitle}>Tus Vecinos Microscópicos</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Vida Cotidiana</Text>
          <Text style={styles.cardText}>Desde tu cama hasta tu cocina, compartes tu mundo con millones de "Alienígenas" invisibles. ¡No te asustes, la mayoría son inofensivos!</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.founderText}>"La vida está en todas partes."</Text>
        <Text style={styles.founderName}>- Nando, Fundador</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d1b2a' },
  header: { padding: 50, alignItems: 'center', backgroundColor: '#1b263b' },
  logo: { width: 100, height: 100, borderRadius: 50, marginBottom: 20 },
  title: { color: '#e0e1dd', fontSize: 28, fontWeight: 'bold' },
  subtitle: { color: '#778da9', fontSize: 16 },
  content: { padding: 30 },
  card: { backgroundColor: '#415a77', padding: 25, borderRadius: 15, borderLeftWidth: 5, borderLeftColor: '#e0e1dd' },
  cardTitle: { color: '#e0e1dd', fontWeight: 'bold', fontSize: 20, marginBottom: 10 },
  cardText: { color: '#fff', fontSize: 16, lineHeight: 24 },
  footer: { padding: 40, alignItems: 'center' },
  founderText: { color: '#778da9', fontSize: 14, fontStyle: 'italic' },
  founderName: { color: '#666', fontSize: 12 }
});

registerRootComponent(App);