import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  FlatList,
  Image,
  Alert,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

const { width } = Dimensions.get("window");
const isTablet = width >= 768;

const LESSONS = [
  { id: "1", title: "Introduction", duration: "05 min" },
  { id: "2", title: "Setup Environment", duration: "10 min" },
  { id: "3", title: "Components Basics", duration: "15 min" },
  { id: "4", title: "State & Props", duration: "12 min" },
  { id: "5", title: "Navigation", duration: "20 min" },
];

const Header = ({ title, onBack }) => (
  <View style={styles.header}>
    <TouchableOpacity onPress={onBack}>
      <Text style={styles.back}>←</Text>
    </TouchableOpacity>
    <Text style={styles.headerTitle}>{title}</Text>
    <View style={{ width: 20 }} />
  </View>
);

export default function CourseDetails({ navigation, route }) {
  const { course } = route.params;
  const progress = course.progress || "60%";

  return (
    <View style={styles.root}>
      <Header title="Course Details" onBack={() => navigation.goBack()} />

      <Image source={{ uri: course.image }} style={styles.courseImage} />

      <LinearGradient colors={["#7C3AED", "#5B21B6"]} style={styles.banner}>
        <Text style={styles.courseTitle}>{course.title}</Text>
        <Text style={styles.courseSub}>{course.sub}</Text>

        <View style={styles.ratingRow}>
          <Text style={styles.ratingText}>⭐ {course.rating}</Text>
          <Text style={styles.reviewText}>({course.reviews} reviews)</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.section}>About Course</Text>
        <Text style={styles.desc}>
          This course helps you learn the basics of React Native and build beautiful UI using components, navigation and animations.
        </Text>

        <Text style={styles.section}>Course Progress</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: progress }]} />
        </View>
        <Text style={styles.progressText}>Progress: {progress}</Text>

        <Text style={styles.section}>Lessons</Text>
        <FlatList
          data={LESSONS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.lessonCard}
              onPress={() => Alert.alert("Lesson", `You clicked ${item.title}`)}
            >
              <Text style={styles.lessonTitle}>{item.title}</Text>
              <Text style={styles.lessonDuration}>{item.duration}</Text>
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={<View style={{ height: 30 }} />}
        />

        <View style={styles.btnRow}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => Alert.alert("Start Course")}
          >
            <Text style={styles.btnText}>Start Course</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.wishBtn}
            onPress={() => Alert.alert("Wishlist", "Added to wishlist")}
          >
            <Text style={styles.wishText}>❤ Wishlist</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#1F1B2B" },

  header: {
    height: isTablet ? 90 : 70,
    backgroundColor: "#2B2640",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: isTablet ? 40 : 20,
  },
  back: { color: "#EDE7FF", fontSize: 22 },
  headerTitle: { color: "#EDE7FF", fontSize: 18, fontWeight: "700" },

  courseImage: {
    width: width - 32,
    height: 180,
    margin: 16,
    borderRadius: 16,
  },

  banner: {
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 18,
    minHeight: isTablet ? 150 : 120,
    justifyContent: "center",
  },
  courseTitle: { color: "#fff", fontSize: isTablet ? 22 : 18, fontWeight: "800" },
  courseSub: { color: "#EDE7FF", marginTop: 8 },

  ratingRow: { flexDirection: "row", marginTop: 10, alignItems: "center" },
  ratingText: { color: "#fff", fontWeight: "700" },
  reviewText: { color: "#BDB7D8", marginLeft: 10 },

  content: { paddingHorizontal: 16, paddingBottom: 20 },

  section: { color: "#EDE7FF", fontWeight: "700", marginTop: 16 },
  desc: { color: "#BDB7D8", marginTop: 8, lineHeight: 20 },

  progressBar: {
    height: 10,
    backgroundColor: "#3C355A",
    borderRadius: 10,
    marginTop: 12,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#7C3AED",
    borderRadius: 10,
  },
  progressText: { color: "#BDB7D8", marginTop: 8, fontSize: 12 },

  lessonCard: {
    backgroundColor: "#2B2640",
    padding: 14,
    borderRadius: 16,
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  lessonTitle: { color: "#EDE7FF", fontWeight: "600" },
  lessonDuration: { color: "#BDB7D8" },

  btnRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  btn: {
    backgroundColor: "#7C3AED",
    padding: 14,
    borderRadius: 16,
    flex: 1,
    marginRight: 8,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "700" },

  wishBtn: {
    borderColor: "#7C3AED",
    borderWidth: 1,
    padding: 14,
    borderRadius: 16,
    flex: 1,
    marginLeft: 8,
    alignItems: "center",
  },
  wishText: { color: "#7C3AED", fontWeight: "700" },
});
