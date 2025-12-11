import React, { useState } from "react";
import { View, Text, Image, StyleSheet, useWindowDimensions, ScrollView, Modal, TouchableOpacity, Pressable } from "react-native";

const BREAKPOINTS = {
  phone: 0,
  tablet: 600,
  largeTablet: 900,
  desktop: 1200,
};

const CARDS = [
  { id: "1", title: "Banda Neira", icon: require("./assets/images/banda-neira.jpg") },
  { id: "2", title: "Belitung", icon: require("./assets/images/belitung.jpg") },
  { id: "3", title: "Borobudur", icon: require("./assets/images/candi-borobudur.jpg") },
  { id: "4", title: "Danau Toba", icon: require("./assets/images/danau-toba.jpg") },
  { id: "5", title: "Gondola", icon: require("./assets/images/gondola.jpg") },
  { id: "6", title: "Bromo", icon: require("./assets/images/gunung-bromo.jpg") },
];

export default function Index() {
  const [selectedImage, setSelectedImage] = useState<any | null>(null);
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  let columns = 1;
  let breakpointName = "phone";
  if (width >= BREAKPOINTS.desktop) {
    columns = 4;
    breakpointName = "desktop";
  } else if (width >= BREAKPOINTS.largeTablet) {
    columns = 3;
    breakpointName = "large-tablet";
  } else if (width >= BREAKPOINTS.tablet) {
    columns = 2;
    breakpointName = "tablet";
  } else {
    columns = 1;
    breakpointName = "phone";
  }

  if (isLandscape) columns = Math.min(columns + 1, 4);

  const GAP = 12;
  const PADDING = 16;
  const cardWidth = Math.floor((width - PADDING * 2 - GAP * (columns - 1)) / columns);
  const innerImageSize = Math.max(56, cardWidth - 24);

  return (
    <ScrollView contentContainerStyle={styles.root}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Responsive Card Grid</Text>
        <Text style={styles.subText}>
          {breakpointName} • {isLandscape ? "Landscape" : "Portrait"} • {columns} column{columns > 1 ? "s" : ""}
        </Text>
      </View>

      <View style={[styles.grid, { paddingHorizontal: PADDING }]}>
        {CARDS.map((c) => (
          <View key={c.id} style={[styles.card, { width: cardWidth, marginRight: GAP }]}>
            <TouchableOpacity onPress={() => setSelectedImage(c.icon)} activeOpacity={0.9}>
              <Image source={c.icon} style={{ width: innerImageSize, height: innerImageSize, resizeMode: "cover", marginBottom: 10, borderRadius: 6 }} />
            </TouchableOpacity>
            <Text style={styles.cardTitle}>{c.title}</Text>
            <Text style={styles.cardSubtitle}>Width {cardWidth}px</Text>
          </View>
        ))}
      </View>

      {selectedImage && (
        <Modal visible={true} transparent={false} onRequestClose={() => setSelectedImage(null)}>
          <View style={styles.modalContainer}>
            <Pressable style={styles.modalClose} onPress={() => setSelectedImage(null)}>
              <Text style={styles.modalCloseText}>Tutup</Text>
            </Pressable>
            <Image source={selectedImage} style={styles.modalImage} resizeMode="contain" />
          </View>
        </Modal>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    paddingVertical: 24,
    backgroundColor: "#fff",
  },
  header: {
    alignItems: "center",
    marginBottom: 12,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "600",
  },
  subText: {
    marginTop: 6,
    color: "#666",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  card: {
    backgroundColor: "#f7f7fb",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  cardSubtitle: {
    marginTop: 6,
    color: "#666",
    fontSize: 12,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalImage: {
    width: "100%",
    height: "100%",
  },
  modalClose: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 6,
  },
  modalCloseText: {
    color: "#fff",
    fontSize: 14,
  },
});
