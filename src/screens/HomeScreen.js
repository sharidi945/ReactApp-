import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
  StatusBar,
  TextInput,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

const HomeScreen = () => {
  const nav = useNavigation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const slideAnim = useRef(new Animated.Value(-width * 0.7)).current;
  const scrollY = useRef(new Animated.Value(0)).current;

  const toggleSidebar = (open) => {
    setSidebarOpen(open);
    Animated.timing(slideAnim, {
      toValue: open ? 0 : -width * 0.7,
      duration: 250,
      useNativeDriver: false,
    }).start(() => !open && setSidebarOpen(false));
  };

  const techBanner =
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=600&fit=crop";
  const topics = ["AI", "Cloud", "Cyber", "Web Dev", "Data", "Mobile"];
  const featureCards = [
    { t: "AI Revolution", d: "Explore how AI is changing the world." },
    { t: "Cloud Security", d: "Protect your data with best practices." },
    { t: "Web 3.0", d: "Learn about decentralized web." },
  ];
  const trending = [
    {
      title: "AI & ML",
      text: "Smart systems & automation",
      uri: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop",
    },
    {
      title: "Cloud",
      text: "Scalable infrastructure",
      uri: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=400&fit=crop",
    },
    {
      title: "Cybersecurity",
      text: "Protect systems & data",
      uri: "https://images.unsplash.com/photo-1581090700227-1b3b8b9c1b44?w=800&h=400&fit=crop",
    },
    {
      title: "Web Dev",
      text: "Build modern websites",
      uri: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop",
    },
  ];
  const courses = [
    { t: "🚀 React Native Complete Course", d: "Build real apps using React Native & navigation.", p: "60%" },
    { t: "🧠 AI & Machine Learning", d: "Learn AI models & practical projects.", p: "40%" },
    { t: "🔐 Cyber Security Masterclass", d: "Learn hacking & protection techniques.", p: "20%" },
  ];

  // ------------- SEARCH FILTER -------------
  const filteredTopics = topics.filter((t) =>
    t.toLowerCase().includes(search.toLowerCase())
  );

  const filteredTrending = trending.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCourses = courses.filter((c) =>
    c.t.toLowerCase().includes(search.toLowerCase())
  );

  // ------------- HEADER ANIMATION -------------
  const headerHeight = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [70, 55],
    extrapolate: "clamp",
  });

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#120A2A" />

      {sidebarOpen && (
        <View style={styles.sidebarOverlay}>
          <TouchableOpacity style={styles.overlay} onPress={() => toggleSidebar(false)} />
          <Animated.View style={[styles.sidebar, { left: slideAnim }]}>
            <Text style={styles.sidebarTitle}>Menu</Text>

            {[
              { label: "🏠 Home", action: () => toggleSidebar(false) },
              { label: "📊 Dashboard", action: () => (toggleSidebar(false), nav.navigate("Next")) },
              { label: "⚙ Settings", action: () => nav.navigate("Settings") },
              { label: "🚪 Logout", action: () => nav.navigate("Login") },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={styles.sideItem} onPress={item.action}>
                <Text style={styles.sideItemText}>{item.label}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity style={styles.closeBtn} onPress={() => toggleSidebar(false)}>
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      )}

      {/* ===================== HEADER ===================== */}
      <Animated.View style={[styles.header, { height: headerHeight }]}>
        <TouchableOpacity onPress={() => toggleSidebar(true)}>
          <Text style={styles.menu}>☰</Text>
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1557683316-973673baf926?w=100&h=100&fit=crop" }}
            style={styles.logo}
          />
          <Text style={styles.headerTitle}>TechHub</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Learning</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => nav.navigate("Notifications")}>
            <Text style={styles.notification}>🔔</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => nav.navigate("Profile")}>
            <Text style={styles.profile}>👤</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      <View style={styles.searchBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search tech, courses, topics..."
          placeholderTextColor="#BDB7D8"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <Animated.ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      >
        <Image source={{ uri: techBanner }} style={styles.banner} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Topics</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filteredTopics.map((t, i) => (
              <TouchableOpacity key={i} style={styles.topicChip}>
                <Text style={styles.topicText}>{t}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featureCards.map((c, i) => (
              <View key={i} style={styles.featureCard}>
                <Text style={styles.featureCardTitle}>{c.t}</Text>
                <Text style={styles.featureCardText}>{c.d}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending Tech</Text>
          {[0, 2].map((row) => (
            <View key={row} style={styles.cardRow}>
              {filteredTrending.slice(row, row + 2).map((t, i) => (
                <View key={i} style={styles.card}>
                  <Image source={{ uri: t.uri }} style={styles.cardImage} />
                  <Text style={styles.cardTitle}>{t.title}</Text>
                  <Text style={styles.cardText}>{t.text}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Courses</Text>
          {filteredCourses.map((c, i) => (
            <View key={i} style={styles.courseCard}>
              <Text style={styles.courseTitle}>{c.t}</Text>
              <Text style={styles.courseText}>{c.d}</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: c.p }]} />
              </View>
              <Text style={styles.courseStatus}>Progress: {c.p}</Text>
              <TouchableOpacity style={styles.courseBtn} onPress={() => nav.navigate("CourseDetails")}>
                <Text style={styles.courseBtnText}>View Details</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.ctaBox}>
          <Text style={styles.ctaTitle}>Ready to start?</Text>
          <Text style={styles.ctaText}>Explore the dashboard and learn more.</Text>
          <TouchableOpacity style={styles.ctaBtn} onPress={() => nav.navigate("Next")}>
            <Text style={styles.ctaBtnText}>Open Dashboard</Text>
          </TouchableOpacity>
        </View>
      </Animated.ScrollView>

      <View style={styles.footer}>
        {[
          { label: "🏠 Home", action: () => null },
          { label: "📊 Dashboard", action: () => nav.navigate("Next") },
          { label: "👤 Profile", action: () => nav.navigate("Profile") },
        ].map((f, i) => (
          <TouchableOpacity key={i} onPress={f.action}>
            <Text style={styles.footerText}>{f.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#120A2A" },

  header: {
    height: 70,
    backgroundColor: "#1E1637",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  headerCenter: {
    flexDirection: "row",
    alignItems: "center",
  },

  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  menu: { fontSize: 22, color: "#EDE7FF" },

  logo: { width: 28, height: 28, borderRadius: 10, marginRight: 8 },

  headerTitle: { color: "#EDE7FF", fontSize: 18, fontWeight: "700" },

  badge: {
    backgroundColor: "#00E5FF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginLeft: 8,
  },

  badgeText: {
    color: "#120A2A",
    fontSize: 12,
    fontWeight: "700",
  },

  notification: { fontSize: 20, color: "#EDE7FF", marginRight: 12 },

  profile: { fontSize: 20, color: "#EDE7FF" },

  searchBar: { paddingHorizontal: 16, paddingVertical: 10, backgroundColor: "#120A2A" },

  searchInput: {
    backgroundColor: "#1E1637",
    padding: 12,
    borderRadius: 16,
    elevation: 2,
    color: "#EDE7FF",
  },

  content: { flex: 1 },

  banner: {
    width: width - 20,
    height: 180,
    alignSelf: "center",
    borderRadius: 20,
    marginVertical: 16,
  },

  section: { paddingHorizontal: 16, marginBottom: 20 },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: "#EDE7FF",
  },

  topicChip: {
    backgroundColor: "#1E1637",
    padding: 10,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
  },

  topicText: { fontWeight: "700", color: "#EDE7FF" },

  cardRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },

  card: {
    width: (width - 48) / 2,
    backgroundColor: "#1E1637",
    borderRadius: 16,
    padding: 12,
    elevation: 4,
  },

  cardImage: { width: "100%", height: 120, borderRadius: 12 },

  cardTitle: { fontWeight: "700", marginTop: 10, color: "#EDE7FF" },

  cardText: { color: "#BDB7D8", marginTop: 4 },

  featureCard: {
    backgroundColor: "#1E1637",
    width: width * 0.6,
    marginRight: 12,
    borderRadius: 16,
    padding: 16,
    elevation: 3,
  },

  featureCardTitle: { fontSize: 16, fontWeight: "700", color: "#EDE7FF" },

  featureCardText: { marginTop: 8, color: "#BDB7D8" },

  courseCard: {
    backgroundColor: "#1E1637",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 3,
  },

  courseTitle: { fontSize: 16, fontWeight: "700", color: "#EDE7FF" },

  courseText: { color: "#BDB7D8", marginTop: 6 },

  progressBar: {
    backgroundColor: "#3A3355",
    height: 8,
    borderRadius: 10,
    marginTop: 10,
    overflow: "hidden",
  },

  progressFill: {
    backgroundColor: "#9C27B0",
    height: 8,
    borderRadius: 10,
  },

  courseStatus: { color: "#BDB7D8", marginTop: 6, fontSize: 12 },

  courseBtn: {
    backgroundColor: "#00E5FF",
    padding: 10,
    borderRadius: 12,
    marginTop: 10,
    alignSelf: "flex-start",
  },

  courseBtnText: { color: "#120A2A", fontWeight: "700" },

  ctaBox: {
    backgroundColor: "#2A1E4A",
    margin: 16,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },

  ctaTitle: { fontSize: 18, fontWeight: "700", color: "#EDE7FF" },

  ctaText: { marginVertical: 8, color: "#BDB7D8", textAlign: "center" },

  ctaBtn: {
    backgroundColor: "#9C27B0",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },

  ctaBtnText: { color: "#fff", fontWeight: "700" },

  footer: {
    height: 60,
    borderTopWidth: 1,
    borderColor: "#2A1E4A",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#1E1637",
  },

  footerText: { color: "#EDE7FF", fontWeight: "600" },

  sidebarOverlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    zIndex: 100,
    flexDirection: "row",
  },

  overlay: { width: "30%", backgroundColor: "rgba(0,0,0,0.4)" },

  sidebar: {
    position: "absolute",
    left: -width * 0.7,
    width: "70%",
    height: "100%",
    backgroundColor: "#1E1637",
    padding: 20,
    elevation: 5,
  },

  sidebarTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
    color: "#EDE7FF",
  },

  sideItem: { paddingVertical: 12 },

  sideItemText: { fontSize: 16, color: "#EDE7FF" },

  closeBtn: {
    backgroundColor: "#00E5FF",
    padding: 12,
    borderRadius: 10,
    marginTop: 30,
    alignItems: "center",
  },

  closeBtnText: { color: "#120A2A", fontWeight: "700" },
});
