import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { Alert, Image, Pressable, StyleSheet, View } from "react-native";
import { AppText } from "../../../text";

const CreateAConversationComponent = () => {
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
      });

      if (!result.canceled) {
        setImageUri(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert(
        "Could not open your photos",
        error instanceof Error ? error.message : "Please try again.",
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <AppText style={styles.title}>What are you throwing away?</AppText>
        <AppText style={styles.subtitle}>
          Add a photo and we'll help you figure out what to do with it.
        </AppText>
      </View>

      <View style={styles.card}>
        <AppText style={styles.fieldLabel}>ITEM PHOTO</AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            imageUri ? "Choose a different image" : "Upload an image"
          }
          onPress={pickImage}
          style={({ pressed }) => [
            styles.uploadArea,
            imageUri && styles.uploadAreaWithImage,
            pressed && styles.pressed,
          ]}
        >
          {imageUri ? (
            <Image
              accessibilityLabel="Selected item"
              source={{ uri: imageUri }}
              style={styles.preview}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.uploadPrompt}>
              <View style={styles.uploadIcon}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={28}
                  color="#526738"
                />
              </View>
              <AppText style={styles.uploadTitle}>Upload an image</AppText>
              <AppText style={styles.uploadHint}>
                Tap to choose from your photos
              </AppText>
              <View style={styles.formatBadge}>
                <AppText style={styles.formatText}>JPG · PNG</AppText>
              </View>
            </View>
          )}
        </Pressable>

        {imageUri && (
          <Pressable
            accessibilityRole="button"
            onPress={pickImage}
            style={styles.changeImage}
          >
            <Ionicons name="image-outline" size={18} color="#526738" />
            <AppText style={styles.changeImageText}>
              Choose a different image
            </AppText>
          </Pressable>
        )}

        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.createButton,
            pressed && styles.pressed,
          ]}
        >
          <AppText style={styles.createButtonText}>Create and check</AppText>
          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
        </Pressable>
        <AppText style={styles.privacyNote}>
          Your photo helps us find the right recycling advice.
        </AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 36,
    gap: 24,
  },
  heading: {
    gap: 10,
  },
  eyebrow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  eyebrowText: {
    color: "#526738",
    fontSize: 12,
    letterSpacing: 1.4,
  },
  title: {
    color: "#263312",
    fontSize: 29,
    lineHeight: 36,
  },
  subtitle: {
    color: "#68715C",
    fontSize: 16,
    lineHeight: 23,
  },
  card: {
    padding: 18,
    gap: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E4E9DA",
    backgroundColor: "#FFFFFF",
  },
  fieldLabel: {
    color: "#68715C",
    fontSize: 12,
    letterSpacing: 1.1,
  },
  uploadArea: {
    minHeight: 210,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#C9D3BB",
    borderRadius: 18,
    backgroundColor: "#F8FAF5",
  },
  uploadAreaWithImage: {
    minHeight: 0,
    height: 230,
    borderStyle: "solid",
    borderWidth: 0,
  },
  uploadPrompt: {
    alignItems: "center",
    padding: 20,
  },
  uploadIcon: {
    width: 54,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    borderRadius: 18,
    backgroundColor: "#EAF0E2",
  },
  uploadTitle: {
    color: "#263312",
    fontSize: 18,
  },
  uploadHint: {
    marginTop: 5,
    color: "#7A826D",
    fontSize: 14,
    textAlign: "center",
  },
  formatBadge: {
    marginTop: 13,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: "#EEF2E9",
  },
  formatText: {
    color: "#68715C",
    fontSize: 11,
    letterSpacing: 0.5,
  },
  preview: {
    width: "100%",
    height: "100%",
  },
  changeImage: {
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingVertical: 2,
  },
  changeImageText: {
    color: "#526738",
    fontSize: 14,
  },
  createButton: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 4,
    borderRadius: 17,
    backgroundColor: "#526738",
  },
  createButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
  },
  privacyNote: {
    color: "#7A826D",
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
  },
  pressed: {
    opacity: 0.82,
  },
});

export default CreateAConversationComponent;
