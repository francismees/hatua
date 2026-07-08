// Full-screen in-app camera for photo and work-scan capture. Works on web through
// getUserMedia (expo-camera CameraView) and returns a data-URL. If the camera is
// unavailable or permission is denied, it falls back to the OS file picker so the flow
// never dead-ends. Native builds get the same component via expo-camera.

import { useEffect, useRef, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { X, Image as ImageIcon, RefreshCw } from "lucide-react-native";
import { FONT, HT } from "@hatua/mobile-ui";

type CaptureMode = "photo" | "scan";

const webCameraSupported =
  Platform.OS !== "web" || (typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia));

export function CameraCapture({
  mode,
  schoolName,
  onCaptured,
  onClose
}: {
  mode: CaptureMode;
  schoolName: string;
  onCaptured: (dataUrl: string) => void;
  onClose: () => void;
}) {
  const [permission, requestPermission] = useCameraPermissions();
  const [ready, setReady] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  useEffect(() => {
    if (webCameraSupported && permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const pickFromLibrary = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.6, base64: false });
    if (!result.canceled && result.assets[0]?.uri) onCaptured(result.assets[0].uri);
  };

  const shoot = async () => {
    if (!ready || !cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.6 });
      if (photo?.uri) onCaptured(photo.uri);
    } catch {
      await pickFromLibrary();
    }
  };

  const denied = !webCameraSupported || (permission && !permission.granted && !permission.canAskAgain);

  return (
    <View style={styles.root}>
      <View style={[styles.topBar]}>
        <Pressable onPress={onClose} accessibilityLabel="Close camera" style={styles.iconBtn}>
          <X size={20} color="#fff" />
        </Pressable>
        <Text style={styles.strip}>Photos captured here stay in Hatua only</Text>
        <View style={{ width: 40 }} />
      </View>

      {denied ? (
        <View style={styles.fallback}>
          <ImageIcon size={40} color="rgba(255,255,255,0.7)" />
          <Text style={styles.fallbackTitle}>Camera not available</Text>
          <Text style={styles.fallbackBody}>Choose a photo from this device instead. The rest of the flow is the same.</Text>
          <Pressable onPress={pickFromLibrary} style={styles.fallbackBtn}>
            <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.primary }}>Choose a photo</Text>
          </Pressable>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <CameraView ref={cameraRef} style={{ flex: 1 }} facing="back" onCameraReady={() => setReady(true)} />
          {mode === "scan" ? (
            <View pointerEvents="none" style={styles.scanOverlay}>
              <View style={styles.scanFrame} />
              <Text style={styles.scanHint}>Fit the worksheet inside the frame</Text>
            </View>
          ) : null}
          {/* Watermark hint on the live preview */}
          <View pointerEvents="none" style={styles.liveMark}>
            <Text style={styles.liveMarkText}>{schoolName}</Text>
          </View>
          <View style={styles.controls}>
            <Pressable onPress={pickFromLibrary} accessibilityLabel="Choose from library" style={styles.smallBtn}>
              <ImageIcon size={20} color="#fff" />
            </Pressable>
            <Pressable onPress={shoot} accessibilityLabel="Capture" style={[styles.shutter, !ready ? { opacity: 0.5 } : null]}>
              <View style={styles.shutterInner} />
            </Pressable>
            <View style={styles.smallBtn}>
              <RefreshCw size={20} color="rgba(255,255,255,0.4)" />
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0D1A33" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 44,
    paddingHorizontal: 16,
    paddingBottom: 10
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center"
  },
  strip: {
    fontFamily: FONT.medium,
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
    flex: 1,
    textAlign: "center"
  },
  scanOverlay: { position: "absolute", inset: 0, alignItems: "center", justifyContent: "center" },
  scanFrame: {
    width: "78%",
    height: "62%",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.85)",
    borderRadius: 16,
    borderStyle: "dashed"
  },
  scanHint: {
    fontFamily: FONT.medium,
    fontSize: 13,
    color: "#fff",
    marginTop: 16,
    backgroundColor: "rgba(21,41,79,0.55)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999
  },
  liveMark: { position: "absolute", right: 14, bottom: 120, backgroundColor: "rgba(21,41,79,0.5)", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  liveMarkText: { fontFamily: FONT.semibold, fontSize: 11, color: "rgba(255,255,255,0.85)" },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 24,
    paddingHorizontal: 40,
    backgroundColor: "rgba(13,26,51,0.9)"
  },
  smallBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center"
  },
  shutter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.85)",
    alignItems: "center",
    justifyContent: "center"
  },
  shutterInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#fff" },
  fallback: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, gap: 12 },
  fallbackTitle: { fontFamily: FONT.bold, fontSize: 18, color: "#fff", marginTop: 8 },
  fallbackBody: { fontFamily: FONT.regular, fontSize: 14, color: "rgba(255,255,255,0.7)", textAlign: "center", lineHeight: 21 },
  fallbackBtn: {
    marginTop: 12,
    backgroundColor: "#fff",
    borderRadius: 999,
    paddingHorizontal: 24,
    height: 48,
    alignItems: "center",
    justifyContent: "center"
  }
});
