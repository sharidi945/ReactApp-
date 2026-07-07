import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  FlatList,
  TextInput,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { LineChart } from "react-native-chart-kit";

const { width } = Dimensions.get("window");
const isTablet = width >= 768;

const ALL_COURSES = [
  { id: "1", title: "React Native Basics", sub: "12 Lessons • 60%", status: "In Progress" },
  { id: "2", title: "UI Design Fundamentals", sub: "8 Lessons • 40%", status: "In Progress" },
  { id: "3", title: "JavaScript Advanced", sub: "15 Lessons • 75%", status: "In Progress" },
  { id: "4", title: "Node JS Mastery", sub: "10 Lessons • 20%", status: "New" },
  { id: "5", title: "Firebase Integration", sub: "6 Lessons • 90%", status: "Completed" },
];

export default function NextScreen({ navigation }) {
  const progress = useRef(new Animated.Value(0)).current;

  const [courses, setCourses] = useState(ALL_COURSES);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 64,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  }, []);

  const progressWidth = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setCourses(ALL_COURSES);
      setRefreshing(false);
    }, 1000);
  };

  const applyFilter = (type) => {
    setFilter(type);
    let filtered = ALL_COURSES;

    if (type !== "All") {
      filtered = ALL_COURSES.filter((c) => c.status === type);
    }

    setCourses(filtered);
  };

  const searchCourses = (text) => {
    setSearch(text);
    const filtered = ALL_COURSES.filter((c) =>
      c.title.toLowerCase().includes(text.toLowerCase())
    );
    setCourses(filtered);
  };

  const renderHeader = () => (
    <>
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Dashboard</Text>

       
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Text style={styles.homeBtn}>Home</Text>
        </TouchableOpacity>
      </View>

      
      <Text style={styles.welcome}>Welcome back 👋</Text>
      <Text style={styles.username}>John Doe</Text>

      
      <TextInput
        style={styles.search}
        placeholder="Search courses..."
        placeholderTextColor="#BDB7D8"
        value={search}
        onChangeText={searchCourses}
      />

      
      <View style={styles.filterRow}>
        {["All", "New", "In Progress", "Completed"].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.filterBtn,
              filter === item && styles.filterActive,
            ]}
            onPress={() => applyFilter(item)}
          >
            <Text style={styles.filterText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      
      <View style={styles.cardRow}>
        <LinearGradient colors={["#7C3AED", "#5B21B6"]} style={styles.gradientCard}>
          <Text style={styles.cardTitle}>Courses</Text>
          <Text style={styles.cardValue}>{courses.length}</Text>
        </LinearGradient>

        <LinearGradient colors={["#06B6D4", "#0E7490"]} style={styles.gradientCard}>
          <Text style={styles.cardTitle}>Hours</Text>
          <Text style={styles.cardValue}>32</Text>
        </LinearGradient>
      </View>

      <View style={styles.cardRow}>
        <LinearGradient colors={["#F59E0B", "#B45309"]} style={styles.gradientCard}>
          <Text style={styles.cardTitle}>Progress</Text>
          <Text style={styles.cardValue}>64%</Text>
        </LinearGradient>

        <LinearGradient colors={["#22C55E", "#15803D"]} style={styles.gradientCard}>
          <Text style={styles.cardTitle}>Rank</Text>
          <Text style={styles.cardValue}>#12</Text>
        </LinearGradient>
      </View>

      
      <View style={styles.bigCard}>
        <Text style={styles.bigTitle}>Weekly Progress</Text>
        <Text style={styles.bigText}>Keep learning daily to improve your skills.</Text>

        <View style={styles.progressBar}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>
      </View>

      
      <Text style={styles.sectionTitle}>Weekly Chart</Text>
      <LineChart
        data={{
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          datasets: [{ data: [20, 45, 28, 80, 99, 43, 65] }],
        }}
        width={width - 32}
        height={220}
        chartConfig={{
          backgroundColor: "#1F1B2B",
          backgroundGradientFrom: "#1F1B2B",
          backgroundGradientTo: "#1F1B2B",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(124, 58, 237, ${opacity})`,
          labelColor: () => "#BDB7D8",
          propsForDots: { r: "4", strokeWidth: "2", stroke: "#7C3AED" },
        }}
        style={{ borderRadius: 16 }}
      />

      <Text style={styles.sectionTitle}>Recent Courses</Text>
    </>
  );

  return (
    <View style={styles.root}>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.courseCard}
            onPress={() => navigation.navigate("CourseDetails", { course: item })}
          >
            <Text style={styles.courseTitle}>{item.title}</Text>
            <Text style={styles.courseSub}>{item.sub}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#1F1B2B" },

  content: {
    padding: isTablet ? 32 : 16,
    paddingBottom: 40,
  },

  header: {
    height: isTablet ? 90 : 70,
    backgroundColor: "#2B2640",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: isTablet ? 40 : 20,
    marginBottom: 10,
  },

  back: { color: "#EDE7FF", fontSize: 22 },
  title: { color: "#EDE7FF", fontSize: 18, fontWeight: "700" },
  homeBtn: { color: "#7C3AED", fontWeight: "700" },

  welcome: { color: "#BDB7D8", fontSize: isTablet ? 16 : 14 },
  username: {
    color: "#EDE7FF",
    fontSize: isTablet ? 26 : 20,
    fontWeight: "700",
    marginBottom: 12,
  },

  search: {
    backgroundColor: "#2B2640",
    padding: 12,
    borderRadius: 16,
    color: "#fff",
    marginBottom: 12,
  },

  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  filterBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: "#2B2640",
  },
  filterActive: {
    backgroundColor: "#7C3AED",
  },
  filterText: {
    color: "#EDE7FF",
    fontWeight: "600",
  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  gradientCard: {
    width: isTablet ? (width - 80) / 2 : (width - 48) / 2,
    borderRadius: 18,
    padding: 18,
    justifyContent: "space-between",
    minHeight: isTablet ? 140 : 110,
    elevation: 6,
  },

  cardTitle: { color: "#EDE7FF", fontSize: isTablet ? 16 : 14 },
  cardValue: { color: "#fff", fontSize: isTablet ? 26 : 20, fontWeight: "800" },

  bigCard: {
    backgroundColor: "#2B2640",
    padding: 18,
    borderRadius: 18,
    marginTop: 16,
  },

  bigTitle: { color: "#EDE7FF", fontSize: isTablet ? 18 : 16, fontWeight: "700" },
  bigText: { color: "#BDB7D8", marginTop: 6 },

  progressBar: {
    height: 10,
    backgroundColor: "#3C355A",
    borderRadius: 10,
    marginTop: 14,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#7C3AED",
    borderRadius: 10,
  },

  sectionTitle: {
    color: "#EDE7FF",
    fontSize: isTablet ? 18 : 16,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 10,
  },

  courseCard: {
    backgroundColor: "#2B2640",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  courseTitle: { color: "#EDE7FF", fontWeight: "600" },
  courseSub: { color: "#BDB7D8", marginTop: 4 },
});
